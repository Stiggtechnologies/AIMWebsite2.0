export const DEFAULT_BOOKING_NOTIFICATION_EMAIL = 'aim2recover@albertainjurymanagement.ca';

type SendClinicEmail = (message: {
  subject: string;
  html: string;
  replyTo?: string | null;
  to?: string[];
}) => Promise<void>;

export type BookingRequestEmailInput = {
  reference: string;
  firstName?: string | null;
  lastName?: string | null;
  phone?: string | null;
  email?: string | null;
  patientType?: 'new' | 'returning' | null;
  coverage?: string | null;
  practitioner?: string | null;
  service?: string | null;
  discipline?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  preferredTimes?: string[] | null;
  notes?: string | null;
  source?: string | null;
  bookingMode?: string | null;
};

export type BookingRequestEmailResult = {
  sent: boolean;
  recipient: string;
  error?: string;
};

const DISCIPLINE_LABELS: Record<string, string> = {
  physiotherapy: 'Physiotherapy',
  massage: 'Massage Therapy',
  osteopathy: 'Manual Osteopathy',
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function display(value?: string | null): string {
  return value?.trim() || 'Not provided';
}

export function bookingNotificationRecipients(
  configured = process.env.BOOKING_NOTIFICATION_EMAIL || DEFAULT_BOOKING_NOTIFICATION_EMAIL,
): string[] {
  return configured
    .split(',')
    .map((email) => email.trim())
    .filter(Boolean);
}

export function patientDisplayName(input: Pick<BookingRequestEmailInput, 'firstName' | 'lastName'>): string {
  const name = [input.firstName, input.lastName].map((part) => part?.trim()).filter(Boolean).join(' ');
  return name || 'Web enquiry';
}

function formatIsoPreferredDateTime(isoDate: string, timeLabel: string): string {
  const [year, month, day] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const weekdayLong = new Intl.DateTimeFormat('en-CA', { weekday: 'long', timeZone: 'UTC' }).format(utc);
  const monthShort = new Intl.DateTimeFormat('en-CA', { month: 'short', timeZone: 'UTC' }).format(utc);
  return `${weekdayLong}, ${monthShort} ${day}, ${year} at ${timeLabel}`;
}

export function preferredDateTimeLabel(input: BookingRequestEmailInput): string {
  if (input.preferredDate && input.preferredTime && /^\d{4}-\d{2}-\d{2}$/.test(input.preferredDate)) {
    return formatIsoPreferredDateTime(input.preferredDate, input.preferredTime);
  }
  if (input.preferredTimes?.length) return input.preferredTimes.join(', ');
  if (input.preferredDate || input.preferredTime) {
    return [input.preferredDate, input.preferredTime].filter(Boolean).join(' ');
  }
  return 'Not provided';
}

export function bookingRequestEmailSubject(input: BookingRequestEmailInput): string {
  const name = patientDisplayName(input);
  const practitioner = input.practitioner?.trim() || 'Any practitioner';
  const when = preferredDateTimeLabel(input);
  const whenPart = when === 'Not provided' ? '' : ` (${when})`;
  return `New Online Booking Request: ${name} — ${practitioner}${whenPart}`;
}

function patientTypeLabel(value?: 'new' | 'returning' | null): string {
  if (value === 'new') return 'New patient';
  if (value === 'returning') return 'Returning patient';
  return 'Not provided';
}

function disciplineLabel(value?: string | null): string {
  if (!value?.trim()) return 'Not provided';
  return DISCIPLINE_LABELS[value] || value;
}

export function bookingRequestEmailRows(input: BookingRequestEmailInput): [string, string][] {
  return [
    ['Confirmation reference', input.reference],
    ['Patient name', patientDisplayName(input)],
    ['Phone', display(input.phone)],
    ['Email', display(input.email)],
    ['New vs returning', patientTypeLabel(input.patientType)],
    ['Coverage / visit type', display(input.coverage)],
    ['Practitioner', display(input.practitioner)],
    ['Service', display(input.service)],
    ['Discipline', disciplineLabel(input.discipline)],
    ['Preferred date & time', preferredDateTimeLabel(input)],
    ['Notes', display(input.notes)],
    ['Source', display(input.source || input.bookingMode || 'website')],
  ];
}

export function bookingRequestEmailHtml(input: BookingRequestEmailInput): string {
  const rows = bookingRequestEmailRows(input);
  return `<!doctype html>
<html><body style="margin:0;padding:24px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;color:#0f2a44">
  <div style="max-width:680px;margin:0 auto;overflow:hidden;border:1px solid #dbe4ea;border-radius:14px;background:#fff">
    <div style="padding:22px 28px;background:#0f2a44;color:#fff">
      <div style="font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#a9dadd">AIM online booking</div>
      <h1 style="margin:8px 0 0;font-size:22px">New online booking request</h1>
    </div>
    <div style="padding:24px 28px">
      <p style="margin:0 0 18px;color:#475569">This request is already saved in AIM OS. Please confirm the appointment with the patient. Reference <strong>${escapeHtml(input.reference)}</strong>.</p>
      <table style="width:100%;border-collapse:collapse;font-size:14px">
        ${rows.map(([name, value]) => `<tr><td style="width:180px;padding:8px 10px;border-bottom:1px solid #edf2f7;color:#64748b;vertical-align:top">${escapeHtml(name)}</td><td style="padding:8px 10px;border-bottom:1px solid #edf2f7;color:#0f2a44;vertical-align:top"><strong>${escapeHtml(value)}</strong></td></tr>`).join('')}
      </table>
    </div>
  </div>
</body></html>`;
}

export async function sendBookingRequestEmail(
  input: BookingRequestEmailInput,
  sendEmail?: SendClinicEmail,
): Promise<BookingRequestEmailResult> {
  const recipients = bookingNotificationRecipients();
  const recipient = recipients.join(', ') || DEFAULT_BOOKING_NOTIFICATION_EMAIL;

  if (recipients.length === 0) {
    const error = 'BOOKING_NOTIFICATION_EMAIL is empty';
    console.error('Booking request email not sent:', error);
    return { sent: false, recipient, error };
  }

  try {
    const send = sendEmail ?? (await import('../clinic-email')).sendClinicEmail;
    await send({
      to: recipients,
      replyTo: input.email,
      subject: bookingRequestEmailSubject(input),
      html: bookingRequestEmailHtml(input),
    });
    console.info('Booking request email sent', { reference: input.reference, recipient });
    return { sent: true, recipient };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown booking email error';
    console.error(
      'Booking request email failed for %s (lead is saved in crm_leads; patient confirmation still succeeds):',
      input.reference,
      error,
    );
    return { sent: false, recipient, error: message };
  }
}
