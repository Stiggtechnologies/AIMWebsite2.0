'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { CalendarPlus, CheckCircle2, Download } from 'lucide-react';
import { ConsentCheckbox } from '@/components/education/consent-checkbox';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  CORPORATE_PROGRAMS,
  FREE_SESSIONS,
  HEADCOUNT_BANDS,
  INDUSTRY_OPTIONS,
  formatSessionWhen,
  getFreeSession,
  sessionFormats,
  type EducationFormat,
  type FreeSession,
} from '@/lib/education/catalog';
import {
  COVERAGE_ELIGIBILITY_NOTE,
  CPTA_SAME_DAY_NOTE,
  EDUCATION_PAGE_DISCLAIMER,
  FREE_SESSION_DISCLAIMER,
  LIVE_SESSION_SAFETY_NOTE,
} from '@/lib/education/copy';
import { EMPLOYER_BRIEF_TEXT } from '@/lib/education/employer-brief';
import { buildSessionIcs, downloadIcsFile, downloadTextFile } from '@/lib/education/ics';
import {
  QUIZ_CONCERNS,
  QUIZ_DEMANDS,
  QUIZ_DURATIONS,
  QUIZ_FORMATS,
  QUIZ_GOALS,
  buildGuideText,
  recommendFromQuiz,
  type QuizAnswers,
} from '@/lib/education/quiz';
import { getUtmsForPayload } from '@/lib/utm';
import { cn } from '@/lib/utils';

type Track = 'patient' | 'workforce';

const QUIZ_STEPS = [
  { key: 'concern', title: 'What is your primary concern?', options: QUIZ_CONCERNS },
  { key: 'duration', title: 'How long has this been going on?', options: QUIZ_DURATIONS },
  { key: 'goal', title: 'What is your primary goal?', options: QUIZ_GOALS },
  { key: 'demand', title: 'What does a typical day ask of your body?', options: QUIZ_DEMANDS },
  { key: 'format', title: 'How would you prefer to learn?', options: QUIZ_FORMATS },
] as const;

