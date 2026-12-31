'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  Phone,
  Sparkles,
} from 'lucide-react';
import { BookingHeader } from '@/components/booking/booking-header';
import { GettingHereBookingNote } from '@/components/blocks/getting-here';
import { PractitionerAvatar } from '@/components/booking/practitioner-avatar';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useTracking } from '@/components/providers/tracking-provider';
import {
  ANY_PRACTITIONER_ID,
  BOOKABLE_PRACTITIONERS,
  BOOKING_SERVICES,
  COVERAGE_OPTIONS,
  DISCIPLINE_FILTERS,
  PRACTICE_PERFECT_PORTAL_URL,
  RESTRICTED_BOOKING_SLUGS,
  UNLISTED_BOOKING_SLUGS,
  coverageHintFromServiceSlug,
  digitsOnly,
  disciplineFromServiceSlug,
  formatDuration,
  getBookingPractitioner,
  getBookingService,
  groupServicesForDisplay,
  isPractitionerBookable,
  servicesForPractitioner,
  splitFullName,
  type BookingPractitioner,
  type BookingService,
  type CoverageId,
  type DisciplineFilter,
  type ServiceDisplayGroup,
} from '@/lib/booking/catalog';
import {
  formatPreferredDateTime,
  timeSlotsForDay,
  upcomingBookableDays,
  type TimeSlot,
} from '@/lib/booking/schedule';
import {
  CENTRAL_PHONE_DISPLAY,
  CENTRAL_PHONE_TEL,
  DEFAULT_LOCATION,
  SERVICE_BOOKING_RULES,
  getBookingRestrictionMessage,
  type ServiceSlug,
} from '@/lib/config';
import { CPTA_SAME_DAY_NOTE } from '@/lib/education/copy';
import { isSameDayPaidBookingBlocked, parseFreeSessionDate } from '@/lib/education/same-day';
import { getUtmsForPayload } from '@/lib/utm';
import { cn } from '@/lib/utils';

type Step = 1 | 2 | 3 | 4;
type PatientType = 'new' | 'returning';

const STEP_LABELS = ['Practitioner', 'Time', 'Details', 'Done'] as const;

function uniqueServicesForFilter(
  filter: DisciplineFilter,
  practitioners: BookingPractitioner[],
  services: BookingService[],
): BookingService[] {
  const seen = new Set<string>();
  const list: BookingService[] = [];
  for (const person of practitioners) {
    if (filter !== 'all' && person.discipline !== filter) continue;
    for (const service of servicesForPractitioner(person, services)) {
      if (seen.has(service.id)) continue;
      seen.add(service.id);
      list.push(service);
    }
  }
  return list;
}

