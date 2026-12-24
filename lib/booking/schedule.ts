export const CLINIC_TIMEZONE = 'America/Edmonton';

/** Minutes from midnight. December hours confirmed for the booking page. */
const HOURS_BY_WEEKDAY: Record<number, { startMin: number; endMin: number } | null> = {
  0: null,
  1: { startMin: 8 * 60 + 30, endMin: 16 * 60 + 30 }, // Mon 8:30–4:30
  2: { startMin: 11 * 60, endMin: 19 * 60 }, // Tue 11–7
  3: { startMin: 9 * 60, endMin: 17 * 60 }, // Wed 9–5
  4: { startMin: 11 * 60, endMin: 19 * 60 }, // Thu 11–7
  5: { startMin: 9 * 60, endMin: 17 * 60 }, // Fri 9–5
  6: { startMin: 9 * 60, endMin: 12 * 60 }, // Sat 9–12
};

/** Inclusive holiday closures. Patients cannot request these dates. */
const HOLIDAY_CLOSURES: { start: string; end: string }[] = [
  { start: '2026-12-24', end: '2026-12-28' },
  { start: '2026-12-31', end: '2027-01-03' },
];

export const BOOKING_HOURS_LABEL = 'Mon 8:30–4:30 · Tue & Thu 11–7 · Wed & Fri 9–5 · Sat 9–12';

export function isHolidayClosed(isoDate: string): boolean {
  return HOLIDAY_CLOSURES.some((range) => isoDate >= range.start && isoDate <= range.end);
}

export type BookableDay = {
  isoDate: string;
  weekdayShort: string;
  weekdayLong: string;
  dayNumber: string;
  monthShort: string;
  label: string;
};

export type TimeSlot = {
  startMin: number;
  label: string;
  period: 'morning' | 'afternoon' | 'evening';
};

function edmontonParts(date: Date): { year: number; month: number; day: number; weekday: number; hour: number; minute: number } {
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_TIMEZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });
  const parts = Object.fromEntries(fmt.formatToParts(date).map((part) => [part.type, part.value]));
  const weekdayMap: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    weekday: weekdayMap[parts.weekday] ?? 0,
    hour: Number(parts.hour),
    minute: Number(parts.minute),
  };
}

function isoFromUtcNoon(year: number, month: number, day: number): string {
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return utc.toISOString().slice(0, 10);
}

function addCalendarDays(year: number, month: number, day: number, amount: number): { year: number; month: number; day: number } {
  const utc = new Date(Date.UTC(year, month - 1, day + amount, 12, 0, 0));
  return { year: utc.getUTCFullYear(), month: utc.getUTCMonth() + 1, day: utc.getUTCDate() };
}

function weekdayForIso(isoDate: string): number {
  const [year, month, day] = isoDate.split('-').map(Number);
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0)).getUTCDay();
}

function formatDay(isoDate: string): BookableDay {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekdayShort = new Intl.DateTimeFormat('en-CA', { weekday: 'short', timeZone: 'UTC' }).format(utc);
  const weekdayLong = new Intl.DateTimeFormat('en-CA', { weekday: 'long', timeZone: 'UTC' }).format(utc);
  const monthShort = new Intl.DateTimeFormat('en-CA', { month: 'short', timeZone: 'UTC' }).format(utc);
  return {
    isoDate,
    weekdayShort,
    weekdayLong,
    dayNumber: String(day),
    monthShort,
    label: `${weekdayLong}, ${monthShort} ${day}`,
  };
}

export function formatTimeLabel(startMin: number): string {
  const hour24 = Math.floor(startMin / 60);
  const minute = startMin % 60;
  const suffix = hour24 >= 12 ? 'PM' : 'AM';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minute.toString().padStart(2, '0')} ${suffix}`;
}

export function periodFor(startMin: number): TimeSlot['period'] {
  if (startMin < 12 * 60) return 'morning';
  if (startMin < 17 * 60) return 'afternoon';
  return 'evening';
}

export function hoursForIsoDate(isoDate: string): { startMin: number; endMin: number } | null {
  if (isHolidayClosed(isoDate)) return null;
  return HOURS_BY_WEEKDAY[weekdayForIso(isoDate)] ?? null;
}

/**
 * Next open clinic days in Edmonton, skipping Sundays and confirmed holiday
 * closures. If today is already closed or every remaining slot would run past
 * close for this duration, today is omitted. The strip keeps scanning so
 * patients still see about two weeks of open days after a holiday closure.
 */
export function upcomingBookableDays(durationMin: number, now: Date = new Date(), openDayCount = 14): BookableDay[] {
  const today = edmontonParts(now);
  const days: BookableDay[] = [];
  const maxLookahead = 45;

  for (let offset = 0; offset < maxLookahead && days.length < openDayCount; offset += 1) {
    const next = addCalendarDays(today.year, today.month, today.day, offset);
    const isoDate = isoFromUtcNoon(next.year, next.month, next.day);
    const hours = hoursForIsoDate(isoDate);
    if (!hours) continue;

    if (offset === 0) {
      const nowMin = today.hour * 60 + today.minute;
      const lastStart = hours.endMin - durationMin;
      if (nowMin + 30 > lastStart) continue;
    }

    days.push(formatDay(isoDate));
  }

  return days;
}

export function timeSlotsForDay(isoDate: string, durationMin: number, now: Date = new Date()): TimeSlot[] {
  const hours = hoursForIsoDate(isoDate);
  if (!hours) return [];

  const today = edmontonParts(now);
  const todayIso = isoFromUtcNoon(today.year, today.month, today.day);
  const nowMin = today.hour * 60 + today.minute;
  const slots: TimeSlot[] = [];

  for (let start = hours.startMin; start + durationMin <= hours.endMin; start += 30) {
    if (isoDate === todayIso && start < nowMin + 30) continue;
    slots.push({
      startMin: start,
      label: formatTimeLabel(start),
      period: periodFor(start),
    });
  }

  return slots;
}

/** Human-readable preferred time that will not trip the ISO date-of-birth PHI pattern. */
export function formatPreferredDateTime(isoDate: string, timeLabel: string): string {
  const day = formatDay(isoDate);
  const [year] = isoDate.split('-');
  return `${day.weekdayLong}, ${day.monthShort} ${day.dayNumber}, ${year} at ${timeLabel}`;
}
