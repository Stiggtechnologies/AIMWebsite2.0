import {
  ANAND_SYLEM_CREDENTIALS,
  HERCULES_GRANT_CREDENTIALS,
  SAMOYA_COPELAND_CREDENTIALS,
} from './copy.ts';

export type EducationFormat = 'in_clinic' | 'live_zoom';

export type FreeSession = {
  id: string;
  title: string;
  presenter: string;
  monthLabel: string;
  isoDate: string;
  startLocal: string;
  endLocal: string;
  timezone: 'America/Edmonton';
  formatLabel: 'Hybrid';
  summary: string;
};

export type PaidWorkshop = {
  id: string;
  title: string;
  priceCad: number;
  priceLabel: string;
  summary: string;
  isoDate: string;
  startLocal: string;
  endLocal: string;
};

export const FREE_SESSIONS: FreeSession[] = [
  {
    id: 'back-pain-without-guesswork',
    title: 'Back Pain Without the Guesswork: What Actually Works',
    presenter: HERCULES_GRANT_CREDENTIALS,
    monthLabel: 'January 2027',
    isoDate: '2027-01-21',
    startLocal: '18:00',
    endLocal: '19:00',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    summary:
      'A plain-language session on common back pain patterns, what usually helps day to day, and when a 1-on-1 assessment is the right next step.',
  },
  {
    id: 'desk-trades-return-to-work',
    title: 'Desk, Trades & Return-to-Work Ergonomics',
    presenter: HERCULES_GRANT_CREDENTIALS,
    monthLabel: 'February 2027',
    isoDate: '2027-02-18',
    startLocal: '18:00',
    endLocal: '19:00',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    summary:
      'Practical setup ideas for desk work, trades, and a gradual return to job tasks after injury or a motor vehicle collision.',
  },
  {
    id: 'living-beyond-persistent-pain',
    title: 'Living Beyond Persistent Pain',
    presenter: ANAND_SYLEM_CREDENTIALS,
    monthLabel: 'March 2027',
    isoDate: '2027-03-11',
    startLocal: '18:00',
    endLocal: '19:00',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    summary:
      'Education on persistent pain and concussion recovery: pacing, graded activity, and how physiotherapy assessment fits when symptoms linger.',
  },
  {
    id: 'pelvic-health-core-recovery',
    title: 'Pelvic Health & Core Recovery Essentials',
    presenter: SAMOYA_COPELAND_CREDENTIALS,
    monthLabel: 'March 2027',
    isoDate: '2027-03-25',
    startLocal: '18:00',
    endLocal: '19:00',
    timezone: 'America/Edmonton',
    formatLabel: 'Hybrid',
    summary:
      'General education on pelvic health, core recovery, and what a private 1-on-1 pelvic health assessment involves.',
  },
];

export const PAID_WORKSHOPS: PaidWorkshop[] = [
  {
    id: 'back-core-resilience-workshop',
    title: 'Back & Core Resilience Hands-On Workshop',
    priceCad: 59,
    priceLabel: '$59',
    summary:
      'A small-group educational workshop covering movement options, pacing, and home practice for back and core resilience.',
    isoDate: '2027-04-10',
    startLocal: '10:00',
    endLocal: '12:00',
  },
  {
    id: 'mobility-oa-cohort',
    title: '4-Week Mobility & Osteoarthritis Cohort',
    priceCad: 179,
    priceLabel: '$179',
    summary:
      'A four-week educational cohort on joint mobility, daily activity, and osteoarthritis self-management. Not a clinical treatment program.',
    isoDate: '2027-04-17',
    startLocal: '10:00',
    endLocal: '11:00',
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

export function getFreeSession(id: string): FreeSession | undefined {
  return FREE_SESSIONS.find((session) => session.id === id);
}

export function getPaidWorkshop(id: string): PaidWorkshop | undefined {
  return PAID_WORKSHOPS.find((workshop) => workshop.id === id);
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
