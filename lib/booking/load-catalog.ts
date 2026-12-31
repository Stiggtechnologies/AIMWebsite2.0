import { createClient } from '@supabase/supabase-js';
import {
  BOOKING_SERVICES,
  FALLBACK_BOOKING_CATALOG,
  isPractitionerBookable,
  type BookingCatalog,
  type BookingPractitioner,
  type BookingService,
} from './catalog.ts';

const CACHE_TTL_MS = 60_000;

type CompetencyRow = Record<string, unknown>;

type CatalogCache = {
  expiresAt: number;
  catalog: BookingCatalog;
};

let cache: CatalogCache | null = null;

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function boolish(value: unknown): boolean | null {
  if (typeof value === 'boolean') return value;
  if (typeof value === 'string') {
    const normalized = value.trim().toLowerCase();
    if (['true', 't', 'yes', '1'].includes(normalized)) return true;
    if (['false', 'f', 'no', '0'].includes(normalized)) return false;
  }
  return null;
}

function numberish(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string' && value.trim()) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function practitionerKey(row: CompetencyRow): string {
  return (
    text(row.practitioner_slug)
    || text(row.provider_slug)
    || text(row.staff_slug)
    || text(row.practitioner_id)
    || text(row.provider_id)
    || slugify(text(row.practitioner_name) || text(row.provider_name) || text(row.staff_name))
  );
}

function findPractitioner(key: string, practitioners: BookingPractitioner[]): BookingPractitioner | undefined {
  if (!key) return undefined;
  const slug = slugify(key);
  return practitioners.find((person) => (
    person.id === key
    || person.id === slug
    || slugify(person.name) === slug
    || slugify(person.shortName) === slug
  ));
}

function findService(row: CompetencyRow, services: BookingService[]): BookingService | undefined {
  const id = text(row.service_id) || text(row.service_slug) || text(row.competency_slug);
  if (id) {
    const byId = services.find((service) => service.id === id || service.groupId === id);
    if (byId && !text(row.service_id) && !numberish(row.duration_min) && !numberish(row.duration_minutes)) {
      return byId;
    }
    const duration = numberish(row.duration_min) ?? numberish(row.duration_minutes) ?? numberish(row.duration);
    if (byId && duration == null) return byId;
    if (duration != null) {
      const grouped = services.find((service) => (
        (service.id === id || service.groupId === id || service.name === byId?.name)
        && service.durationMin === duration
      ));
      if (grouped) return grouped;
    }
  }

  const name = text(row.service_name) || text(row.competency_name) || text(row.service);
  const duration = numberish(row.duration_min) ?? numberish(row.duration_minutes) ?? numberish(row.duration);
  if (!name) return undefined;
  const slug = slugify(name);
  const aliases: Record<string, string> = {
    'wcb-mva-rehab': 'wcb-mva-rehab',
    'wcb-mva-rehab-60': 'wcb-mva-rehab',
    'sports-wcb-mva-rehab': 'sports-wcb-mva-rehab',
    'persistent-pain-physiotherapy-cft': 'persistent-pain-cft',
    'persistent-pain-cft': 'persistent-pain-cft',
  };
  const aliasId = aliases[slug];
  return services.find((service) => {
    const nameMatch = service.name.toLowerCase() === name.toLowerCase()
      || service.groupName?.toLowerCase() === name.toLowerCase()
      || service.id === slug
      || service.groupId === slug
      || service.id === aliasId
      || (slug === 'wcb-mva-rehab' && service.id === 'wcb-mva-rehab')
      || (slug === 'sports-wcb-mva-rehab' && service.id === 'sports-wcb-mva-rehab')
      || (name.toLowerCase() === 'wcb & mva rehab' && service.id === 'wcb-mva-rehab')
      || (name.toLowerCase() === 'sports / wcb / mva rehab' && service.id === 'sports-wcb-mva-rehab')
      || (name.toLowerCase() === 'persistent pain physiotherapy (cft)' && service.id === 'persistent-pain-cft')
      || (name.toLowerCase() === 'ims / dry needling' && service.id === 'ims-pt');
    return nameMatch && (duration == null || service.durationMin === duration);
  });
}

function rowIsActive(row: CompetencyRow): boolean {
  const active = boolish(row.is_active) ?? boolish(row.active) ?? boolish(row.enabled);
  return active !== false;
}

export function mergeCompetencyRows(
  rows: CompetencyRow[],
  base: BookingCatalog = FALLBACK_BOOKING_CATALOG,
): BookingCatalog {
  if (!rows.length) return { ...base, source: 'catalog' };

  const servicesByPractitioner = new Map<string, string[]>();
  const acceptingByPractitioner = new Map<string, boolean>();

  for (const row of rows) {
    const practitioner = findPractitioner(practitionerKey(row), base.practitioners);
    if (!practitioner) continue;

    const accepting = boolish(row.accepting_new_clients);
    if (accepting === false) acceptingByPractitioner.set(practitioner.id, false);
    else if (accepting === true && !acceptingByPractitioner.has(practitioner.id)) {
      acceptingByPractitioner.set(practitioner.id, true);
    }

    if (!rowIsActive(row)) continue;
    const service = findService(row, base.services);
    if (!service) continue;
    const current = servicesByPractitioner.get(practitioner.id) || [];
    if (!current.includes(service.id)) current.push(service.id);
    servicesByPractitioner.set(practitioner.id, current);
  }

  const practitioners = base.practitioners
    .map((person) => {
      const liveServices = servicesByPractitioner.get(person.id);
      return {
        ...person,
        serviceIds: liveServices?.length ? liveServices : person.serviceIds,
        acceptingNewClients: acceptingByPractitioner.get(person.id) ?? person.acceptingNewClients ?? true,
      };
    })
    .filter((person) => isPractitionerBookable(person));

  return {
    services: base.services,
    practitioners,
    source: servicesByPractitioner.size > 0 || acceptingByPractitioner.size > 0 ? 'supabase' : 'catalog',
  };
}

function supabaseCredentials(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.SUPABASE_SERVICE_KEY?.trim() || '';
  if (!url || !key) return null;
  return { url, key };
}

export async function loadBookingCatalog(
  fetcher?: () => Promise<CompetencyRow[]>,
): Promise<BookingCatalog> {
  const now = Date.now();
  if (!fetcher && cache && cache.expiresAt > now) return cache.catalog;

  try {
    let rows: CompetencyRow[] = [];
    if (fetcher) {
      rows = await fetcher();
    } else {
      const credentials = supabaseCredentials();
      if (!credentials) return FALLBACK_BOOKING_CATALOG;
      const client = createClient(credentials.url, credentials.key, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data, error } = await client.from('provider_service_competencies').select('*');
      if (error) {
        console.error('provider_service_competencies lookup failed; using booking catalog fallback:', error.message);
        return FALLBACK_BOOKING_CATALOG;
      }
      rows = (data || []) as CompetencyRow[];
    }

    const catalog = mergeCompetencyRows(rows);
    if (!fetcher) cache = { expiresAt: now + CACHE_TTL_MS, catalog };
    return catalog;
  } catch (error) {
    console.error('Booking catalog loader failed; using catalog fallback:', error);
    return FALLBACK_BOOKING_CATALOG;
  }
}

export function clearBookingCatalogCache() {
  cache = null;
}
