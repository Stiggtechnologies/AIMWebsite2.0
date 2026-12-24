import { CLINIC_LOCATION_LABEL } from './copy.ts';
import type { EducationFormat, FreeSession } from './catalog.ts';

function toIcsLocal(isoDate: string, hhmm: string): string {
  return `${isoDate.replace(/-/g, '')}T${hhmm.replace(':', '')}00`;
}

function escapeIcs(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');
}

export function buildSessionIcs(options: {
  session: FreeSession;
  format: EducationFormat;
  attendeeName?: string;
}): string {
  const { session, format } = options;
  const stamp = new Date()
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
  const location =
    format === 'in_clinic'
      ? CLINIC_LOCATION_LABEL
      : 'Live online Zoom — join details sent after registration';
  const description = [
    session.summary,
    `Presenter: ${session.presenter}`,
    format === 'in_clinic' ? 'Format: In-clinic at Centre 87' : 'Format: Live Zoom',
    'This free session provides general physiotherapy education only and is not an individual physiotherapy assessment or treatment.',
  ].join('\\n');

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alberta Injury Management//Education//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${session.id}-${session.isoDate}@aimphysiotherapy.ca`,
    `DTSTAMP:${stamp}`,
    `DTSTART;TZID=${session.timezone}:${toIcsLocal(session.isoDate, session.startLocal)}`,
    `DTEND;TZID=${session.timezone}:${toIcsLocal(session.isoDate, session.endLocal)}`,
    `SUMMARY:${escapeIcs(session.title)}`,
    `DESCRIPTION:${escapeIcs(description)}`,
    `LOCATION:${escapeIcs(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}

export function downloadIcsFile(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function downloadTextFile(filename: string, contents: string): void {
  const blob = new Blob([contents], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
