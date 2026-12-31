import { createClient } from '@supabase/supabase-js';
import {
  FALLBACK_BOOKING_CATALOG,
  type BookingCatalog,
  type BookingPractitioner,
  type BookingService,
} from './catalog.ts';
import { getDefaultClinicId } from '../clinic.ts';

const CACHE_TTL_MS = 60_000;
type SourceRow = Record<string, unknown>;
export type CatalogEvidence = {
  clinicId: string;
  providers: SourceRow[];
  services: SourceRow[];
  competencies: SourceRow[];
};
export type BookingCandidate = {
  practitioner: BookingPractitioner;
  service: BookingService;
  serviceCode: string;
  providerName: string;
};
type CatalogCache = { expiresAt: number; catalog: BookingCatalog };
let cache: CatalogCache | null = null;

// Only unambiguous existing public service templates tied to the AIMOS
// manager-maintained catalogue codes (AIMOS/scripts/load-roster.cjs).
// Combined private/WCB/MVA offerings, supervised work and unreviewed aliases
// are intentionally absent; the clinic must confirm these separately.
const SERVICE_CODES: Readonly<Record<string, string>> = {
  'PT INIT 1': 'initial-pt-assessment',
  'PT TRT 1': 'pt-follow-up',
  'IMS': 'ims-pt',
  'SHOCKWAVE': 'shockwave',
  'MOT INIT': 'osteo-initial',
  'MASSAGE 30': 'massage-30',
  'MASSAGE 45': 'massage-45',
  'MASSAGE 60': 'massage-60',
  'MASSAGE 90': 'massage-90',
};
const ACTIVE_PROVIDER = new Set(['active', 'contractor', 'locum']);
const VERIFIED = new Set(['manager_verified', 'clinician_confirmed']);

function value(row: SourceRow, key: string): string {
  return typeof row[key] === 'string' ? (row[key] as string).trim() : '';
}

function normalizedName(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim().replace(/\s+/g, ' ');
}

function edmontonDate(now: Date): string {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Edmonton', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now).map((part) => [part.type, part.value]));
  return `${parts.year}-${parts.month}-${parts.day}`;
}

function emptyCatalog(): BookingCatalog {
  // No hardcoded named services on absent or unavailable evidence.
  return { source: 'catalog', practitioners: [], services: [] };
}

function currentCompetency(row: SourceRow, today: string, now: Date): boolean {
  const from = value(row, 'effective_from');
  const to = value(row, 'effective_to');
  const verifiedAt = value(row, 'verified_at');
  const validDate = (v: string) => /^\d{4}-\d{2}-\d{2}$/.test(v) && Number.isFinite(Date.parse(v));
  return row.accepting_new_clients === true && value(row, 'competency_level') === 'certified'
    && VERIFIED.has(value(row, 'verification_status'))
    && !!verifiedAt && Number.isFinite(Date.parse(verifiedAt)) && Date.parse(verifiedAt) <= now.getTime()
    && validDate(from) && from <= today && (!to || (validDate(to) && to >= today));
}

/**
 * Resolve actual schema identifiers, never guessed practitioner IDs or fuzzy names.
 * A conflicting, missing, inactive or ambiguous row yields no named offering.
 * This produces candidates for a further authoritative guardrail check, not
 * proof of real-time schedule availability or a confirmed appointment.
 */
export function selectBookingCandidates(
  evidence: CatalogEvidence,
  base: BookingCatalog = FALLBACK_BOOKING_CATALOG,
  now: Date = new Date(),
): BookingCandidate[] {
  const today = edmontonDate(now);
  if (!evidence.clinicId) return [];
  const providers = evidence.providers.filter(r => value(r, 'clinic_id') === evidence.clinicId);
  const services = evidence.services.filter(r => value(r, 'clinic_id') === evidence.clinicId);
  const competencies = evidence.competencies.filter(r => value(r, 'clinic_id') === evidence.clinicId);
  const results: BookingCandidate[] = [];

  for (const person of base.practitioners) {
    const name = normalizedName(person.name);
    if (!name || person.acceptingNewClients === false) continue;
    const matchingProviders = providers.filter(r => normalizedName(value(r, 'canonical_name')) === name);
    // Do not guess based on a short name, alias or duplicate records.
    if (matchingProviders.length !== 1) continue;
    const provider = matchingProviders[0];
    const providerId = value(provider, 'id');
    const providerName = value(provider, 'canonical_name');
    if (!providerId || !ACTIVE_PROVIDER.has(value(provider, 'employment_status'))) continue;
    for (const [serviceCode, templateId] of Object.entries(SERVICE_CODES)) {
      if (!person.serviceIds.includes(templateId)) continue;
      const template = base.services.find(s => s.id === templateId);
      if (!template || template.discipline !== person.discipline) continue;
      const matchingServices = services.filter(r => value(r, 'service_code') === serviceCode);
      if (matchingServices.length !== 1) continue;
      const row = matchingServices[0];
      const minutes = row.required_minutes;
      // Honor the verified duration, rather than the public catalogue's old default.
      if (row.active !== true || row.duration_verified !== true || typeof minutes !== 'number'
        || !Number.isSafeInteger(minutes) || minutes <= 0 || minutes > 240 || !value(row, 'service_name')) continue;
      const matches = competencies.filter(r => value(r, 'pp_provider_id') === providerId && value(r, 'service_code') === serviceCode);
      if (matches.length !== 1 || !currentCompetency(matches[0], today, now)) continue;
      results.push({
        practitioner: { ...person, specialty: 'Appointment requests are subject to clinic confirmation.', acceptingNewClients: true },
        service: { ...template, name: value(row, 'service_name'), durationMin: minutes },
        serviceCode,
        providerName,
      });
    }
  }
  return results;
}

