import { randomUUID } from 'crypto';
import type { SupabaseClient } from '@supabase/supabase-js';
import { clinicIdForLocation } from '@/lib/clinic';
import { notifyClinicAboutLead } from '@/lib/clinic-lead-notifications';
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

function isMissingRelation(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false;
  const code = error.code || '';
  const message = (error.message || '').toLowerCase();
  return (
    code === '42P01' ||
    code === 'PGRST205' ||
    message.includes('does not exist') ||
    message.includes('could not find the table') ||
    message.includes('schema cache')
  );
}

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
  const { error } = await supabase.from(table).insert(row);
  if (!error) return;
  if (isMissingRelation(error)) {
    console.info(`Education table ${table} is not available yet; continuing with crm_leads.`);
    return;
  }
  console.error(`Education insert into ${table} failed:`, error);
}

export async function queueEducationJob(
  supabase: SupabaseClient,
  job: Record<string, unknown>,
): Promise<void> {
  await insertOptionalRow(supabase, 'education_automation_jobs', job);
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