export function EducationLanding({ sessions = FREE_SESSIONS }: { sessions?: FreeSession[] }) {
  const catalog = sessions.length > 0 ? sessions : FREE_SESSIONS;
  const [track, setTrack] = useState<Track>('patient');

  useEffect(() => {
    const applyHash = () => {
      setTrack(window.location.hash === '#workforce' ? 'workforce' : 'patient');
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  function selectTrack(next: Track) {
    setTrack(next);
    const hash = next === 'workforce' ? '#workforce' : '#patient';
    window.history.replaceState(null, '', hash);
  }

  return (
    <div className="bg-[#F4F7F8] text-aim-slate">
      <section className="border-b border-aim-divider-gray/70 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-aim-teal">AIM education</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-aim-navy sm:text-4xl">
            Community talks and workforce education
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-aim-slate/80 sm:text-base">
            Free monthly community education talks, practical guides, and employer briefings from the
            Alberta Injury Management team in Edmonton. Clinical assessment is booked separately.
          </p>
          <p className="mt-4 rounded-2xl bg-[#F7FAFB] p-4 text-sm leading-6 text-aim-slate ring-1 ring-black/5">
            {EDUCATION_PAGE_DISCLAIMER}
          </p>
          <p className="mt-3 text-sm leading-6 text-aim-slate/80">{LIVE_SESSION_SAFETY_NOTE}</p>
          <p className="mt-2 text-sm leading-6 text-aim-slate/80">{COVERAGE_ELIGIBILITY_NOTE}</p>
        </div>
      </section>

      <div className="border-b border-aim-divider-gray/70 bg-[#F4F7F8]">
        <div className="mx-auto flex max-w-3xl gap-2 px-4 py-3 sm:px-6" role="tablist" aria-label="Education tracks">
          <TrackTab
            selected={track === 'patient'}
            onClick={() => selectTrack('patient')}
            label="Free Community Talks"
          />
          <TrackTab
            selected={track === 'workforce'}
            onClick={() => selectTrack('workforce')}
            label="Corporate & Workforce Education"
          />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
        {track === 'patient' ? <PatientTrack sessions={catalog} /> : <WorkforceTrack />}
      </div>
    </div>
  );
}

function TrackTab({
  selected,
  onClick,
  label,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={selected}
      onClick={onClick}
      className={cn(
        'min-h-[44px] flex-1 rounded-full px-3 text-sm font-medium transition-colors',
        selected ? 'bg-aim-navy text-white' : 'bg-white text-aim-navy ring-1 ring-aim-divider-gray/80 hover:bg-aim-steel-blue',
      )}
    >
      {label}
    </button>
  );
}

function PatientTrack({ sessions }: { sessions: FreeSession[] }) {
  const [selectedId, setSelectedId] = useState(sessions[0].id);

  return (
    <div className="space-y-8">
      <QuizRung sessions={sessions} onRecommendSession={setSelectedId} />
      <SessionsRung sessions={sessions} selectedId={selectedId} onSelect={setSelectedId} />
    </div>
  );
}

function QuizRung({
  sessions,
  onRecommendSession,
}: {
  sessions: FreeSession[];
  onRecommendSession: (sessionId: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Partial<QuizAnswers>>({});
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloaded, setDownloaded] = useState(false);
  const [emailedRef, setEmailedRef] = useState<string | null>(null);

  const complete = QUIZ_STEPS.every((item) => Boolean(answers[item.key]));
  const recommendation = complete ? recommendFromQuiz(answers as QuizAnswers, sessions) : null;
  const current = QUIZ_STEPS[step];

  const recommendedSessionId = recommendation?.session.id;
  useEffect(() => {
    if (recommendedSessionId) onRecommendSession(recommendedSessionId);
  }, [recommendedSessionId, onRecommendSession]);

  function downloadGuide() {
    if (!recommendation || !complete) return;
    downloadTextFile(
      `${recommendation.guideId}.txt`,
      buildGuideText(answers as QuizAnswers, recommendation),
    );
    setDownloaded(true);
  }

  async function emailGuide(event: FormEvent) {
    event.preventDefault();
    if (!recommendation || !complete) return;
    setError(null);
    if (fullName.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/education/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'guide_request',
          full_name: fullName.trim(),
          email: email.trim(),
          marketing_consent: consent,
          topic_title: recommendation.guideTitle,
          session_title: recommendation.session.title,
          page_path: '/education',
          ...getUtmsForPayload(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'We could not save your request.');
      setEmailedRef(payload.reference || 'saved');
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not save your request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="self-check" className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-aim-teal">Start here</p>
      <h2 className="mt-1 text-2xl font-semibold text-aim-navy">60-second education topic check</h2>
      <p className="mt-2 text-sm leading-6 text-aim-slate/80">
        Five questions stay in your browser. You will see a general education topic immediately. This is not an assessment, and the answers are not saved.
      </p>

      {!complete ? (
        <div className="mt-5">
          <p className="text-xs font-medium text-aim-slate/70">Question {step + 1} of 5</p>
          <h3 className="mt-1 text-lg font-semibold text-aim-navy">{current.title}</h3>
          <div className="mt-4 grid gap-2">
            {current.options.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setAnswers((prev) => ({ ...prev, [current.key]: option.id }));
                  setStep((value) => Math.min(value + 1, QUIZ_STEPS.length - 1));
                }}
                className="min-h-[48px] rounded-xl bg-[#F7FAFB] px-4 text-left text-sm font-medium text-aim-navy ring-1 ring-aim-divider-gray/80 hover:bg-aim-steel-blue"
              >
                {option.label}
              </button>
            ))}
          </div>
          {step > 0 && (
            <button
              type="button"
              onClick={() => setStep((value) => Math.max(0, value - 1))}
              className="mt-4 min-h-[44px] text-sm font-medium text-aim-navy hover:text-aim-teal"
            >
              Back
            </button>
          )}
        </div>
      ) : recommendation ? (
        <div className="mt-5 space-y-4">
          <div className="rounded-2xl bg-aim-steel-blue/70 p-4">
            <p className="text-sm font-semibold text-aim-navy">{recommendation.guideTitle}</p>
            <p className="mt-2 text-sm leading-6 text-aim-slate">{recommendation.summary}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm leading-6 text-aim-slate">
              {recommendation.tips.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-aim-navy">
              Recommended free talk: <span className="font-semibold">{recommendation.session.title}</span>
            </p>
          </div>

          <Button
            type="button"
            onClick={downloadGuide}
            className="h-12 w-full bg-aim-cta-primary text-white hover:bg-aim-cta-primary/90"
          >
            <Download className="mr-2 h-4 w-4" aria-hidden="true" />
            {downloaded ? 'Download the guide again' : 'Download the matching guide'}
          </Button>
          <p className="text-xs leading-5 text-aim-slate/70">
            The guide downloads immediately. No email or marketing opt-in is required.
          </p>

          {emailedRef ? (
            <div className="rounded-2xl bg-aim-teal/10 p-4">
              <CheckCircle2 className="h-6 w-6 text-aim-teal" aria-hidden="true" />
              <p className="mt-2 font-semibold text-aim-navy">Guide email request saved.</p>
              <p className="mt-1 text-sm leading-6 text-aim-slate">Reference {emailedRef}.</p>
            </div>
          ) : (
            <form className="space-y-3" onSubmit={emailGuide}>
              <p className="text-sm font-medium text-aim-navy">Optional: email me this guide</p>
              <div className="space-y-2">
                <Label htmlFor="quiz-name">Name</Label>
                <Input id="quiz-name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="quiz-email">Email</Label>
                <Input id="quiz-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
              </div>
              <ConsentCheckbox id="quiz-consent" checked={consent} onChecked={setConsent} />
              {error && <p className="text-sm text-red-700">{error}</p>}
              <Button type="submit" disabled={submitting} variant="outline" className="h-12 w-full border-aim-navy text-aim-navy">
                {submitting ? 'Saving…' : 'Email me the guide'}
              </Button>
            </form>
          )}
        </div>
      ) : null}
    </section>
  );
}

function SessionsRung({
  sessions,
  selectedId,
  onSelect,
}: {
  sessions: FreeSession[];
  selectedId: string;
  onSelect: (sessionId: string) => void;
}) {
  const session = getFreeSession(selectedId, sessions) ?? sessions[0];

  return (
    <section id="free-sessions" className="space-y-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-aim-teal">Free monthly community talks</p>
        <h2 className="mt-1 text-2xl font-semibold text-aim-navy">Community talks at Centre 87 and on Zoom</h2>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">{FREE_SESSION_DISCLAIMER}</p>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">{LIVE_SESSION_SAFETY_NOTE}</p>
      </div>

      <div className="grid gap-3">
        {sessions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            className={cn(
              'rounded-2xl p-4 text-left shadow-sm ring-1 transition-colors',
              selectedId === item.id ? 'bg-white ring-aim-teal' : 'bg-white ring-black/5 hover:ring-aim-teal/40',
            )}
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-aim-teal">
              {item.monthLabel} · {item.formatLabel}
            </p>
            <h3 className="mt-1 text-lg font-semibold text-aim-navy">{item.title}</h3>
            <p className="mt-1 text-sm text-aim-slate">{item.presenter}</p>
            <p className="mt-2 text-sm leading-6 text-aim-slate/80">{item.summary}</p>
            <p className="mt-2 text-sm text-aim-navy">{formatSessionWhen(item)}</p>
          </button>
        ))}
      </div>

      <SessionRegisterForm session={session} />
    </section>
  );
}

