import { NextRequest, NextResponse } from 'next/server';
import {
  buildEducationRegistrationRow,
  buildSourceUtm,
  mapAttendanceMode,
} from '@/lib/education/aimos-rows';
import { getFreeSession, sessionFormats } from '@/lib/education/catalog';
import { loadPublicEducationSessions } from '@/lib/education/load-sessions';
import { educationRegisterSchema, payloadContainsHealthDetails } from '@/lib/education/schemas';
import {
  insertEducationRegistration,
  resolveEducationProgramId,
  resolveEducationSessionId,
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

  if (payloadContainsHealthDetails(body)) {
    return NextResponse.json(
      { error: 'Please leave out quiz answers, symptoms, and other health details.' },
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
    if (input.kind === 'guide_request') {
      const names = splitContactName(input.full_name);
      const lead = await writeEducationLead({
        firstName: names.firstName,
        lastName: names.lastName,
        email: input.email,
        funnelType: 'education_guide',
        contentTopic: input.topic_title,
        notes: [
          'Education guide request',
          `Topic: ${input.topic_title}`,
          input.session_title ? `Recommended talk: ${input.session_title}` : null,
          `Marketing consent: ${input.marketing_consent ? 'yes' : 'no'}`,
        ]
          .filter(Boolean)
          .join(' · '),
        landingPage: input.page_path || '/education',
        utms,
        notificationTitle: 'New education guide request',
        requestLabel: input.topic_title,
      });

      const programId = await resolveEducationProgramId(lead.supabase, 'b2c-back-pain-guide');
      await insertEducationRegistration(
        lead.supabase,
        buildEducationRegistrationRow({
          programId,
          sessionId: null,
          firstName: names.firstName,
          lastName: names.lastName,
          email: input.email,
          attendanceMode: mapAttendanceMode('guide'),
          marketingConsent: Boolean(input.marketing_consent),
          crmLeadId: lead.leadId,
          sourceUtm: buildSourceUtm({
            reference: lead.reference,
            topicTitle: input.topic_title,
            programSlug: 'b2c-back-pain-guide',
            utms,
          }),
        }),
      );

      return NextResponse.json(
        { success: true, reference: lead.reference },
        { headers: getRateLimitHeaders(rateLimit) },
      );
    }

    const sessions = await loadPublicEducationSessions();
    const session = getFreeSession(input.session_id, sessions);
    if (!session || session.isoDate !== input.session_date) {
      return NextResponse.json(
        { error: 'Please choose a listed education session.' },
        { status: 400, headers: getRateLimitHeaders(rateLimit) },
      );
    }
    if (!sessionFormats(session).includes(input.format)) {
      return NextResponse.json(
        { error: 'Please choose a format offered for this session.' },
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

    const [programId, sessionId] = await Promise.all([
      resolveEducationProgramId(lead.supabase, session.programSlug),
      resolveEducationSessionId(lead.supabase, {
        title: session.title,
        sessionDate: session.isoDate,
        knownId: session.aimosSessionId,
      }),
    ]);

    await insertEducationRegistration(
      lead.supabase,
      buildEducationRegistrationRow({
        programId,
        sessionId,
        firstName: input.first_name,
        lastName: input.last_name,
        email: input.email,
        phone: input.phone,
        attendanceMode: mapAttendanceMode(input.format),
        marketingConsent: Boolean(input.marketing_consent),
        crmLeadId: lead.leadId,
        sourceUtm: buildSourceUtm({
          reference: lead.reference,
          sessionSlug: session.id,
          sessionDate: session.isoDate,
          programSlug: session.programSlug,
          utms,
        }),
      }),
    );

    return NextResponse.json(
      {
        success: true,
        reference: lead.reference,
        session_id: session.id,
        session_date: session.isoDate,
      },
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
