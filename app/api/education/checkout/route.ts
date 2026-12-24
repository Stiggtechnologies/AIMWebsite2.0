import { NextRequest, NextResponse } from 'next/server';
import { getPaidWorkshop } from '@/lib/education/catalog';
import { NON_CLINICAL_RECEIPT_NOTICE } from '@/lib/education/copy';
import { educationCheckoutSchema } from '@/lib/education/schemas';
import { insertOptionalRow, writeEducationLead } from '@/lib/education/store';
import { blockPHIInPayload } from '@/lib/phi-validator';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limiter';
import { mergeUtms, readUtmsFromCookieHeader, readUtmsFromSearchParams } from '@/lib/utm';

function siteOrigin(request: NextRequest): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/$/, '');
  return request.nextUrl.origin;
}

async function createStripeCheckoutSession(options: {
  secret: string;
  origin: string;
  workshopTitle: string;
  amountCad: number;
  email: string;
  workshopId: string;
  reference: string;
}): Promise<string> {
  const params = new URLSearchParams();
  params.set('mode', 'payment');
  params.set('success_url', `${options.origin}/education?checkout=success`);
  params.set('cancel_url', `${options.origin}/education?checkout=cancelled`);
  params.set('customer_email', options.email);
  params.set('line_items[0][quantity]', '1');
  params.set('line_items[0][price_data][currency]', 'cad');
  params.set('line_items[0][price_data][unit_amount]', String(Math.round(options.amountCad * 100)));
  params.set('line_items[0][price_data][product_data][name]', options.workshopTitle);
  params.set('line_items[0][price_data][product_data][description]', NON_CLINICAL_RECEIPT_NOTICE);
  params.set('metadata[non_clinical_workshop]', 'true');
  params.set('metadata[workshop_id]', options.workshopId);
  params.set('metadata[reference]', options.reference);
  params.set('payment_intent_data[description]', NON_CLINICAL_RECEIPT_NOTICE);
  params.set('payment_intent_data[metadata][non_clinical_workshop]', 'true');
  params.set('payment_intent_data[metadata][workshop_id]', options.workshopId);
  params.set('payment_intent_data[metadata][reference]', options.reference);

  const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${options.secret}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: params,
  });

  const payload = (await response.json().catch(() => ({}))) as { url?: string; error?: { message?: string } };
  if (!response.ok || !payload.url) {
    throw new Error(payload.error?.message || 'Stripe checkout could not be started.');
  }
  return payload.url;
}

export async function POST(request: NextRequest) {
  const clientId = request.headers.get('x-forwarded-for') || 'unknown';
  const rateLimit = checkRateLimit(`education-checkout:${clientId}`);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: 'Rate limit exceeded' },
      { status: 429, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'Invalid request' },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const parsed = educationCheckoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please review the highlighted information.', details: parsed.error.flatten().fieldErrors },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const phiCheck = blockPHIInPayload(parsed.data);
  if (!phiCheck.isValid) {
    return NextResponse.json(
      { error: 'Please remove medical, claim or other sensitive details. We will collect those securely.' },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const input = parsed.data;
  const workshop = getPaidWorkshop(input.workshop_id);
  if (!workshop) {
    return NextResponse.json(
      { error: 'Please choose a listed workshop.' },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const utms = mergeUtms(
    {
      utm_source: input.utm_source ?? undefined,
      utm_medium: input.utm_medium ?? undefined,
      utm_campaign: input.utm_campaign ?? undefined,
      utm_content: input.utm_content ?? undefined,
      utm_term: input.utm_term ?? undefined,
    },
    readUtmsFromCookieHeader(request.headers.get('cookie')),
    readUtmsFromSearchParams(request.nextUrl.searchParams),
  );

  try {
    const lead = await writeEducationLead({
      firstName: input.first_name,
      lastName: input.last_name,
      email: input.email,
      phone: input.phone,
      funnelType: 'education_workshop_checkout',
      contentTopic: workshop.id,
      notes: [
        `Paid education workshop: ${workshop.title}`,
        `Price: ${workshop.priceLabel} CAD`,
        NON_CLINICAL_RECEIPT_NOTICE,
        `Marketing consent: ${input.marketing_consent ? 'yes' : 'no'}`,
      ].join(' · '),
      landingPage: input.page_path || '/education',
      utms,
      notificationTitle: 'New education workshop checkout',
      requestLabel: workshop.title,
    });

    await insertOptionalRow(lead.supabase, 'education_registrations', {
      clinic_id: lead.clinicId,
      crm_lead_id: lead.leadId,
      reference: lead.reference,
      registration_type: 'workshop_checkout',
      first_name: input.first_name,
      last_name: input.last_name,
      email: input.email,
      phone: input.phone || '',
      session_id: workshop.id,
      session_date: workshop.isoDate,
      marketing_consent: Boolean(input.marketing_consent),
      source: 'website-education',
    });

    const stripeSecret = process.env.STRIPE_SECRET_KEY?.trim();
    if (!stripeSecret) {
      return NextResponse.json(
        {
          success: true,
          mode: 'waitlist',
          reference: lead.reference,
          message:
            'Online payment is not configured yet. We saved your workshop registration and the clinic will follow up with next steps.',
        },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    }

    try {
      const url = await createStripeCheckoutSession({
        secret: stripeSecret,
        origin: siteOrigin(request),
        workshopTitle: workshop.title,
        amountCad: workshop.priceCad,
        email: input.email,
        workshopId: workshop.id,
        reference: lead.reference,
      });

      return NextResponse.json(
        { success: true, mode: 'checkout', url, reference: lead.reference },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    } catch (stripeError) {
      console.error('Stripe checkout session failed; falling back to waitlist:', stripeError);
      return NextResponse.json(
        {
          success: true,
          mode: 'waitlist',
          reference: lead.reference,
          message:
            'We saved your workshop registration. Online payment could not be started, and the clinic will follow up with next steps.',
        },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    }
  } catch (error) {
    console.error('Education checkout failed:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'We could not save your request. Please call (780) 250-8188.' },
      { status: 500, headers: getRateLimitHeaders(rateLimit) },
    );
  }
}