function SessionRegisterForm({ session }: { session: FreeSession }) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const availableFormats = sessionFormats(session);
  const [format, setFormat] = useState<EducationFormat>(availableFormats[0]);

  useEffect(() => {
    setFormat(sessionFormats(session)[0]);
  }, [session]);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<{ reference: string } | null>(null);

  const ics = useMemo(() => buildSessionIcs({ session, format }), [session, format]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (!firstName.trim() || !lastName.trim()) {
      setError('Please enter your first and last name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/education/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kind: 'free_session',
          first_name: firstName.trim(),
          last_name: lastName.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          session_id: session.id,
          session_date: session.isoDate,
          format,
          marketing_consent: consent,
          page_path: '/education',
          ...getUtmsForPayload(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'We could not save your registration.');
      setDone({ reference: payload.reference || 'saved' });
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not save your registration.');
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
        <CheckCircle2 className="h-7 w-7 text-aim-teal" aria-hidden="true" />
        <h3 className="mt-2 text-xl font-semibold text-aim-navy">You are registered</h3>
        <p className="mt-2 text-sm leading-6 text-aim-slate">
          {session.title} · {formatSessionWhen(session)}. Reference {done.reference}.
        </p>
        <p className="mt-2 text-sm leading-6 text-aim-slate">{LIVE_SESSION_SAFETY_NOTE}</p>
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <Button
            type="button"
            onClick={() => downloadIcsFile(`${session.id}.ics`, ics)}
            className="h-12 bg-aim-navy text-white hover:bg-aim-navy/90"
          >
            <CalendarPlus className="mr-2 h-4 w-4" aria-hidden="true" />
            Add to calendar
          </Button>
          <Button asChild variant="outline" className="h-12 border-aim-navy text-aim-navy">
            <Link href={`/book?from_free_session=${session.isoDate}`}>Book a 1-on-1 assessment</Link>
          </Button>
        </div>
        <p className="mt-3 text-sm leading-6 text-aim-slate/80">{CPTA_SAME_DAY_NOTE}</p>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">{COVERAGE_ELIGIBILITY_NOTE}</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
      <h3 className="text-lg font-semibold text-aim-navy">Register for {session.title}</h3>
      <p className="text-sm text-aim-slate/80">{formatSessionWhen(session)}</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="session-first">First name</Label>
          <Input id="session-first" value={firstName} onChange={(e) => setFirstName(e.target.value)} className="h-12" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="session-last">Last name</Label>
          <Input id="session-last" value={lastName} onChange={(e) => setLastName(e.target.value)} className="h-12" />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="session-email">Email</Label>
        <Input id="session-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="session-phone">Phone (optional)</Label>
        <Input id="session-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-12" />
      </div>
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-aim-navy">Format</legend>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(
            [
              ['in_clinic', 'In-clinic at Centre 87'],
              ['live_zoom', 'Live Zoom'],
            ] as const
          )
            .filter(([value]) => availableFormats.includes(value))
            .map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFormat(value)}
              className={cn(
                'min-h-[44px] rounded-xl text-sm font-medium',
                format === value ? 'bg-aim-navy text-white' : 'bg-[#F7FAFB] text-aim-navy ring-1 ring-aim-divider-gray/80',
              )}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>
      <p className="text-xs leading-5 text-aim-slate/70">
        Session confirmation and reminders are transactional. Marketing updates stay optional below.
      </p>
      <ConsentCheckbox id="session-consent" checked={consent} onChecked={setConsent} />
      <p className="text-xs leading-5 text-aim-slate/70">{LIVE_SESSION_SAFETY_NOTE}</p>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <Button type="submit" disabled={submitting} className="h-12 w-full bg-aim-cta-primary text-white hover:bg-aim-cta-primary/90">
        {submitting ? 'Saving…' : 'Register for this free talk'}
      </Button>
    </form>
  );
}

