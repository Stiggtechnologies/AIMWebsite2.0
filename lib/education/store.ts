import { randomUUID } from 'crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { clinicIdForLocation } from '@/lib/clinic';
import { notifyClinicAboutLead } from '@/lib/clinic-lead-notifications';
import {
  isMissingEducationRelation,
  isUnreachableEducationStore,
  type EducationCorporateInquiryRow,
  type EducationRegistrationRow,
} from '@/lib/education/aimos-rows';
import { createServerSupabaseClient } from '@/lib/supabase';
import { utmsForCrmInsert, type UtmParams } from '@/lib/utm';

export type EducationLeadWrite = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string | null;
  funnelType: string;
  contentTopic: string;
  notes: string;
  priority?: 'low' | 'medium' | 'high';
  landingPage?: string | null;
  utms?: UtmParams;
  notificationTitle: string;
  requestLabel: string;
};

export function splitContactName(fullName: string): { firstName: string; lastName: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { firstName: 'Web', lastName: 'education' };
  if (parts.length === 1) return { firstName: parts[0], lastName: parts[0] };
  return { firstName: parts.slice(0, -1).join(' '), lastName: parts[parts.length - 1] };
}

export async function insertOptionalRow(
  supabase: SupabaseClient,
  table: string,
  row: Record<string, unknown>,
): Promise<void> {
  try {
    const { error } = await supabase.from(table).insert(row);
    if (!error) return;
    if (isMissingEducationRelation(error)) {
      console.info(`Education table ${table} is not available yet; continuing with crm_leads.`);
      return;
    }
    if (isUnreachableEducationStore(error)) {
      console.error(`Education insert into ${table} skipped because Supabase is unreachable:`, error);
      return;
    }
    console.error(`Education insert into ${table} failed:`, {
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });
  } catch (error) {
    console.error(`Education insert into ${table} failed because Supabase is unreachable:`, error);
  }
}

export async function resolveEducationProgramId(
  supabase: SupabaseClient,
  slug: string | null | undefined,
): Promise<string | null> {
  if (!slug) return null;
  try {
    const { data, error } = await supabase
      .from('education_programs')
      .select('id')
      .eq('slug', slug)
      .maybeSingle();
    if (error) {
      console.error('Education program lookup failed:', {
        slug,
        code: error.code,
        message: error.message,
      });
      return null;
    }
    return data?.id || null;
  } catch (error) {
    console.error('Education program lookup failed because Supabase is unreachable:', error);
    return null;
  }
}

export async function resolveEducationSessionId(
  supabase: SupabaseClient,
  input: { title?: string | null; sessionDate?: string | null; knownId?: string | null },
): Promise<string | null> {
  if (input.knownId) return input.knownId;
  const title = input.title?.trim();
  const sessionDate = input.sessionDate?.trim();
  if (!title || !sessionDate) return null;
  try {
    const { data, error } = await supabase
      .from('education_sessions')
      .select('id, title, session_date, status')
      .eq('session_date', sessionDate);
    if (error) {
      console.error('Education session lookup failed:', {
        title,
        sessionDate,
        code: error.code,
        message: error.message,
      });
      return null;
    }
    const match = (data || []).find((row) => {
      const rowTitle = typeof row.title === 'string' ? row.title.trim() : '';
      return rowTitle.toLowerCase() === title.toLowerCase();
    });
    return match?.id || null;
  } catch (error) {
    console.error('Education session lookup failed because Supabase is unreachable:', error);
    return null;
  }
}

export async function insertEducationRegistration(
  supabase: SupabaseClient,
  row: EducationRegistrationRow,
): Promise<void> {
  await insertOptionalRow(supabase, 'education_registrations', row);
}

export async function insertCorporateInquiry(
  supabase: SupabaseClient,
  row: EducationCorporateInquiryRow,
): Promise<void> {
  await insertOptionalRow(supabase, 'education_corporate_inquiries', row);
}

export async function writeEducationLead(input: EducationLeadWrite): Promise<{
  leadId: string;
  reference: string;
  clinicId: string;
  supabase: SupabaseClient;
}> {
  const supabase = createServerSupabaseClient();
  const clinicId = clinicIdForLocation('edmonton-main-hub');
  const reference = `EDU-${randomUUID().slice(0, 8).toUpperCase()}`;
  const utms = utmsForCrmInsert(input.utms || {});

  const { data, error } = await supabase
    .from('crm_leads')
    .insert({
      external_id: reference,
      clinic_id: clinicId,
      first_name: input.firstName,
      last_name: input.lastName,
      email: input.email,
      phone: input.phone?.trim() || '',
      landing_page_url: input.landingPage || '/education',
      status: 'new',
      priority: input.priority || 'medium',
      channel_source: 'website-education',
      funnel_type: input.funnelType,
      content_topic: input.contentTopic,
      urgency_level: 'low',
      intent_confidence: 'medium',
      notes: input.notes,
      ...utms,
    })
    .select('id')
    .single();

  if (error || !data) {
    console.error('Education crm_leads insert failed:', error);
    throw new Error('We could not save your request. Please call (780) 250-8188.');
  }

  await notifyClinicAboutLead(supabase, {
    clinicId,
    leadId: data.id,
    reference,
    title: input.notificationTitle,
    type: 'website_education_lead',
    name: `${input.firstName} ${input.lastName}`,
    email: input.email,
    phone: input.phone,
    requestLabel: input.requestLabel,
    source: 'website-education',
    location: 'edmonton-main-hub',
    replyTo: input.email,
  }).catch((notificationError) => {
    console.error('Education lead notification failed unexpectedly:', notificationError);
  });

  return { leadId: data.id, reference, clinicId, supabase };
}
