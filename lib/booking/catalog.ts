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
  /** Multi-duration offerings share a group so the card can show one row. */
  groupId?: string;
  groupName?: string;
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
  acceptingNewClients?: boolean;
  /** Reversible hide. `false` keeps the record but removes the person from booking. */
  active?: boolean;
};

export type BookingCatalog = {
  services: BookingService[];
  practitioners: BookingPractitioner[];
  source: 'catalog' | 'supabase';
};

export type ServiceDisplayGroup = {
  key: string;
  name: string;
  services: BookingService[];
};

const PT = ['physiotherapy'];
const MASSAGE = ['massage-therapy'];
const OSTEO = ['manual-osteopathy'];

export const BOOKING_SERVICES: BookingService[] = [
  { id: 'initial-pt-assessment', name: 'Initial Physical Therapy Assessment', durationMin: 60, discipline: 'physiotherapy', siteSlugs: [...PT, 'post-surgical-rehabilitation', 'performance-rehabilitation'] },
  { id: 'pt-follow-up', name: 'Physical Therapy Follow-Up', durationMin: 30, discipline: 'physiotherapy', siteSlugs: PT },
  { id: 'ims-pt', name: 'Intramuscular Stimulation (IMS) / Dry Needling', durationMin: 45, discipline: 'physiotherapy', siteSlugs: PT },
  { id: 'concussion-rehab', name: 'Concussion Rehabilitation', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['concussion-rehabilitation'] },
  { id: 'concussion-care', name: 'Concussion Care', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['concussion-rehabilitation'] },
  { id: 'sports-wcb-mva-rehab', name: 'Sports / Workers\' Compensation Board (WCB) / Motor Vehicle Accident (MVA) Rehab', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['sports-injury-rehabilitation', 'wcb-rehabilitation', 'mva-rehabilitation', 'performance-rehabilitation', 'work-conditioning'] },
  { id: 'wcb-mva-rehab', name: 'Workers\' Compensation Board (WCB) & Motor Vehicle Accident (MVA) Rehab', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['wcb-rehabilitation', 'mva-rehabilitation', 'work-conditioning'] },
  { id: 'persistent-pain-cft', name: 'Persistent Pain Physiotherapy — Cognitive Functional Therapy (CFT)', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['chronic-pain-rehabilitation'] },
  { id: 'chronic-pain-rehab', name: 'Chronic Pain Rehabilitation', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['chronic-pain-rehabilitation'] },
  { id: 'vestibular-dizziness', name: 'Dizziness & Vestibular Rehab', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['vestibular-rehabilitation'] },
  { id: 'vestibular-rehab', name: 'Vestibular Rehabilitation', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['vestibular-rehabilitation'] },
  { id: 'manual-manipulative', name: 'Manual & Manipulative Therapy', durationMin: 45, discipline: 'physiotherapy', siteSlugs: PT },
  { id: 'cancer-rehab', name: 'Cancer Rehabilitation', durationMin: 60, discipline: 'physiotherapy', siteSlugs: PT },
  { id: 'pelvic-health', name: 'Pelvic Health Physiotherapy', durationMin: 60, discipline: 'physiotherapy', siteSlugs: ['pelvic-floor-physiotherapy'] },
  { id: 'shockwave', name: 'Shockwave Therapy', durationMin: 30, discipline: 'physiotherapy', siteSlugs: PT },
  { id: 'osteo-initial', name: 'Manual Osteopathic Therapy — Initial', durationMin: 60, discipline: 'osteopathy', siteSlugs: OSTEO },
  { id: 'osteo-30', name: 'Manual Osteopathic Therapy Follow-Up', durationMin: 30, discipline: 'osteopathy', siteSlugs: OSTEO, groupId: 'osteo-follow-up', groupName: 'Manual Osteopathic Therapy Follow-Up' },
  { id: 'osteo-45', name: 'Manual Osteopathic Therapy Follow-Up', durationMin: 45, discipline: 'osteopathy', siteSlugs: OSTEO, groupId: 'osteo-follow-up', groupName: 'Manual Osteopathic Therapy Follow-Up' },
  { id: 'osteo-60', name: 'Manual Osteopathic Therapy Follow-Up', durationMin: 60, discipline: 'osteopathy', siteSlugs: OSTEO, groupId: 'osteo-follow-up', groupName: 'Manual Osteopathic Therapy Follow-Up' },
  { id: 'orthotics-assessment', name: 'Custom Orthotics Assessment & Dispensing', durationMin: 45, discipline: 'osteopathy', siteSlugs: ['orthotics', 'manual-osteopathy'] },
  { id: 'footmaxx-scan', name: 'Footmaxx Gait & Foot Scanning', durationMin: 30, discipline: 'osteopathy', siteSlugs: ['orthotics', 'manual-osteopathy'] },
  { id: 'acupressure', name: 'Acupressure', durationMin: 45, discipline: 'osteopathy', siteSlugs: OSTEO },
  { id: 'reflexology-30', name: 'Reflexology', durationMin: 30, discipline: 'osteopathy', siteSlugs: OSTEO, groupId: 'reflexology', groupName: 'Reflexology' },
  { id: 'reflexology-60', name: 'Reflexology', durationMin: 60, discipline: 'osteopathy', siteSlugs: OSTEO, groupId: 'reflexology', groupName: 'Reflexology' },
  { id: 'massage-30', name: 'Therapeutic Massage', durationMin: 30, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'therapeutic-massage', groupName: 'Therapeutic Massage' },
  { id: 'massage-45', name: 'Therapeutic Massage', durationMin: 45, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'therapeutic-massage', groupName: 'Therapeutic Massage' },
  { id: 'massage-60', name: 'Therapeutic Massage', durationMin: 60, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'therapeutic-massage', groupName: 'Therapeutic Massage' },
  { id: 'massage-75', name: 'Therapeutic Massage', durationMin: 75, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'therapeutic-massage', groupName: 'Therapeutic Massage' },
  { id: 'massage-90', name: 'Therapeutic Massage', durationMin: 90, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'therapeutic-massage', groupName: 'Therapeutic Massage' },
  { id: 'deep-tissue-30', name: 'Deep Tissue Massage', durationMin: 30, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'deep-tissue', groupName: 'Deep Tissue Massage' },
  { id: 'deep-tissue-45', name: 'Deep Tissue Massage', durationMin: 45, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'deep-tissue', groupName: 'Deep Tissue Massage' },
  { id: 'deep-tissue-60', name: 'Deep Tissue Massage', durationMin: 60, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'deep-tissue', groupName: 'Deep Tissue Massage' },
  { id: 'deep-tissue-75', name: 'Deep Tissue Massage', durationMin: 75, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'deep-tissue', groupName: 'Deep Tissue Massage' },
  { id: 'deep-tissue-90', name: 'Deep Tissue Massage', durationMin: 90, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'deep-tissue', groupName: 'Deep Tissue Massage' },
  { id: 'hot-stone-60', name: 'Hot Stone Massage', durationMin: 60, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'hot-stone', groupName: 'Hot Stone Massage' },
  { id: 'hot-stone-75', name: 'Hot Stone Massage', durationMin: 75, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'hot-stone', groupName: 'Hot Stone Massage' },
  { id: 'hot-stone-90', name: 'Hot Stone Massage', durationMin: 90, discipline: 'massage', siteSlugs: MASSAGE, groupId: 'hot-stone', groupName: 'Hot Stone Massage' },
  { id: 'cupping-45', name: 'Cupping Therapy', durationMin: 45, discipline: 'massage', siteSlugs: MASSAGE },
  { id: 'prenatal-massage-60', name: 'Pre / Post-Natal Massage', durationMin: 60, discipline: 'massage', siteSlugs: MASSAGE },
];

