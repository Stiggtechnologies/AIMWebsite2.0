import { NextRequest, NextResponse } from 'next/server';
import { buildCorporateInquiryRow } from '@/lib/education/aimos-rows';
import { CORPORATE_PROGRAMS } from '@/lib/education/catalog';
import { corporateInquirySchema, payloadContainsHealthDetails } from '@/lib/education/schemas';
import { insertCorporateInquiry, splitContactName, writeEducationLead } from '@/lib/education/store';
import { blockPHIInPayload } from '@/lib/phi-validator';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limiter';
import { mergeUtms, readUtmsFromCookieHeader, readUtmsFromSearchParams } from '@/lib/utm';

export async function POST(request: NextRequest) {
  const clientId = request.headers.get('x-forwarded-for') || 'unknown';
  const rateLimit = checkRateLimit(`education-corporate:${clientId}`);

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

  if (payloadContainsHealthDetails(body)) {
    return NextResponse.json(
      { error: 'Please leave out quiz answers, symptoms, and other health details.' },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const parsed = corporateInquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Please review the highlighted information.', details: parsed.error.flatten().fieldErrors },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const phiCheck = blockPHIInPayload(parsed.data);
  if (!phiCheck.isValid) {
    return NextResponse.json(
      { error: 'Please remove worker, claim or medical details and submit only your organization inquiry.' },
      { status: 400, headers: getRateLimitHeaders(rateLimit) },
    );
  }

  const inquiry = parsed.data;
  const program = CORPORATE_PROGRAMS.find((item) => item.id === inquiry.interested_program);
  const names = splitContactName(inquiry.contact_name);
  const utms = mergeUtms(
    {
      utm_source: inquiry.utm_source ?? undefined,
      utm_medium: inquiry.utm_medium ?? undefined,
      utm_campaign: inquiry.utm_campaign ?? undefined,
      utm_content: inquiry.utm_content ?? undefined,
      utm_term: inquiry.utm_term ?? undefined,
    },
    readUtmsFromCookieHeader(request.headers.get('cookie')),
    readUtmsFromSearchParams(request.nextUrl.searchParams),
  );

  try {
    const lead = await writeEducationLead({
      firstName: names.firstName,
      lastName: names.lastName,
      email: inquiry.email,
      phone: inquiry.phone,
      funnelType: 'education_corporate',
      contentTopic: inquiry.interested_program,
      priority: 'high',
      notes: [
        'Corporate workforce education inquiry',
        `Company: ${inquiry.company_name}`,
        `Industry: ${inquiry.industry}`,
        `Headcount: ${inquiry.headcount_band}`,
        `Program: ${program?.title || inquiry.interested_program}`,
        `Marketing consent: ${inquiry.marketing_consent ? 'yes' : 'no'}`,
        inquiry.notes ? `Notes: ${inquiry.notes}` : null,
        'Tags: corporate, workforce-education, employer',
      ]
        .filter(Boolean)
        .join(' · '),
      landingPage: inquiry.page_path || '/education#workforce',
      utms,
      notificationTitle: 'New corporate education inquiry',
      requestLabel: `${inquiry.company_name} · ${program?.title || inquiry.interested_program}`,
    });

    await insertCorporateInquiry(
      lead.supabase,
      buildCorporateInquiryRow({
        companyName: inquiry.company_name,
        contactName: inquiry.contact_name,
        email: inquiry.email,
        phone: inquiry.phone,
        industry: inquiry.industry,
        headcountBand: inquiry.headcount_band,
        interestedProgram: inquiry.interested_program,
        crmLeadId: lead.leadId,
        notes: [
          program?.title || inquiry.interested_program,
          inquiry.notes || null,
          `Marketing consent: ${inquiry.marketing_consent ? 'yes' : 'no'}`,
        ]
          .filter(Boolean)
          .join(' · '),
      }),
    );

    return NextResponse.json(
      { success: true, reference: lead.reference },
      { headers: getRateLimitHeaders(rateLimit) },
    );
  } catch (error) {
    console.error('Corporate education inquiry failed:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'We could not save your request. Please call (780) 250-8188.' },
      { status: 500, headers: getRateLimitHeaders(rateLimit) },
    );
  }
}
