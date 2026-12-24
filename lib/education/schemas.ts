import { z } from 'zod';
import { CORPORATE_PROGRAMS, HEADCOUNT_BANDS, INDUSTRY_OPTIONS } from './catalog.ts';
import { QUIZ_CONCERNS, QUIZ_DEMANDS, QUIZ_DURATIONS, QUIZ_FORMATS, QUIZ_GOALS } from './quiz.ts';
import { parseFreeSessionDate } from './same-day.ts';

const optionalUtm = z.string().trim().max(200).optional().nullable();
const optionalPhone = z.string().trim().max(40).optional().nullable();

const utmFields = {
  page_path: z.string().trim().startsWith('/').max(240).optional().nullable(),
  utm_source: optionalUtm,
  utm_medium: optionalUtm,
  utm_campaign: optionalUtm,
  utm_content: optionalUtm,
  utm_term: optionalUtm,
};

export const quizAnswersSchema = z.object({
  concern: z.enum(QUIZ_CONCERNS.map((item) => item.id) as [string, ...string[]]),
  duration: z.enum(QUIZ_DURATIONS.map((item) => item.id) as [string, ...string[]]),
  goal: z.enum(QUIZ_GOALS.map((item) => item.id) as [string, ...string[]]),
  demand: z.enum(QUIZ_DEMANDS.map((item) => item.id) as [string, ...string[]]),
  format: z.enum(QUIZ_FORMATS.map((item) => item.id) as [string, ...string[]]),
});

export const educationRegisterSchema = z.discriminatedUnion('kind', [
  z.object({
    kind: z.literal('quiz_guide'),
    full_name: z.string().trim().min(2).max(160),
    email: z.string().trim().email().max(200),
    marketing_consent: z.literal(true, {
      errorMap: () => ({ message: 'Please confirm the education email opt-in to receive the guide.' }),
    }),
    quiz_answers: quizAnswersSchema,
    ...utmFields,
  }),
  z.object({
    kind: z.literal('free_session'),
    first_name: z.string().trim().min(1).max(80),
    last_name: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(200),
    phone: optionalPhone,
    session_id: z.string().trim().min(1).max(80),
    session_date: z.string().trim().refine((value) => Boolean(parseFreeSessionDate(value)), {
      message: 'A valid session date is required.',
    }),
    format: z.enum(['in_clinic', 'live_zoom']),
    marketing_consent: z.boolean(),
    ...utmFields,
  }),
  z.object({
    kind: z.literal('workshop_waitlist'),
    first_name: z.string().trim().min(1).max(80),
    last_name: z.string().trim().min(1).max(80),
    email: z.string().trim().email().max(200),
    phone: optionalPhone,
    workshop_id: z.string().trim().min(1).max(80),
    marketing_consent: z.boolean(),
    ...utmFields,
  }),
]);

export const educationCheckoutSchema = z.object({
  workshop_id: z.string().trim().min(1).max(80),
  first_name: z.string().trim().min(1).max(80),
  last_name: z.string().trim().min(1).max(80),
  email: z.string().trim().email().max(200),
  phone: optionalPhone,
  marketing_consent: z.boolean().optional().default(false),
  ...utmFields,
});

export const corporateInquirySchema = z.object({
  company_name: z.string().trim().min(2).max(160),
  contact_name: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().min(7).max(40),
  industry: z.enum(INDUSTRY_OPTIONS.map((item) => item.id) as [string, ...string[]]),
  headcount_band: z.enum(HEADCOUNT_BANDS.map((item) => item.id) as [string, ...string[]]),
  interested_program: z.enum(CORPORATE_PROGRAMS.map((item) => item.id) as [string, ...string[]]),
  marketing_consent: z.boolean().optional().default(false),
  notes: z.string().trim().max(800).optional().nullable(),
  ...utmFields,
});

export type EducationRegisterInput = z.infer<typeof educationRegisterSchema>;
export type EducationCheckoutInput = z.infer<typeof educationCheckoutSchema>;
export type CorporateInquiryInput = z.infer<typeof corporateInquirySchema>;