export function BookingFlow({
  practitioners = BOOKABLE_PRACTITIONERS,
  services = BOOKING_SERVICES,
}: {
  practitioners?: BookingPractitioner[];
  services?: BookingService[];
}) {
  const searchParams = useSearchParams();
  const { personaType, trackFormStart, trackBookingConfirmation } = useTracking();
  const siteService = searchParams.get('service');
  const sitePractitioner = searchParams.get('practitioner');
  const siteCondition = searchParams.get('condition');
  const siteLocation = searchParams.get('location') || DEFAULT_LOCATION.slug;
  const fromFreeSession = parseFreeSessionDate(searchParams.get('from_free_session'));
  const hintedPractitioner = sitePractitioner
    ? getBookingPractitioner(sitePractitioner, practitioners)
    : undefined;

  const [step, setStep] = useState<Step>(1);
  const [filter, setFilter] = useState<DisciplineFilter>('all');
  const [anyPickerOpen, setAnyPickerOpen] = useState(false);
  const [practitionerId, setPractitionerId] = useState<string | null>(null);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [isoDate, setIsoDate] = useState<string | null>(null);
  const [timeLabel, setTimeLabel] = useState<string | null>(null);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [patientType, setPatientType] = useState<PatientType>('new');
  const [coverage, setCoverage] = useState<CoverageId>('unsure');
  const [note, setNote] = useState('');
  const [smsConsent, setSmsConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [bookingRef, setBookingRef] = useState<string | null>(null);

  useEffect(() => {
    trackFormStart('self-book', 'booking');
  }, [trackFormStart]);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const next = event.state?.bookStep;
      if (next === 1 || next === 2 || next === 3 || next === 4) {
        setStep(next);
        setError(null);
      }
    };
    window.history.replaceState({ bookStep: 1 }, '');
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (hintedPractitioner) {
      setFilter(hintedPractitioner.discipline);
    } else {
      const hinted = disciplineFromServiceSlug(siteService, services);
      if (hinted) setFilter(hinted);
    }
    const coverageHint = coverageHintFromServiceSlug(siteService);
    if (coverageHint) setCoverage(coverageHint);
  }, [siteService, services, hintedPractitioner]);

  const practitioner = practitionerId && practitionerId !== ANY_PRACTITIONER_ID
    ? getBookingPractitioner(practitionerId, practitioners)
    : undefined;
  const service = serviceId ? getBookingService(serviceId, services) : undefined;
  const durationMin = service?.durationMin ?? 60;

  const days = useMemo(() => upcomingBookableDays(durationMin), [durationMin]);
  const selectableDays = useMemo(
    () => days.filter((day) => day.isoDate !== fromFreeSession),
    [days, fromFreeSession],
  );
  const slots = useMemo(
    () => (isoDate ? timeSlotsForDay(isoDate, durationMin) : []),
    [isoDate, durationMin]
  );

  useEffect(() => {
    if (step !== 2) return;
    if (isoDate && isoDate === fromFreeSession) {
      setIsoDate(selectableDays[0]?.isoDate ?? null);
      setTimeLabel(null);
      return;
    }
    if (!isoDate && selectableDays[0]) setIsoDate(selectableDays[0].isoDate);
  }, [step, isoDate, selectableDays, fromFreeSession]);

  const visiblePractitioners = practitioners.filter((person) => {
    if (!isPractitionerBookable(person)) return false;
    if (hintedPractitioner && person.id !== hintedPractitioner.id) return false;
    if (filter !== 'all' && person.discipline !== filter) return false;
    if (!siteService) return true;
    return servicesForPractitioner(person, services).some((item) => item.siteSlugs.includes(siteService));
  });
  const stepOnePractitioners = hintedPractitioner
    ? (visiblePractitioners.length
        ? visiblePractitioners
        : practitioners.filter((person) => person.id === hintedPractitioner.id && isPractitionerBookable(person)))
    : (visiblePractitioners.length
        ? visiblePractitioners
        : practitioners.filter((p) => isPractitionerBookable(p) && (filter === 'all' || p.discipline === filter)));

  const restrictionSlug = siteService && SERVICE_BOOKING_RULES[siteService as ServiceSlug]
    ? (siteService as ServiceSlug)
    : null;
  const restrictionMessage = restrictionSlug ? getBookingRestrictionMessage(restrictionSlug) : null;
  const isRestricted = Boolean(
    siteService && (RESTRICTED_BOOKING_SLUGS as readonly string[]).includes(siteService)
  );
  const isUnlisted = Boolean(
    siteService && (UNLISTED_BOOKING_SLUGS as readonly string[]).includes(siteService)
  );

  function goToStep(next: Step) {
    setStep(next);
    window.history.pushState({ bookStep: next }, '');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function selectPractitionerService(personId: string, nextServiceId: string) {
    setPractitionerId(personId);
    setServiceId(nextServiceId);
    setIsoDate(null);
    setTimeLabel(null);
    setAnyPickerOpen(false);
    goToStep(2);
  }

  function goBack() {
    setError(null);
    if (step === 2 || step === 3) window.history.back();
  }

  async function submitRequest() {
    setError(null);
    const name = fullName.trim();
    const phoneDigits = digitsOnly(phone);
    const emailValue = email.trim();

    if (name.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phoneDigits.length < 10) {
      setError('Please enter a mobile phone number we can reach you on.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!smsConsent) {
      setError('Please agree to receive a confirmation text or call about this request.');
      return;
    }
    if (!service || !isoDate || !timeLabel) {
      setError('Please choose a service and preferred time.');
      return;
    }
    if (isSameDayPaidBookingBlocked(isoDate, fromFreeSession)) {
      setError(CPTA_SAME_DAY_NOTE);
      return;
    }

    const { first_name, last_name } = splitFullName(name);
    const preferred = formatPreferredDateTime(isoDate, timeLabel);
    const practitionerLabel = practitioner?.name ?? 'First available / any practitioner';
    const coverageLabel = COVERAGE_OPTIONS.find((option) => option.id === coverage)?.label ?? 'Not sure';

    setSubmitting(true);
    try {
      const response = await fetch('/api/booking/confirm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          handoff_type: 'booking',
          persona: personaType || 'patient',
          program: service.id,
          location: siteLocation,
          preferred_times: [preferred],
          contact_method: 'phone',
          contact_value: phone.trim(),
          first_name,
          last_name,
          email: emailValue,
          phone: phone.trim(),
          booking_mode: 'PATIENT_SELF_BOOK',
          urgency: 'medium',
          practitioner: practitionerLabel,
          practitioner_id: practitionerId,
          service: `${service.name} (${formatDuration(service.durationMin)})`,
          service_id: service.id,
          discipline: service.discipline,
          preferred_date: isoDate,
          preferred_time: timeLabel,
          patient_type: patientType,
          coverage: coverageLabel,
          sms_consent: smsConsent,
          from_free_session: fromFreeSession ?? undefined,
          notes: [
            `Self-booking request`,
            `Patient type: ${patientType === 'new' ? 'New' : 'Returning'}`,
            `Coverage: ${coverageLabel}`,
            siteCondition ? `Condition page: ${siteCondition}` : null,
            siteService ? `Site service: ${siteService}` : null,
            note.trim() ? `Patient note: ${note.trim()}` : null,
          ].filter(Boolean).join(' · '),
          ...getUtmsForPayload(),
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(payload.error || 'Unable to send this booking request.');
      }

      setBookingRef(payload.booking_ref || null);
      trackBookingConfirmation(payload.booking_ref || 'unknown', service.name, siteLocation);
      goToStep(4);
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : 'Unable to send this booking request. Please call the clinic.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F4F7F8] text-aim-slate">
      <BookingHeader />

      <main className={cn('mx-auto max-w-3xl px-4 pt-5 sm:px-6 sm:pt-8', step === 2 ? 'pb-36' : 'pb-16')}>
        {isRestricted || isUnlisted ? (
          <RestrictionPanel
            title={isUnlisted ? 'This service is not available to book online' : 'Please call to arrange this service'}
            message={
              isUnlisted
                ? 'Chiropractic appointments are not offered through this booking page. Call the Edmonton clinic and our team will help you.'
                : restrictionMessage || 'This service is arranged with our team. Please call the clinic.'
            }
          />
        ) : (
          <>
            <div className="mb-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-aim-teal">Book online</p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight text-aim-navy sm:text-3xl">
                {step === 1 && 'Choose a practitioner and service'}
                {step === 2 && 'Choose a preferred day and time'}
                {step === 3 && 'Your details'}
                {step === 4 && 'Request received'}
              </h1>
              <p className="mt-2 text-sm leading-6 text-aim-slate/80">
                {step === 1 && 'No account needed. Tap a service under a practitioner to continue.'}
                {step === 2 && 'Preferred times during clinic hours. We will confirm what is open.'}
                {step === 3 && 'We will text or call to confirm. No account needed.'}
                {step === 4 && 'Thank you. We have your request and will follow up to confirm the appointment.'}
              </p>
            </div>

            <StepPills step={step} />

            {fromFreeSession && step < 4 && (
              <p className="mb-4 rounded-2xl bg-white p-4 text-sm leading-6 text-aim-navy shadow-sm ring-1 ring-black/5">
                {CPTA_SAME_DAY_NOTE}
              </p>
            )}

            {step > 1 && step < 4 && (
              <button
                type="button"
                onClick={goBack}
                className="mb-4 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-aim-navy hover:text-aim-teal"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {step === 2 ? 'Change practitioner or service' : 'Change day or time'}
              </button>
            )}

            {step > 1 && step < 4 && service && (
              <SelectionSummary
                practitioner={practitioner}
                anyPractitioner={practitionerId === ANY_PRACTITIONER_ID}
                service={service}
                isoDate={isoDate}
                timeLabel={timeLabel}
              />
            )}

            {step === 1 && (
              <StepOne
                filter={filter}
                onFilter={setFilter}
                practitioners={stepOnePractitioners}
                siteService={siteService}
                hideAnyPicker={Boolean(hintedPractitioner)}
                anyPickerOpen={anyPickerOpen}
                onToggleAny={() => setAnyPickerOpen((open) => !open)}
                anyServices={uniqueServicesForFilter(filter, practitioners, services)}
                catalogServices={services}
                onSelect={selectPractitionerService}
              />
            )}

            {step === 2 && service && (
              <StepTwo
                days={days}
                isoDate={isoDate}
                blockedDate={fromFreeSession}
                onSelectDay={(value) => {
                  if (value === fromFreeSession) return;
                  setIsoDate(value);
                  setTimeLabel(null);
                }}
                slots={slots}
                timeLabel={timeLabel}
                onSelectTime={setTimeLabel}
              />
            )}

            {step === 3 && (
              <StepThree
                fullName={fullName}
                phone={phone}
                email={email}
                patientType={patientType}
                coverage={coverage}
                note={note}
                smsConsent={smsConsent}
                error={error}
                submitting={submitting}
                onSubmit={submitRequest}
                onFullName={setFullName}
                onPhone={setPhone}
                onEmail={setEmail}
                onPatientType={setPatientType}
                onCoverage={setCoverage}
                onNote={setNote}
                onSmsConsent={setSmsConsent}
              />
            )}

            {step === 4 && service && isoDate && timeLabel && (
              <StepFour
                practitioner={practitioner}
                anyPractitioner={practitionerId === ANY_PRACTITIONER_ID}
                service={service}
                isoDate={isoDate}
                timeLabel={timeLabel}
                bookingRef={bookingRef}
                fullName={fullName}
              />
            )}
          </>
        )}

        <PortalLink />
      </main>

      {step === 2 && (
        <StickyBar
          disabled={!isoDate || !timeLabel}
          label="Continue"
          onClick={() => goToStep(3)}
        />
      )}
    </div>
  );
}

function StepPills({ step }: { step: Step }) {
  return (
    <ol className="mb-6 grid grid-cols-4 gap-2" aria-label="Booking progress">
      {STEP_LABELS.map((label, index) => {
        const number = (index + 1) as Step;
        const active = step === number;
        const done = step > number;
        return (
          <li key={label} className="min-w-0">
            <div
              className={cn(
                'h-1.5 rounded-full',
                done || active ? 'bg-aim-teal' : 'bg-aim-divider-gray/80'
              )}
            />
            <p className={cn('mt-1.5 truncate text-[11px] font-medium sm:text-xs', active ? 'text-aim-navy' : 'text-aim-slate/60')}>
              {label}
            </p>
          </li>
        );
      })}
    </ol>
  );
}

function StepOne({
  filter,
  onFilter,
  practitioners,
  siteService,
  hideAnyPicker,
  anyPickerOpen,
  onToggleAny,
  anyServices,
  catalogServices,
  onSelect,
}: {
  filter: DisciplineFilter;
  onFilter: (value: DisciplineFilter) => void;
  practitioners: BookingPractitioner[];
  siteService: string | null;
  hideAnyPicker?: boolean;
  anyPickerOpen: boolean;
  onToggleAny: () => void;
  anyServices: BookingService[];
  catalogServices: BookingService[];
  onSelect: (practitionerId: string, serviceId: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Discipline">
        {DISCIPLINE_FILTERS.map((item) => {
          const selected = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onFilter(item.id)}
              className={cn(
                'min-h-[44px] shrink-0 rounded-full px-4 text-sm font-medium transition-colors',
                selected
                  ? 'bg-aim-navy text-white'
                  : 'bg-white text-aim-navy ring-1 ring-aim-divider-gray/80 hover:bg-aim-steel-blue'
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {!hideAnyPicker && (
        <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <button
            type="button"
            onClick={onToggleAny}
            className="flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-aim-teal/15 text-aim-teal">
              <Sparkles className="h-6 w-6" aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-aim-navy">First available / Any practitioner</p>
              <p className="text-sm text-aim-slate/75">See the soonest preferred opening for the visit you need.</p>
            </div>
            <ChevronRight className={cn('h-5 w-5 text-aim-slate/50 transition-transform', anyPickerOpen && 'rotate-90')} />
          </button>
          {anyPickerOpen && (
            <div className="border-t border-aim-divider-gray/60 px-3 py-3 sm:px-4">
              <div className="flex flex-col gap-2">
                {groupServicesForDisplay(anyServices).map((group) => (
                  <ServiceGroupRow
                    key={group.key}
                    group={group}
                    siteService={siteService}
                    onSelect={(serviceId) => onSelect(ANY_PRACTITIONER_ID, serviceId)}
                  />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {practitioners.map((person) => (
        <PractitionerCard
          key={person.id}
          practitioner={person}
          services={catalogServices}
          siteService={siteService}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

function PractitionerCard({
  practitioner,
  services,
  siteService,
  onSelect,
}: {
  practitioner: BookingPractitioner;
  services: BookingService[];
  siteService: string | null;
  onSelect: (practitionerId: string, serviceId: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const groups = groupServicesForDisplay(servicesForPractitioner(practitioner, services));
  const visibleGroups = expanded || groups.length <= 5 ? groups : groups.slice(0, 5);
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-5">
      <div className="flex items-start gap-3">
        <PractitionerAvatar practitioner={practitioner} size={72} />
        <div className="min-w-0 pt-0.5">
          <h2 className="text-lg font-semibold leading-6 text-aim-navy">{practitioner.name}</h2>
          <p className="text-sm font-medium text-aim-teal">{practitioner.title}</p>
          <p className="mt-1 text-sm leading-5 text-aim-slate/75">{practitioner.specialty}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-col gap-2">
        {visibleGroups.map((group) => (
          <ServiceGroupRow
            key={group.key}
            group={group}
            siteService={siteService}
            onSelect={(serviceId) => onSelect(practitioner.id, serviceId)}
          />
        ))}
        {groups.length > 5 && (
          <button
            type="button"
            onClick={() => setExpanded((open) => !open)}
            className="min-h-[44px] rounded-xl px-3 text-left text-sm font-semibold text-aim-teal hover:bg-aim-steel-blue"
          >
            {expanded ? 'Show fewer services' : `Show all ${groups.length} services`}
          </button>
        )}
      </div>
    </article>
  );
}

function ServiceGroupRow({
  group,
  siteService,
  onSelect,
}: {
  group: ServiceDisplayGroup;
  siteService: string | null;
  onSelect: (serviceId: string) => void;
}) {
  const highlighted = Boolean(siteService && group.services.some((service) => service.siteSlugs.includes(siteService)));
  if (group.services.length === 1) {
    const service = group.services[0];
    return (
      <ServiceRow
        service={service}
        highlighted={highlighted}
        onClick={() => onSelect(service.id)}
      />
    );
  }

  return (
    <div
      className={cn(
        'rounded-xl px-3 py-2.5',
        highlighted ? 'bg-aim-steel-blue ring-1 ring-aim-teal/40' : 'bg-[#F7FAFB]'
      )}
    >
      <p className="text-sm font-medium leading-5 text-aim-navy">{group.name}</p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {group.services.map((service) => (
          <button
            key={service.id}
            type="button"
            onClick={() => onSelect(service.id)}
            aria-label={`${group.name}, ${formatDuration(service.durationMin)}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full bg-white px-3 text-xs font-semibold text-aim-navy ring-1 ring-aim-divider-gray/80 hover:bg-aim-steel-blue"
          >
            {service.durationMin} min
          </button>
        ))}
      </div>
    </div>
  );
}

function ServiceRow({
  service,
  highlighted,
  onClick,
}: {
  service: BookingService;
  highlighted?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${service.name}, ${formatDuration(service.durationMin)}`}
      className={cn(
        'flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
        highlighted
          ? 'bg-aim-steel-blue ring-1 ring-aim-teal/40'
          : 'bg-[#F7FAFB] hover:bg-aim-steel-blue'
      )}
    >
      <span className="min-w-0 text-sm font-medium leading-5 text-aim-navy">{service.name}</span>
      <span className="flex shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-aim-slate/70">
        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
        {formatDuration(service.durationMin)}
        <ChevronRight className="h-4 w-4 text-aim-teal" aria-hidden="true" />
      </span>
    </button>
  );
}

function StepTwo({
  days,
  isoDate,
  blockedDate,
  onSelectDay,
  slots,
  timeLabel,
  onSelectTime,
}: {
  days: ReturnType<typeof upcomingBookableDays>;
  isoDate: string | null;
  blockedDate: string | null;
  onSelectDay: (isoDate: string) => void;
  slots: TimeSlot[];
  timeLabel: string | null;
  onSelectTime: (label: string) => void;
}) {
  const grouped = {
    morning: slots.filter((slot) => slot.period === 'morning'),
    afternoon: slots.filter((slot) => slot.period === 'afternoon'),
    evening: slots.filter((slot) => slot.period === 'evening'),
  };

  return (
    <div className="space-y-5">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0" aria-label="Preferred day">
        {days.map((day) => {
          const selected = isoDate === day.isoDate;
          const blocked = blockedDate === day.isoDate;
          return (
            <button
              key={day.isoDate}
              type="button"
              disabled={blocked}
              aria-disabled={blocked}
              title={blocked ? CPTA_SAME_DAY_NOTE : undefined}
              onClick={() => onSelectDay(day.isoDate)}
              className={cn(
                'flex h-[84px] w-[68px] shrink-0 flex-col items-center justify-center rounded-2xl text-center transition-colors',
                blocked
                  ? 'cursor-not-allowed bg-white text-aim-slate/40 ring-1 ring-aim-divider-gray/60'
                  : selected
                    ? 'bg-aim-navy text-white'
                    : 'bg-white text-aim-navy ring-1 ring-aim-divider-gray/80'
              )}
            >
              <span className="text-[11px] font-semibold uppercase tracking-wide opacity-80">{day.weekdayShort}</span>
              <span className="text-xl font-semibold leading-6">{day.dayNumber}</span>
              <span className="text-[11px] opacity-80">{day.monthShort}</span>
            </button>
          );
        })}
      </div>

      {slots.length === 0 ? (
        <p className="rounded-2xl bg-white p-4 text-sm text-aim-slate ring-1 ring-black/5">
          No remaining preferred times on this day. Please choose another date.
        </p>
      ) : (
        (['morning', 'afternoon', 'evening'] as const).map((period) =>
          grouped[period].length ? (
            <section key={period}>
              <h2 className="mb-2 text-sm font-semibold capitalize text-aim-navy">{period}</h2>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {grouped[period].map((slot) => {
                  const selected = timeLabel === slot.label;
                  return (
                    <button
                      key={slot.label}
                      type="button"
                      onClick={() => onSelectTime(slot.label)}
                      className={cn(
                        'min-h-[44px] rounded-full text-sm font-medium transition-colors',
                        selected
                          ? 'bg-aim-teal text-white'
                          : 'bg-white text-aim-navy ring-1 ring-aim-divider-gray/80 hover:bg-aim-steel-blue'
                      )}
                    >
                      {slot.label}
                    </button>
                  );
                })}
              </div>
            </section>
          ) : null
        )
      )}
    </div>
  );
}

function StepThree({
  fullName,
  phone,
  email,
  patientType,
  coverage,
  note,
  smsConsent,
  error,
  submitting,
  onSubmit,
  onFullName,
  onPhone,
  onEmail,
  onPatientType,
  onCoverage,
  onNote,
  onSmsConsent,
}: {
  fullName: string;
  phone: string;
  email: string;
  patientType: PatientType;
  coverage: CoverageId;
  note: string;
  smsConsent: boolean;
  error: string | null;
  submitting: boolean;
  onSubmit: () => void;
  onFullName: (value: string) => void;
  onPhone: (value: string) => void;
  onEmail: (value: string) => void;
  onPatientType: (value: PatientType) => void;
  onCoverage: (value: CoverageId) => void;
  onNote: (value: string) => void;
  onSmsConsent: (value: boolean) => void;
}) {
  return (
    <form
      className="space-y-5 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:p-6"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="space-y-2">
        <Label htmlFor="full-name">Full name</Label>
        <Input id="full-name" autoComplete="name" value={fullName} onChange={(e) => onFullName(e.target.value)} className="h-12" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="mobile-phone">Mobile phone</Label>
        <Input id="mobile-phone" type="tel" autoComplete="tel" inputMode="tel" value={phone} onChange={(e) => onPhone(e.target.value)} className="h-12" />
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" autoComplete="email" value={email} onChange={(e) => onEmail(e.target.value)} className="h-12" />
      </div>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-aim-navy">Have you been to AIM before?</legend>
        <div className="grid grid-cols-2 gap-2">
          {(['new', 'returning'] as const).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => onPatientType(value)}
              className={cn(
                'min-h-[44px] rounded-xl text-sm font-medium',
                patientType === value ? 'bg-aim-navy text-white' : 'bg-[#F7FAFB] text-aim-navy ring-1 ring-aim-divider-gray/80'
              )}
            >
              {value === 'new' ? 'New patient' : 'Returning patient'}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium text-aim-navy">Coverage / visit type (optional)</legend>
        <div className="grid grid-cols-2 gap-2">
          {COVERAGE_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onCoverage(option.id)}
              className={cn(
                'min-h-[44px] rounded-xl px-2 text-sm font-medium',
                coverage === option.id ? 'bg-aim-navy text-white' : 'bg-[#F7FAFB] text-aim-navy ring-1 ring-aim-divider-gray/80'
              )}
            >
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="space-y-2">
        <Label htmlFor="note">Anything we should know? (optional)</Label>
        <Textarea
          id="note"
          value={note}
          onChange={(e) => onNote(e.target.value)}
          placeholder="Preferred contact times, accessibility needs, or a short reason for the visit."
          className="min-h-[96px]"
        />
        <p className="text-xs leading-5 text-aim-slate/70">
          Please leave out health card numbers, diagnoses, and other clinical details. We will collect those at the clinic.
        </p>
      </div>

      <label className="flex items-start gap-3 rounded-xl bg-[#F7FAFB] p-3">
        <Checkbox
          checked={smsConsent}
          onCheckedChange={(value) => onSmsConsent(value === true)}
          className="mt-0.5"
          id="sms-consent"
        />
        <span className="text-sm leading-5 text-aim-slate">
          I agree that Alberta Injury Management may text or call me at this number to confirm this appointment request.
        </span>
      </label>

      <GettingHereBookingNote />

      {error && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-800" role="alert">
          {error}
        </p>
      )}

      <Button
        type="button"
        disabled={submitting}
        onClick={onSubmit}
        className="h-12 w-full rounded-full bg-aim-navy text-base font-semibold text-white hover:bg-aim-navy/90"
      >
        {submitting ? 'Sending request…' : 'Request appointment'}
      </Button>
    </form>
  );
}

function StepFour({
  practitioner,
  anyPractitioner,
  service,
  isoDate,
  timeLabel,
  bookingRef,
  fullName,
}: {
  practitioner?: BookingPractitioner;
  anyPractitioner: boolean;
  service: BookingService;
  isoDate: string;
  timeLabel: string;
  bookingRef: string | null;
  fullName: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-7">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-aim-teal/15 text-aim-teal">
        <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
      </div>
      <h2 className="mt-4 text-xl font-semibold text-aim-navy">
        Booking request received — our Edmonton clinic will confirm your appointment shortly
      </h2>
      <p className="mt-2 text-sm leading-6 text-aim-slate/80">
        {fullName ? `${fullName.split(' ')[0]}, thank you. ` : ''}
        This is a request, not a locked calendar time. Our team will text or call to confirm.
      </p>

      <dl className="mt-5 space-y-3 rounded-2xl bg-[#F7FAFB] p-4 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-aim-slate/70">Practitioner</dt>
          <dd className="text-right font-medium text-aim-navy">
            {anyPractitioner ? 'First available / Any practitioner' : practitioner?.name}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-aim-slate/70">Service</dt>
          <dd className="text-right font-medium text-aim-navy">
            {service.name} · {formatDuration(service.durationMin)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-aim-slate/70">Preferred time</dt>
          <dd className="text-right font-medium text-aim-navy">{formatPreferredDateTime(isoDate, timeLabel)}</dd>
        </div>
        {bookingRef && (
          <div className="flex justify-between gap-4">
            <dt className="text-aim-slate/70">Reference</dt>
            <dd className="text-right font-medium text-aim-navy">{bookingRef}</dd>
          </div>
        )}
      </dl>

      <GettingHereBookingNote />

      <a
        href={`tel:${CENTRAL_PHONE_TEL}`}
        className="mt-5 inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap text-sm font-semibold text-aim-navy hover:text-aim-teal"
      >
        <Phone className="h-4 w-4 shrink-0 text-aim-teal" aria-hidden="true" />
        Need to talk sooner? Call {CENTRAL_PHONE_DISPLAY}
      </a>
    </div>
  );
}

function SelectionSummary({
  practitioner,
  anyPractitioner,
  service,
  isoDate,
  timeLabel,
}: {
  practitioner?: BookingPractitioner;
  anyPractitioner: boolean;
  service: BookingService;
  isoDate: string | null;
  timeLabel: string | null;
}) {
  return (
    <div className="mb-5 flex items-center gap-3 rounded-2xl bg-white px-3 py-3 shadow-sm ring-1 ring-black/5">
      {practitioner ? (
        <PractitionerAvatar practitioner={practitioner} size={44} />
      ) : (
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-aim-teal/15 text-aim-teal">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-aim-navy">
          {anyPractitioner ? 'First available / Any practitioner' : practitioner?.name}
        </p>
        <p className="text-xs leading-5 text-aim-slate/75">
          {service.name} · {formatDuration(service.durationMin)}
        </p>
        {isoDate && timeLabel && (
          <p className="text-xs leading-5 text-aim-slate/75">{formatPreferredDateTime(isoDate, timeLabel)}</p>
        )}
      </div>
    </div>
  );
}

function StickyBar({
  disabled,
  label,
  onClick,
}: {
  disabled: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-aim-divider-gray/70 bg-white/95 p-3 backdrop-blur sm:p-4">
      <div className="mx-auto max-w-3xl">
        <Button
          type="button"
          disabled={disabled}
          onClick={onClick}
          className="h-12 w-full rounded-full bg-aim-navy text-base font-semibold text-white hover:bg-aim-navy/90"
        >
          {label}
        </Button>
      </div>
    </div>
  );
}

function RestrictionPanel({ title, message }: { title: string; message: string }) {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 sm:p-7">
      <h1 className="text-2xl font-semibold text-aim-navy">{title}</h1>
      <p className="mt-3 text-sm leading-6 text-aim-slate">{message}</p>
      <a
        href={`tel:${CENTRAL_PHONE_TEL}`}
        className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-full bg-aim-navy px-5 text-sm font-semibold text-white"
      >
        Call {CENTRAL_PHONE_DISPLAY}
      </a>
      <p className="mt-4 text-sm">
        <Link href="/book" className="font-medium text-aim-teal hover:underline">
          Back to online booking
        </Link>
      </p>
    </div>
  );
}

function PortalLink() {
  return (
    <p className="mt-10 text-center text-xs leading-5 text-aim-slate/60">
      Returning patient with a Practice Perfect login?{' '}
      <a
        href={PRACTICE_PERFECT_PORTAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center underline decoration-aim-divider-gray underline-offset-2 hover:text-aim-navy"
      >
        Open the existing patient portal
      </a>
    </p>
  );
}
