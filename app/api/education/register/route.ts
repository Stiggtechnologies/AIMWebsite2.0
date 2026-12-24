import { NextRequest, NextResponse } from 'next/server';
import { getFreeSession, getPaidWorkshop } from '@/lib/education/catalog';
import { educationRegisterSchema } from '@/lib/education/schemas';
import {
  insertOptionalRow,
  queueEducationJob,
  splitContactName,
  writeEducationLead,
} from '@/lib/education/store';
import { blockPHIInPayload } from '@/lib/phi-validator';
import { checkRateLimit, getRateLimitHeaders } from '@/lib/rate-limiter';
import { mergeUtms, readUtmsFromCookieHeader, readUtmsFromSearchParams } from '@/lib/utm';

export async function POST(request: NextRequest) {
  const clientId = request.headers.get('x-forwarded-for') || 'unknown';
  const rateLimit = checkRateLimit(`education-register:${clientId}`);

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

  const parsed = educationRegisterSchema.safeParse(body);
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
    if (input.kind === 'quiz_guide') {
      const names = splitContactName(input.full_name);
      const lead = await writeEducationLead({
        firstName: names.firstName,
        lastName: names.lastName,
        email: input.email,
        funnelType: 'education_quiz',
        contentTopic: input.quiz_answers.concern,
        notes: [
          'Education quiz guide request',
          `Concern: ${input.quiz_answers.concern}`,
          `Duration: ${input.quiz_answers.duration}`,
          `Goal: ${input.quiz_answers.goal}`,
          `Demand: ${input.quiz_answers.demand}`,
          `Format: ${input.quiz_answers.format}`,
          'Marketing consent: yes',
        ].join(' · '),
        landingPage: input.page_path || '/education',
        utms,
        notificationTitle: 'New education quiz guide request',
        requestLabel: 'Pain and recovery self-check guide',
      });

      await insertOptionalRow(lead.supabase, 'education_registrations', {
        clinic_id: lead.clinicId,
        crm_lead_id: lead.leadId,
        reference: lead.reference,
        registration_type: 'quiz_guide',
        first_name: names.firstName,
        last_name: names.lastName,
        email: input.email,
        marketing_consent: true,
        quiz_answers: input.quiz_answers,
        source: 'website-education',
      });

      await queueEducationJob(lead.supabase, {
        clinic_id: lead.clinicId,
        crm_lead_id: lead.leadId,
        job_type: 'instant_guide_email',
        status: 'queued',
        payload: {
          email: input.email,
          reference: lead.reference,
          quiz_answers: input.quiz_answers,
        },
      });

      return NextResponse.json(
        { success: true, reference: lead.reference },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    }

    if (input.kind === 'free_session') {
      const session = getFreeSession(input.session_id);
      if (!session || session.isoDate !== input.session_date) {
        return NextResponse.json(
          { error: 'Please choose a listed education session.' },
          { status: 400, headers: getRateLimitHeaders(rateLimit) },
        );
      }

      const lead = await writeEducationLead({
        firstName: input.first_name,
        lastName: input.last_name,
        email: input.email,
        phone: input.phone,
        funnelType: 'education_free_session',
        contentTopic: session.id,
        notes: [
          `Free education session: ${session.title}`,
          `Date: ${session.isoDate}`,
          `Format: ${input.format === 'in_clinic' ? 'In-clinic at Centre 87' : 'Live Zoom'}`,
          `Presenter: ${session.presenter}`,
          `Marketing consent: ${input.marketing_consent ? 'yes' : 'no'}`,
        ].join(' · '),
        landingPage: input.page_path || '/education',
        utms,
        notificationTitle: 'New free education session registration',
        requestLabel: session.title,
      });

      await insertOptionalRow(lead.supabase, 'education_registrations', {
        clinic_id: lead.clinicId,
        crm_lead_id: lead.leadId,
        reference: lead.reference,
        registration_type: 'free_session',
        first_name: input.first_name,
        last_name: input.last_name,
        email: input.email,
        phone: input.phone || '',
        session_id: session.id,
        session_date: session.isoDate,
        format: input.format,
        marketing_consent: input.marketing_consent,
        source: 'website-education',
      });

      await queueEducationJob(lead.supabase, {
        clinic_id: lead.clinicId,
        crm_lead_id: lead.leadId,
        job_type: 'instant_confirm_ics',
        status: 'queued',
        payload: {
          email: input.email,
          reference: lead.reference,
          session_id: session.id,
          session_date: session.isoDate,
          format: input.format,
        },
      });

      return NextResponse.json(
        {
          success: true,
          reference: lead.reference,
          session_id: session.id,
          session_date: session.isoDate,
        },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    }

    const workshop = getPaidWorkshop(input.workshop_id);
    if (!workshop) {
      return NextResponse.json(
        { error: 'Please choose a listed workshop.' },
        { status: 400, headers: getRateLimitHeaders(rateLimit) },
      );
    }

    const lead = await writeEducationLead({
      firstName: input.first_name,
      lastName: input.last_name,
      email: input.email,
      phone: input.phone,
      funnelType: 'education_workshop_waitlist',
      contentTopic: workshop.id,
      notes: [
        `Workshop waitlist: ${workshop.title}`,
        `Price: ${workshop.priceLabel} CAD`,
        'Non-clinical educational workshop',
        `Marketing consent: ${input.marketing_consent ? 'yes' : 'no'}`,
      ].join(' · '),
      landingPage: input.page_path || '/education',
      utms,
      notificationTitle: 'New education workshop waitlist',
      requestLabel: workshop.title,
    });

    await insertOptionalRow(lead.supabase, 'education_registrations', {
      clinic_id: lead.clinicId,
      crm_lead_id: lead.leadId,
      reference: lead.reference,
      registration_type: 'workshop_waitlist',
      first_name: input.first_name,
      last_name: input.last_name,
      email: input.email,
      phone: input.phone || '',
      session_id: workshop.id,
      session_date: workshop.isoDate,
      marketing_consent: input.marketing_consent,
      source: 'website-education',
    });

    return NextResponse.json(
      { success: true, mode: 'waitlist', reference: lead.reference },
      { headers: getRateLimitHeaders(rateLimit) },
    );
  } catch (error) {
    console.error('Education registration failed:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'We could not save your request. Please call (780) 250-8188.' },
      { status: 500, headers: getRateLimitHeaders(rateLimit) },
    );
  }
}
