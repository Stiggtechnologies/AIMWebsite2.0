const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function parseFreeSessionDate(value: string | null | undefined): string | null {
  const trimmed = value?.trim() ?? '';
  if (!ISO_DATE.test(trimmed)) return null;
  const [year, month, day] = trimmed.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() + 1 !== month ||
    utc.getUTCDate() !== day
  ) {
    return null;
  }
  return trimmed;
}

export function isSameDayPaidBookingBlocked(
  preferredDate: string | null | undefined,
  fromFreeSession: string | null | undefined,
): boolean {
  const sessionDate = parseFreeSessionDate(fromFreeSession);
  const bookingDate = parseFreeSessionDate(preferredDate);
  return Boolean(sessionDate && bookingDate && sessionDate === bookingDate);
}

export function nextCalendarDay(isoDate: string): string | null {
  const parsed = parseFreeSessionDate(isoDate);
  if (!parsed) return null;
  const [year, month, day] = parsed.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day + 1, 12, 0, 0));
  return utc.toISOString().slice(0, 10);
}