export const BOOKING_PRACTITIONERS: BookingPractitioner[] = [
  {
    id: 'gunjan-soni',
    name: 'Gunjan Soni',
    shortName: 'Gunjan',
    title: 'PT, Physiotherapist',
    specialty: 'Sports, spine, concussion, and injury rehab with manual therapy and exercise.',
    discipline: 'physiotherapy',
    initials: 'GS',
    photo: '/team/gunjan-soni.jpg',
    photoReady: true,
    photoAlt: 'Gunjan Soni, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'concussion-rehab', 'sports-wcb-mva-rehab'],
    acceptingNewClients: true,
  },
  {
    id: 'anand-jim-john-sylem',
    name: 'Anand "Jim" John Sylem',
    shortName: 'Jim',
    title: 'PT, Physiotherapist',
    specialty: 'Persistent pain, concussion, vestibular, and complex rehabilitation.',
    discipline: 'physiotherapy',
    initials: 'AJ',
    photo: '/team/anand-jim-john-sylem.jpg',
    photoReady: true,
    photoAlt: 'Anand Jim John Sylem, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['persistent-pain-cft', 'chronic-pain-rehab', 'concussion-care', 'vestibular-dizziness', 'manual-manipulative', 'initial-pt-assessment', 'cancer-rehab'],
    acceptingNewClients: true,
  },
  {
    id: 'samoya-copeland',
    name: 'Samoya Copeland',
    shortName: 'Samoya',
    title: 'PT, Physiotherapist',
    specialty: 'Physiotherapy, pelvic health, concussion, vestibular, and shockwave care.',
    discipline: 'physiotherapy',
    initials: 'SC',
    photo: '/team/samoya-copeland.jpg',
    photoReady: false,
    photoAlt: 'Samoya Copeland, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'pelvic-health', 'concussion-rehab', 'vestibular-rehab', 'shockwave', 'wcb-mva-rehab'],
    acceptingNewClients: true,
  },
  {
    id: 'kimoya-goslin',
    name: 'Kimoya Goslin',
    shortName: 'Kimoya',
    title: 'PT, Physiotherapist',
    specialty: 'Physiotherapy, pelvic health, concussion, vestibular, and shockwave care.',
    discipline: 'physiotherapy',
    initials: 'KG',
    photo: '/team/kimoya-goslin.jpg',
    photoReady: false,
    photoAlt: 'Kimoya Goslin, physiotherapist at Alberta Injury Management in Edmonton',
    serviceIds: ['initial-pt-assessment', 'pt-follow-up', 'ims-pt', 'pelvic-health', 'concussion-rehab', 'vestibular-rehab', 'shockwave', 'wcb-mva-rehab'],
    acceptingNewClients: false,
    active: false,
  },
  {
    id: 'carla-clacken',
    name: 'Carla Clacken',
    shortName: 'Carla',
    title: 'Registered Massage Therapist',
    specialty: 'Therapeutic, deep tissue, hot stone, cupping, and pre/post-natal massage.',
    discipline: 'massage',
    initials: 'CC',
    photo: '/team/carla-clacken.jpg',
    photoReady: false,
    photoAlt: 'Carla Clacken, registered massage therapist at Alberta Injury Management in Edmonton',
    serviceIds: [
      'massage-30', 'massage-45', 'massage-60', 'massage-75', 'massage-90',
      'deep-tissue-30', 'deep-tissue-45', 'deep-tissue-60', 'deep-tissue-75', 'deep-tissue-90',
      'hot-stone-60', 'hot-stone-75', 'hot-stone-90',
      'cupping-45', 'prenatal-massage-60',
    ],
    acceptingNewClients: true,
  },
  {
    id: 'annice-pappu',
    name: 'Annice Pappu',
    shortName: 'Annice',
    title: 'Manual Osteopathic Therapist',
    specialty: 'Manual osteopathic therapy, orthotics, acupressure, and reflexology.',
    discipline: 'osteopathy',
    initials: 'AP',
    photo: '/team/annice-pappu.jpg',
    photoReady: true,
    photoAlt: 'Annice Pappu, manual osteopathic therapist at Alberta Injury Management in Edmonton',
    serviceIds: ['osteo-initial', 'osteo-30', 'osteo-45', 'osteo-60', 'orthotics-assessment', 'footmaxx-scan', 'acupressure', 'reflexology-30', 'reflexology-60'],
    acceptingNewClients: true,
  },
];