function buildCatalog(confirmed: BookingCandidate[]): BookingCatalog {
  if (!confirmed.length) return emptyCatalog();
  const people = new Map<string, BookingPractitioner>();
  const services = new Map<string, BookingService>();
  for (const candidate of confirmed) {
    const person = people.get(candidate.practitioner.id) ?? { ...candidate.practitioner, serviceIds: [] };
    if (!person.serviceIds.includes(candidate.service.id)) person.serviceIds.push(candidate.service.id);
    people.set(person.id, person);
    services.set(candidate.service.id, candidate.service);
  }
  return { source: 'supabase', practitioners: Array.from(people.values()), services: Array.from(services.values()) };
}

function supabaseCredentials(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || process.env.SUPABASE_SERVICE_KEY?.trim() || '';
  return url && key ? { url, key } : null;
}

type Verdict = { allowed: boolean; required_minutes: number | null };

export async function loadBookingCatalog(
  fetcher?: () => Promise<CatalogEvidence>,
  check?: (candidate: BookingCandidate) => Promise<Verdict | null>,
  now: Date = new Date(),
): Promise<BookingCatalog> {
  if (!fetcher && cache && cache.expiresAt > now.getTime()) return cache.catalog;

  let catalog = emptyCatalog();
  try {
    let evidence: CatalogEvidence;
    let verify = check;
    if (fetcher) {
      evidence = await fetcher();
      if (!verify) return emptyCatalog();
    } else {
      const credentials = supabaseCredentials();
      if (!credentials) return emptyCatalog();
      const clinicId = getDefaultClinicId();
      const client = createClient(credentials.url, credentials.key, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      // Explicit clinic scope and selected professional service-readiness fields
      // only. No patient identifiers, clinical records, or broad table reads.
      const [p, s, c] = await Promise.all([
        client.from('pp_providers').select('id,clinic_id,canonical_name,employment_status').eq('clinic_id', clinicId),
        client.from('service_catalog').select('clinic_id,service_code,service_name,active,required_minutes,duration_verified').eq('clinic_id', clinicId).in('service_code', Object.keys(SERVICE_CODES)),
        client.from('provider_service_competencies').select('clinic_id,pp_provider_id,service_code,competency_level,verification_status,verified_at,effective_from,effective_to,accepting_new_clients').eq('clinic_id', clinicId).in('service_code', Object.keys(SERVICE_CODES)),
      ]);
      if (p.error || s.error || c.error) throw new Error('Booking readiness lookup unavailable');
      evidence = { clinicId, providers: p.data ?? [], services: s.data ?? [], competencies: c.data ?? [] };
      verify = async candidate => {
        const { data, error } = await client.rpc('check_booking_allowed', {
          p_clinic_id: clinicId,
          p_provider_name: candidate.providerName,
          p_service_code: candidate.serviceCode,
          p_slot_minutes: candidate.service.durationMin,
        });
        if (error) return null;
        const verdict = Array.isArray(data) ? data[0] : data;
        return verdict && typeof verdict.allowed === 'boolean' ? verdict as Verdict : null;
      };
    }
    const candidates = selectBookingCandidates(evidence, FALLBACK_BOOKING_CATALOG, now);
    const confirmed: BookingCandidate[] = [];
    // Bounded concurrent checks avoid an unbounded fan-out on a public page.
    for (let offset = 0; offset < candidates.length; offset += 3) {
      const batch = await Promise.all(candidates.slice(offset, offset + 3).map(async (candidate) => {
        const verdict = await verify!(candidate);
        return verdict?.allowed === true && verdict.required_minutes === candidate.service.durationMin ? candidate : null;
      }));
      confirmed.push(...batch.filter((candidate): candidate is BookingCandidate => candidate !== null));
    }
    catalog = buildCatalog(confirmed);
  } catch {
    // Failed or incomplete evidence must not reopen stale named appointments.
    console.warn('Booking readiness unavailable; using neutral clinic contact fallback.');
  }
  if (!fetcher) cache = { expiresAt: now.getTime() + CACHE_TTL_MS, catalog };
  return catalog;
}

export function clearBookingCatalogCache() {
  cache = null;
}
