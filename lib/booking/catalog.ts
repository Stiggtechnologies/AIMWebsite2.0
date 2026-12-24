export const PRACTICE_PERFECT_PORTAL_URL =
  'https://app.practiceperfectemr.com/onlinebooking/662/#/landing/albertainjurymanagement';

export const ANY_PRACTITIONER_ID = 'any';

export type DisciplineId = 'physiotherapy' | 'massage' | 'osteopathy';

export type DisciplineFilter = 'all' | DisciplineId;

export const DISCIPLINE_FILTERS: { id: DisciplineFilter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'physiotherapy', label: 'Physiotherapy' },
  { id: 'massage', label: 'Massage Therapy' },
  { id: 'osteopathy', label: 'Manual Osteopathy' },
];

export type BookingService = {
  id: string;
  name: string;
  durationMin: number;
  discipline: DisciplineId;
  /** Site `?service=` slugs that should surface this offering. */
  siteSlugs: string[];
};

export type BookingPractitioner = {
  id: string;
  name: string;
  shortName: string;
  title: string;
  specialty: string;
  discipline: DisciplineId;
  initials: string;
  /** Public path. Drop the file in `public/` and set `photoReady` to true. */
  photo: string;
  photoReady: boolean;
  photoAlt: string;
  serviceIds: string[];
};