function WorkforceTrack() {
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industry, setIndustry] = useState<(typeof INDUSTRY_OPTIONS)[number]['id']>('office');
  const [headcount, setHeadcount] = useState<(typeof HEADCOUNT_BANDS)[number]['id']>('1-24');
  const [program, setProgram] = useState<(typeof CORPORATE_PROGRAMS)[number]['id']>('msi-wcb-brief');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (company.trim().length < 2 || contact.trim().length < 2) {
      setError('Please enter the company and contact name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a phone number we can reach you on.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/education/corporate-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          company_name: company.trim(),
          contact_name: contact.trim(),
          email: email.trim(),
          phone: phone.trim(),
          industry,
          headcount_band: headcount,
          interested_program: program,
          marketing_consent: consent,
          page_path: '/education#workforce',
          ...getUtmsForPayload(),
        }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error || 'We could not save your inquiry.');
      setReference(payload.reference || 'saved');
      if (program === 'msi-wcb-brief') {
        downloadTextFile('edmonton-employer-msi-wcb-brief.txt', EMPLOYER_BRIEF_TEXT);
      }
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : 'We could not save your inquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div id="workforce" className="space-y-6">
      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-aim-teal">Edmonton employers</p>
        <h2 className="mt-1 text-2xl font-semibold text-aim-navy">Corporate and workforce education</h2>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">
          Built for HR leaders and HSE/safety managers in office, industrial/trades, and healthcare settings.
          A person from the clinic follows up on paid programs and on-site dates.
        </p>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">{COVERAGE_ELIGIBILITY_NOTE}</p>
      </section>

      <div className="grid gap-3">
        {CORPORATE_PROGRAMS.map((item) => (
          <article key={item.id} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold text-aim-navy">{item.title}</h3>
              <p className="shrink-0 text-sm font-semibold text-aim-teal">{item.priceLabel}</p>
            </div>
            <p className="mt-2 text-sm leading-6 text-aim-slate/80">{item.summary}</p>
          </article>
        ))}
      </div>

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <h3 className="text-lg font-semibold text-aim-navy">Employer MSI brief</h3>
          <Button
            type="button"
            variant="outline"
            className="h-12 border-aim-navy text-aim-navy"
            onClick={() => downloadTextFile('edmonton-employer-msi-wcb-brief.txt', EMPLOYER_BRIEF_TEXT)}
          >
            <Download className="mr-2 h-4 w-4" aria-hidden="true" />
            Download the employer brief
          </Button>
        </div>
        <p className="mt-2 text-sm leading-6 text-aim-slate/80">
          The brief downloads immediately. Use the form below if you also want a lunch-and-learn or workshop inquiry.
        </p>
      </section>

      <section className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6">
        <h3 className="text-lg font-semibold text-aim-navy">Request a briefing or workshop</h3>
        {reference ? (
          <div className="mt-4">
            <CheckCircle2 className="h-7 w-7 text-aim-teal" aria-hidden="true" />
            <p className="mt-2 font-semibold text-aim-navy">Inquiry received</p>
            <p className="mt-1 text-sm leading-6 text-aim-slate">Reference {reference}.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="mt-4 space-y-3">
            <div className="space-y-2">
              <Label htmlFor="company-name">Company name</Label>
              <Input id="company-name" value={company} onChange={(e) => setCompany(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-name">Contact name</Label>
              <Input id="contact-name" value={contact} onChange={(e) => setContact(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="work-email">Work email</Label>
              <Input id="work-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="work-phone">Phone</Label>
              <Input id="work-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-12" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="industry">Industry</Label>
              <select
                id="industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value as typeof industry)}
                className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {INDUSTRY_OPTIONS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="headcount">Employee headcount</Label>
              <select
                id="headcount"
                value={headcount}
                onChange={(e) => setHeadcount(e.target.value as typeof headcount)}
                className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {HEADCOUNT_BANDS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="program">Interested program</Label>
              <select
                id="program"
                value={program}
                onChange={(e) => setProgram(e.target.value as typeof program)}
                className="h-12 w-full rounded-md border border-input bg-background px-3 text-sm"
              >
                {CORPORATE_PROGRAMS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.title}
                  </option>
                ))}
              </select>
            </div>
            <ConsentCheckbox id="corporate-consent" checked={consent} onChecked={setConsent} />
            {error && <p className="text-sm text-red-700">{error}</p>}
            <Button type="submit" disabled={submitting} className="h-12 w-full bg-aim-cta-primary text-white hover:bg-aim-cta-primary/90">
              {submitting ? 'Saving…' : 'Send corporate inquiry'}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}
