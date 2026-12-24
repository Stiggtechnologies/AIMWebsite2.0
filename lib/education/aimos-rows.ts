import type { CorporateProgramId } from './catalog.ts';
import type { UtmParams } from '../utm.ts';

export const EDUCATION_REGISTRATION_COLUMNS = [
  'program_id',
  'session_id',
  'track',
  'first_name',
  'last_name',
  'email',
  'phone',
  'attendance_mode',
  'status',
  'pipa_casl_opt_in',
  'pipa_casl_opted_in_at',
  'crm_lead_id',
  'source_utm',
] as const;

export const EDUCATION_CORPORATE_COLUMNS = [
  'company_name',
  'contact_name',
  'email',
  'phone',
  'industry',
  'headcount_band',
  'requested_tier',
  'status',
  'crm_lead_id',
  'notes',
] as const;

export type AttendanceMode = 'in_clinic' | 'online' | 'lead_magnet';
export type EducationTrack = 'b2c' | 'b2b';
export type CorporateTier = 'employer_brief' | 'free_lunch_learn' | 'paid_workshop' | 'annual_retainer';

export type EducationRegistrationRow = {
  program_id: string | null;
  session_id: string | null;
  track: EducationTrack;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  attendance_mode: AttendanceMode;
  status: 'registered';
  pipa_casl_opt_in: boolean;
  pipa_casl_opted_in_at: string | null;
  crm_lead_id: string;
  source_utm: Record<string, unknown>;
};

export type EducationCorporateInquiryRow = {
  company_name: string;
  contact_name: string;
  email: string;
  phone: string | null;
  industry: string | null;
  headcount_band: string | null;
  requested_tier: CorporateTier;
  status: 'new';
  crm_lead_id: string;
  notes: string | null;
};

const CORPORATE_TIER_BY_PROGRAM: Record<CorporateProgramId, CorporateTier> = {
  'msi-wcb-brief': 'employer_brief',
  'lunch-and-learn': 'free_lunch_learn',
  'onsite-half-day': 'paid_workshop',
  'onsite-full-day': 'paid_workshop',
  'mobility-retainer': 'annual_retainer',
};

export function mapAttendanceMode(format: 'in_clinic' | 'live_zoom' | 'guide'): AttendanceMode {
  if (format === 'in_clinic') return 'in_clinic';
  if (format === 'guide') return 'lead_magnet';
  return 'online';
}

export function mapCorporateTier(programId: string): CorporateTier {
  return CORPORATE_TIER_BY_PROGRAM[programId as CorporateProgramId] || 'employer_brief';
}

export function pipaCaslOptInAt(optIn: boolean, now = new Date()): string | null {
  return optIn ? now.toISOString() : null;
}

export function buildSourceUtm(input: {
  reference: string;
  sessionSlug?: string | null;
  sessionDate?: string | null;
  topicTitle?: string | null;
  programSlug?: string | null;
  utms?: UtmParams;
}): Record<string, unknown> {
  return {
    source: 'website_education',
    reference: input.reference,
    session_slug: input.sessionSlug || null,
    session_date: input.sessionDate || null,
    topic_title: input.topicTitle || null,
    program_slug: input.programSlug || null,
    utm_source: input.utms?.utm_source || null,
    utm_medium: input.utms?.utm_medium || null,
    utm_campaign: input.utms?.utm_campaign || null,
    utm_content: input.utms?.utm_content || null,
    utm_term: input.utms?.utm_term || null,
  };
}

export function buildEducationRegistrationRow(input: {
  programId?: string | null;
  sessionId?: string | null;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  attendanceMode: AttendanceMode;
  marketingConsent?: boolean;
  crmLeadId: string;
  sourceUtm: Record<string, unknown>;
  now?: Date;
}): EducationRegistrationRow {
  const optIn = Boolean(input.marketingConsent);
  return {
    program_id: input.programId || null,
    session_id: input.sessionId || null,
    track: 'b2c',
    first_name: input.firstName,
    last_name: input.lastName,
    email: input.email,
    phone: input.phone?.trim() || null,
    attendance_mode: input.attendanceMode,
    status: 'registered',
    pipa_casl_opt_in: optIn,
    pipa_casl_opted_in_at: pipaCaslOptInAt(optIn, input.now),
    crm_lead_id: input.crmLeadId,
    source_utm: input.sourceUtm,
  };
}

export function buildCorporateInquiryRow(input: {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string | null;
  industry?: string | null;
  headcountBand?: string | null;
  interestedProgram: string;
  crmLeadId: string;
  notes?: string | null;
}): EducationCorporateInquiryRow {
  return {
    company_name: input.companyName,
    contact_name: input.contactName,
    email: input.email,
    phone: input.phone?.trim() || null,
    industry: input.industry || null,
    headcount_band: input.headcountBand || null,
    requested_tier: mapCorporateTier(input.interestedProgram),
    status: 'new',
    crm_lead_id: input.crmLeadId,
    notes: input.notes?.trim() || null,
  };
}

export function isMissingEducationRelation(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  const code = error.code || '';
  const message = (error.message || '').toLowerCase();
  if (code === 'PGRST204' || message.includes('column')) return false;
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    message.includes('could not find the table') ||
    (message.includes('does not exist') && message.includes('relation'))
  );
}

export function isUnreachableEducationStore(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  const message = (error.message || '').toLowerCase();
  return (
    message.includes('fetch failed') ||
    message.includes('network') ||
    message.includes('econnrefused') ||
    message.includes('etimedout') ||
    message.includes('enotfound') ||
    message.includes('temporarily unavailable') ||
    message.includes('timeout')
  );
}