export const BOOKING_SERVICES: BookingService[] = [
  {
    id: 'initial-pt-assessment',
    name: 'Initial Physical Therapy Assessment',
    durationMin: 60,
    discipline: 'physiotherapy',
    siteSlugs: ['physiotherapy', 'concussion-rehabilitation', 'vestibular-rehabilitation', 'post-surgical-rehabilitation', 'performance-rehabilitation'],
  },
  {
    id: 'pt-follow-up',
    name: 'Physical Therapy Follow-Up',
    durationMin: 30,
    discipline: 'physiotherapy',
    siteSlugs: ['physiotherapy'],
  },
  {
    id: 'ims-pt',
    name: 'IMS Physical Therapy',
    durationMin: 45,
    discipline: 'physiotherapy',
    siteSlugs: ['physiotherapy'],
  },
  {
    id: 'sports-wcb-mva-rehab',
    name: 'Sports / WCB / MVA Rehab',
    durationMin: 60,
    discipline: 'physiotherapy',
    siteSlugs: ['sports-injury-rehabilitation', 'wcb-rehabilitation', 'mva-rehabilitation', 'performance-rehabilitation', 'work-conditioning'],
  },
  {
    id: 'persistent-pain-cft',
    name: 'Persistent Pain Physiotherapy (CFT)',
    durationMin: 60,
    discipline: 'physiotherapy',
    siteSlugs: ['chronic-pain-rehabilitation'],
  },
  {
    id: 'chronic-pain-rehab',
    name: 'Chronic Pain Rehabilitation',
    durationMin: 60,
    discipline: 'physiotherapy',
    siteSlugs: ['chronic-pain-rehabilitation'],
  },
  {
    id: 'pelvic-health',
    name: 'Pelvic Health Physiotherapy',
    durationMin: 60,
    discipline: 'physiotherapy',
    siteSlugs: ['pelvic-floor-physiotherapy'],
  },
  {
    id: 'osteo-initial',
    name: 'Manual Osteopathic Therapy — Initial',
    durationMin: 60,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'osteo-30',
    name: 'Manual Osteopathic Therapy',
    durationMin: 30,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'osteo-45',
    name: 'Manual Osteopathic Therapy',
    durationMin: 45,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'osteo-60',
    name: 'Manual Osteopathic Therapy',
    durationMin: 60,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'acupressure',
    name: 'Acupressure',
    durationMin: 45,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'reflexology-30',
    name: 'Reflexology',
    durationMin: 30,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'reflexology-60',
    name: 'Reflexology',
    durationMin: 60,
    discipline: 'osteopathy',
    siteSlugs: ['manual-osteopathy'],
  },
  {
    id: 'massage-30',
    name: 'Therapeutic Massage',
    durationMin: 30,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'massage-45',
    name: 'Therapeutic Massage',
    durationMin: 45,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'massage-60',
    name: 'Therapeutic Massage',
    durationMin: 60,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'massage-75',
    name: 'Therapeutic Massage',
    durationMin: 75,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'massage-90',
    name: 'Therapeutic Massage',
    durationMin: 90,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'deep-tissue-60',
    name: 'Deep Tissue Massage',
    durationMin: 60,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
  {
    id: 'hot-stone-60',
    name: 'Hot Stone Massage',
    durationMin: 60,
    discipline: 'massage',
    siteSlugs: ['massage-therapy'],
  },
];

export const BOOKING_PRACTITIONERS: BookingPractitioner[] = [
  {
    id: 'gunjan-soni',
    name: 'Gunjan Soni',
    shortName: 'Gunjan',
    title: 'PT, Physiotherapist',
    specialty: 'Sports, spine, and injury rehab with manual therapy and exercise.',
    discipline: 'physiotherapy',
    initials: 'GS',
    photo: '/team/gunjan-soni.jpg',
    photoReady: true,
    photoAlt: 'Gunjan Soni, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'sports-wcb-mva-rehab'],
  },
  {
    id: 'anand-jim-john-sylem',
    name: 'Anand "Jim" John Sylem',
    shortName: 'Jim',
    title: 'PT, Physiotherapist',
    specialty: 'Persistent pain physiotherapy using Cognitive Functional Therapy.',
    discipline: 'physiotherapy',
    initials: 'AJ',
    photo: '/team/anand-jim-john-sylem.jpg',
    photoReady: true,
    photoAlt: 'Anand Jim John Sylem, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['persistent-pain-cft', 'chronic-pain-rehab', 'initial-pt-assessment'],
  },
  {
    id: 'samoya-copeland',
    name: 'Samoya Copeland',
    shortName: 'Samoya',
    title: 'PT, Physiotherapist',
    specialty: 'Physiotherapy, IMS, and pelvic health care.',
    discipline: 'physiotherapy',
    initials: 'SC',
    photo: '/team/samoya-copeland.jpg',
    photoReady: false,
    photoAlt: 'Samoya Copeland, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'pelvic-health'],
  },
  {
    id: 'kimoya-goslin',
    name: 'Kimoya Goslin',
    shortName: 'Kimoya',
    title: 'PT, Physiotherapist',
    specialty: 'Physiotherapy, IMS, and pelvic health care.',
    discipline: 'physiotherapy',
    initials: 'KG',
    photo: '/team/kimoya-goslin.jpg',
    photoReady: false,
    photoAlt: 'Kimoya Goslin, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'pelvic-health'],
  },
  {
    id: 'carla-clacken',
    name: 'Carla Clacken',
    shortName: 'Carla',
    title: 'Registered Massage Therapist',
    specialty: 'Therapeutic, deep tissue, and hot stone massage.',
    discipline: 'massage',
    initials: 'CC',
    photo: '/team/carla-clacken.jpg',
    photoReady: false,
    photoAlt: 'Carla Clacken, registered massage therapist at Alberta Injury Management in Edmonton',
    serviceIds: ['massage-30', 'massage-45', 'massage-60', 'massage-75', 'massage-90', 'deep-tissue-60', 'hot-stone-60'],
  },
  {
    id: 'annice-pappu',
    name: 'Annice Pappu',
    shortName: 'Annice',
    title: 'Manual Osteopathic Therapist',
    specialty: 'Manual osteopathic therapy, acupressure, and reflexology.',
    discipline: 'osteopathy',
    initials: 'AP',
    photo: '/team/annice-pappu.jpg',
    photoReady: true,
    photoAlt: 'Annice Pappu, manual osteopathic therapist at Alberta Injury Management in Edmonton',
    serviceIds: ['osteo-initial', 'osteo-30', 'osteo-45', 'osteo-60', 'acupressure', 'reflexology-30', 'reflexology-60'],
  },
];

const SERVICE_BY_ID = new Map(BOOKING_SERVICES.map((service) => [service.id, service]));
const PRACTITIONER_BY_ID = new Map(BOOKING_PRACTITIONERS.map((person) => [person.id, person]));

export function getBookingService(id: string): BookingService | undefined {
  return SERVICE_BY_ID.get(id);
}

export function getBookingPractitioner(id: string): BookingPractitioner | undefined {
  return PRACTITIONER_BY_ID.get(id);
}

export function servicesForPractitioner(practitioner: BookingPractitioner): BookingService[] {
  return practitioner.serviceIds
    .map((id) => SERVICE_BY_ID.get(id))
    .filter((service): service is BookingService => Boolean(service));
}

export function practitionersForService(serviceId: string): BookingPractitioner[] {
  return BOOKING_PRACTITIONERS.filter((person) => person.serviceIds.includes(serviceId));
}

export function disciplineFromServiceSlug(slug: string | null): DisciplineFilter | null {
  if (!slug) return null;
  const match = BOOKING_SERVICES.find((service) => service.siteSlugs.includes(slug));
  return match?.discipline ?? null;
}

export function coverageHintFromServiceSlug(slug: string | null): CoverageId | null {
  if (slug === 'wcb-rehabilitation' || slug === 'work-conditioning') return 'wcb';
  if (slug === 'mva-rehabilitation') return 'mva';
  if (slug === 'direct-billing') return 'direct-billing';
  return null;
}

export type CoverageId = 'direct-billing' | 'wcb' | 'mva' | 'unsure';

export const COVERAGE_OPTIONS: { id: CoverageId; label: string }[] = [
  { id: 'direct-billing', label: 'Private / Direct Billing' },
  { id: 'wcb', label: 'WCB' },
  { id: 'mva', label: 'MVA' },
  { id: 'unsure', label: 'Not sure' },
];

export function formatDuration(minutes: number): string {
  return `${minutes} min`;
}

export function splitFullName(fullName: string): { first_name: string; last_name: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first_name: 'Web', last_name: 'enquiry' };
  if (parts.length === 1) return { first_name: parts[0], last_name: parts[0] };
  return { first_name: parts.slice(0, -1).join(' '), last_name: parts[parts.length - 1] };
}

export function digitsOnly(value: string): string {
  return value.replace(/\D/g, '');
}

export const RESTRICTED_BOOKING_SLUGS = [
  'functional-capacity-evaluations',
  'work-hardening',
  'return-to-work',
] as const;

export const UNLISTED_BOOKING_SLUGS = ['chiropractic-care'] as const;