export function isPractitionerBookable(person: BookingPractitioner): boolean {
  return person.active !== false && person.acceptingNewClients !== false;
}

export const BOOKABLE_PRACTITIONERS: BookingPractitioner[] = BOOKING_PRACTITIONERS.filter(isPractitionerBookable);

export const FALLBACK_BOOKING_CATALOG: BookingCatalog = {
  services: BOOKING_SERVICES,
  practitioners: BOOKABLE_PRACTITIONERS,
  source: 'catalog',
};

export function serviceMap(services: BookingService[] = BOOKING_SERVICES): Map<string, BookingService> {
  return new Map(services.map((service) => [service.id, service]));
}

export function getBookingService(id: string, services: BookingService[] = BOOKING_SERVICES): BookingService | undefined {
  return services.find((service) => service.id === id);
}

export function getBookingPractitioner(
  id: string,
  practitioners: BookingPractitioner[] = BOOKABLE_PRACTITIONERS,
): BookingPractitioner | undefined {
  return practitioners.find((person) => person.id === id);
}

export function servicesForPractitioner(
  practitioner: BookingPractitioner,
  services: BookingService[] = BOOKING_SERVICES,
): BookingService[] {
  const byId = serviceMap(services);
  return practitioner.serviceIds
    .map((id) => byId.get(id))
    .filter((service): service is BookingService => Boolean(service));
}

export function practitionersForService(
  serviceId: string,
  practitioners: BookingPractitioner[] = BOOKABLE_PRACTITIONERS,
): BookingPractitioner[] {
  return practitioners.filter((person) => isPractitionerBookable(person) && person.serviceIds.includes(serviceId));
}

export function groupServicesForDisplay(services: BookingService[]): ServiceDisplayGroup[] {
  const groups: ServiceDisplayGroup[] = [];
  const index = new Map<string, ServiceDisplayGroup>();
  for (const service of services) {
    const key = service.groupId || service.id;
    const existing = index.get(key);
    if (existing) {
      existing.services.push(service);
      continue;
    }
    const group = { key, name: service.groupName || service.name, services: [service] };
    index.set(key, group);
    groups.push(group);
  }
  return groups;
}

export function disciplineFromServiceSlug(
  slug: string | null,
  services: BookingService[] = BOOKING_SERVICES,
): DisciplineFilter | null {
  if (!slug) return null;
  const match = services.find((service) => service.siteSlugs.includes(slug));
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
  { id: 'wcb', label: 'Workers\' Compensation Board (WCB)' },
  { id: 'mva', label: 'Motor Vehicle Accident (MVA)' },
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
