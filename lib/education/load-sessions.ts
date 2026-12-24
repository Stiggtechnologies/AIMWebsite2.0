import { createClient } from '@supabase/supabase-js';
import {
  FREE_SESSIONS,
  type FreeSession,
  type SessionDelivery,
} from './catalog.ts';
import {
  ANAND_SYLEM_CREDENTIALS,
  HERCULES_GRANT_CREDENTIALS,
  SAMOYA_COPELAND_CREDENTIALS,
} from './copy.ts';

const CACHE_TTL_MS = 60_000;

type SessionCache = {
  expiresAt: number;
  sessions: FreeSession[];
};

type LiveSessionRow = {
  id?: unknown;
  title?: unknown;
  instructor_name?: unknown;
  session_date?: unknown;
  start_time?: unknown;
  end_time?: unknown;
  format?: unknown;
  status?: unknown;
  education_programs?:
    | { slug?: unknown; track?: unknown; rung?: unknown; active?: unknown }
    | Array<{ slug?: unknown; track?: unknown; rung?: unknown; active?: unknown }>
    | null;
};

let cache: SessionCache | null = null;

function text(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function hhmm(value: unknown, fallback: string): string {
  const raw = text(value);
  const match = raw.match(/^(\d{2}):(\d{2})/);
  return match ? `${match[1]}:${match[2]}` : fallback;
}

function monthLabel(isoDate: string): string {
  const [year, month] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat('en-CA', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

function deliveryFromFormat(format: string): SessionDelivery {
  if (format === 'online') return 'online';
  if (format === 'in_clinic') return 'in_clinic';
  return 'hybrid';
}

function formatLabel(delivery: SessionDelivery): FreeSession['formatLabel'] {
  if (delivery === 'online') return 'Online';
  if (delivery === 'in_clinic') return 'In clinic';
  return 'Hybrid';
}

function presenterName(value: string): string {
  if (value === HERCULES_GRANT_CREDENTIALS) return HERCULES_GRANT_CREDENTIALS;
  if (value === ANAND_SYLEM_CREDENTIALS) return ANAND_SYLEM_CREDENTIALS;
  if (value === SAMOYA_COPELAND_CREDENTIALS) return SAMOYA_COPELAND_CREDENTIALS;
  return value;
}

function programFromRow(row: LiveSessionRow) {
  const related = row.education_programs;
  if (Array.isArray(related)) return related[0] || null;
  return related || null;
}

function summaryFor(title: string, fallback?: string): string {
  if (fallback) return fallback;
  if (/neck|headache/i.test(title)) {
    return 'General education on workstation setup, pacing, and when neck pain or headache is a reason to seek a 1-on-1 assessment.';
  }
  return 'A plain-language session on common pain patterns, what usually helps day to day, and when a 1-on-1 assessment is the right next step.';
}

export function mapLiveEducationSessions(rows: LiveSessionRow[]): FreeSession[] {
  const mapped: FreeSession[] = [];
  for (const row of rows) {
    const program = programFromRow(row);
    const track = text(program?.track);
    const rung = typeof program?.rung === 'number' ? program.rung : Number(program?.rung);
    const active = program?.active !== false;
    const status = text(row.status);
    const isoDate = text(row.session_date);
    const title = text(row.title);
    const programSlug = text(program?.slug);
    if (!isoDate || !title || !programSlug) continue;
    if (track && track !== 'b2c') continue;
    if (Number.isFinite(rung) && rung !== 1) continue;
    if (!active) continue;
    if (status && status !== 'scheduled' && status !== 'live') continue;

    const fallback = FREE_SESSIONS.find(
      (session) => session.isoDate === isoDate && session.title === title,
    );
    const delivery = deliveryFromFormat(text(row.format) || fallback?.delivery || 'hybrid');
    mapped.push({
      id: `${programSlug}-${isoDate}`,
      title,
      presenter: presenterName(text(row.instructor_name) || fallback?.presenter || HERCULES_GRANT_CREDENTIALS),
      monthLabel: monthLabel(isoDate),
      isoDate,
      startLocal: hhmm(row.start_time, fallback?.startLocal || '18:30'),
      endLocal: hhmm(row.end_time, fallback?.endLocal || '19:30'),
      timezone: 'America/Edmonton',
      formatLabel: formatLabel(delivery),
      delivery,
      summary: summaryFor(title, fallback?.summary),
      programSlug,
      aimosSessionId: text(row.id) || fallback?.aimosSessionId,
    });
  }
  return mapped.sort((a, b) => a.isoDate.localeCompare(b.isoDate) || a.title.localeCompare(b.title));
}

function supabaseCredentials(): { url: string; key: string } | null {
  const url = process.env.SUPABASE_URL?.trim() || process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() || '';
  const key =
    process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ||
    process.env.SUPABASE_SERVICE_KEY?.trim() ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ||
    '';
  if (!url || !key) return null;
  return { url, key };
}

export async function loadPublicEducationSessions(
  fetcher?: () => Promise<LiveSessionRow[]>,
): Promise<FreeSession[]> {
  const now = Date.now();
  if (!fetcher && cache && cache.expiresAt > now) return cache.sessions;

  try {
    let rows: LiveSessionRow[] = [];
    if (fetcher) {
      rows = await fetcher();
    } else {
      const credentials = supabaseCredentials();
      if (!credentials) return FREE_SESSIONS;
      const client = createClient(credentials.url, credentials.key, {
        auth: { autoRefreshToken: false, persistSession: false },
      });
      const { data, error } = await client
        .from('education_sessions')
        .select(
          'id, title, instructor_name, session_date, start_time, end_time, format, status, education_programs!inner(slug, track, rung, active)',
        )
        .in('status', ['scheduled', 'live'])
        .order('session_date', { ascending: true });
      if (error) {
        console.error('education_sessions lookup failed; using seeded AIMOS fallback:', error.message);
        return FREE_SESSIONS;
      }
      rows = (data || []) as LiveSessionRow[];
    }

    const sessions = mapLiveEducationSessions(rows);
    const resolved = sessions.length > 0 ? sessions : FREE_SESSIONS;
    if (!fetcher) cache = { expiresAt: now + CACHE_TTL_MS, sessions: resolved };
    return resolved;
  } catch (error) {
    console.error('Education session loader failed; using seeded AIMOS fallback:', error);
    return FREE_SESSIONS;
  }
}

export function clearEducationSessionCache() {
  cache = null;
}
