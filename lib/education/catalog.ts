import {
  ANAND_SYLEM_CREDENTIALS,
  HERCULES_GRANT_CREDENTIALS,
  SAMOYA_COPELAND_CREDENTIALS,
} from './copy.ts';

export type EducationFormat = 'in_clinic' | 'live_zoom';
export type SessionDelivery = 'hybrid' | 'in_clinic' | 'online';

export type FreeSession = {
  id: string;
  title: string;
  presenter: string;
  monthLabel: string;
  isoDate: string;
  startLocal: string;
  endLocal: string;
  timezone: 'America/Edmonton';
  formatLabel: 'Hybrid' | 'Online' | 'In clinic';
  delivery: SessionDelivery;
  summary: string;
  programSlug: string;
  aimosSessionId?: string;
};

/** Seeded AIMOS Q1 2027 B2C community talks. Used when live education_sessions cannot be read. */
export const FREE_SESSIONS: FreeSession[] = [
  {
    id: 'b2c-free-back-talk-2027-01-14',
    title: 'Free Community Talk: Understanding Back Pain',
    presenter: HERCULES_GRANT_CREDENTIALS,
    monthLabel: 'January 2027',
    isoDate: '2027-01-14',
    startLocal: '18:30',
    endLocal: '19:30',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    delivery: 'hybrid',
    summary:
      'A plain-language session on common back pain patterns, what usually helps day to day, and when a 1-on-1 assessment is the right next step.',
    programSlug: 'b2c-free-back-talk',
    aimosSessionId: 'b1000000-0000-4000-8000-000000000001',
  },
  {
    id: 'b2c-free-neck-talk-2027-01-28',
    title: 'Free Community Talk: Desk Neck and Headache',
    presenter: SAMOYA_COPELAND_CREDENTIALS,
    monthLabel: 'January 2027',
    isoDate: '2027-01-28',
    startLocal: '18:30',
    endLocal: '19:30',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    delivery: 'hybrid',
    summary:
      'General education on workstation setup, pacing, and when neck pain or headache is a reason to seek a 1-on-1 assessment.',
    programSlug: 'b2c-free-neck-talk',
    aimosSessionId: 'b1000000-0000-4000-8000-000000000002',
  },
  {
    id: 'b2c-free-back-talk-2027-03-18',
    title: 'Free Community Talk: Understanding Back Pain',
    presenter: ANAND_SYLEM_CREDENTIALS,
    monthLabel: 'March 2027',
    isoDate: '2027-03-18',
    startLocal: '18:30',
    endLocal: '19:30',
    timezone: 'America/Edmonton',
    formatLabel: 'Online',
    delivery: 'online',
    summary:
      'A live online session on common back pain patterns, pacing, and how physiotherapy assessment fits when symptoms linger.',
    programSlug: 'b2c-free-back-talk',
    aimosSessionId: 'b1000000-0000-4000-8000-000000000006',
  },
];

export const CORPORATE_PROGRAMS = [
  {
    id: 'msi-wcb-brief',
    title: 'Edmonton Employer MSI & WCB Cost-Reduction Brief',
    priceLabel: 'Free',
    summary:
      'A short briefing for Edmonton employers on musculoskeletal injury patterns, WCB cost drivers, and practical prevention steps.',
  },
  {
    id: 'lunch-and-learn',
    title: '30-Minute Executive / HR / HSE Lunch-and-Learn',
    priceLabel: 'Free',
    summary:
      'A virtual or on-site briefing for leaders, HR, and health and safety teams. Educational only; not a workplace clinical assessment.',
  },
  {
    id: 'onsite-half-day',
    title: 'On-Site Workforce Workshop — half-day',
    priceLabel: '$1,250',
    summary:
      'Half-day on-site education for office, industrial/trades, or healthcare teams, scoped to the workplace.',
  },
  {
    id: 'onsite-full-day',
    title: 'On-Site Workforce Workshop — full-day',
    priceLabel: '$2,500',
    summary:
      'Full-day on-site workforce education covering movement, job demands, and injury-prevention habits.',
  },
  {
    id: 'mobility-retainer',
    title: 'Annual Workplace Mobility Retainer',
    priceLabel: '$1,500–$3,500/mo',
    summary:
      'Ongoing monthly education and mobility support for employers who want a standing workforce program.',
  },
] as const;

export type CorporateProgramId = (typeof CORPORATE_PROGRAMS)[number]['id'];

export const INDUSTRY_OPTIONS = [
  { id: 'office', label: 'Office' },
  { id: 'industrial_trades', label: 'Industrial / Trades' },
  { id: 'healthcare', label: 'Healthcare' },
  { id: 'other', label: 'Other' },
] as const;

export const HEADCOUNT_BANDS = [
  { id: '1-24', label: '1–24 employees' },
  { id: '25-99', label: '25–99 employees' },
  { id: '100-249', label: '100–249 employees' },
  { id: '250-plus', label: '250+ employees' },
] as const;

export function getFreeSession(id: string, sessions: FreeSession[] = FREE_SESSIONS): FreeSession | undefined {
  return sessions.find((session) => session.id === id);
}

export function sessionFormats(session: Pick<FreeSession, 'delivery'>): EducationFormat[] {
  if (session.delivery === 'online') return ['live_zoom'];
  if (session.delivery === 'in_clinic') return ['in_clinic'];
  return ['in_clinic', 'live_zoom'];
}

export function formatSessionWhen(session: Pick<FreeSession, 'isoDate' | 'startLocal' | 'endLocal'>): string {
  const [year, month, day] = session.isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  const dateLabel = new Intl.DateTimeFormat('en-CA', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utc);
  return `${dateLabel} · ${to12Hour(session.startLocal)}–${to12Hour(session.endLocal)} MT`;
}

function to12Hour(hhmm: string): string {
  const [hourRaw, minute] = hhmm.split(':').map(Number);
  const suffix = hourRaw >= 12 ? 'PM' : 'AM';
  const hour12 = hourRaw % 12 === 0 ? 12 : hourRaw % 12;
  return `${hour12}:${minute.toString().padStart(2, '0')} ${suffix}`;
}
