import { z } from 'zod';

const optionalUtm = z.string().trim().optional().nullable();
const optionalText = z.string().trim().nullish();

export const bookingConfirmSchema = z.object({
  handoff_type: z.literal('booking').optional(),
  persona: z.string(),
  program: z.string().optional(),
  location: z.string().optional(),
  preferred_times: z.array(z.string()).optional(),
  contact_method: z.enum(['phone', 'email', 'either']),
  contact_value: z.string().min(1),
  first_name: z.string().optional(),
  last_name: z.string().optional(),
  email: z.string().optional(),
  booking_mode: z.enum(['PATIENT_SELF_BOOK', 'EMPLOYER_CONSULT', 'INSURER_REFERRAL', 'CALLBACK_REQUIRED']).optional(),
  urgency: z.enum(['low', 'medium', 'high']).optional(),
  notes: z.string().optional(),
  practitioner: optionalText,
  practitioner_id: optionalText,
  service: optionalText,
  service_id: optionalText,
  discipline: optionalText,
  preferred_date: optionalText,
  preferred_time: optionalText,
  patient_type: z.enum(['new', 'returning']).optional(),
  coverage: optionalText,
  sms_consent: z.boolean().optional(),
  phone: optionalText,
  // /book sends null when the visitor did not come from a free session.
  from_free_session: optionalText,
  utm_source: optionalUtm,
  utm_medium: optionalUtm,
  utm_campaign: optionalUtm,
  utm_content: optionalUtm,
  utm_term: optionalUtm,
});
