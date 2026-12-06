/**
 * Insurance type and booking persona for the quick intake form and the
 * guided /ai-intake conversation.
 *
 * Private coverage is recorded only when the patient says they have it.
 * A workplace injury is WCB, a motor-vehicle injury is MVA, and every other
 * answer is none (they said no) or unknown (they were not asked, or the
 * answer was not a clear yes or no).
 */

export const QUICK_ISSUE_TYPES = ['work_injury', 'mva', 'sports', 'chronic_pain', 'other'] as const;

export type QuickIssueType = (typeof QUICK_ISSUE_TYPES)[number];

export type InsuranceType = 'wcb' | 'mva' | 'private' | 'none' | 'unknown';

/** Persona stored on a booking. COLD is the undetermined, non-MVA persona. */
export type BookingPersona = 'IW' | 'MVA' | 'COLD';

export const NON_MVA_PERSONA: BookingPersona = 'COLD';

export interface InsuranceFields {
  insurance_type?: string;
  insurance_company?: string;
  wcb_claim?: string;
  mva_claim?: string;
  employer_name?: string;
}

/**
 * Guided-flow injury description. WCB and MVA are explicit. Anything else is
 * not private — that question is asked later, and only a yes records private.
 */
export function insuranceTypeFromInjuryDescription(input: string): 'wcb' | 'mva' | null {
  const normalized = input.toLowerCase().trim();

  if (
    normalized.includes('work') ||
    normalized.includes('wcb') ||
    normalized.includes('workplace')
  ) {
    return 'wcb';
  }

  if (
    normalized.includes('car') ||
    normalized.includes('mva') ||
    normalized.includes('accident') ||
    normalized.includes('vehicle')
  ) {
    return 'mva';
  }

  return null;
}

/**
 * Answer to "Do you have private health insurance that covers physiotherapy?"
 * Yes records private. A clear no records none. Anything else is unknown.
 */
export function insuranceTypeFromPrivateCoverageAnswer(input: string): 'private' | 'none' | 'unknown' {
  const normalized = input.toLowerCase().trim().replace(/[.!]+$/g, '');

  if (
    /\bnot sure\b/.test(normalized) ||
    /\bunsure\b/.test(normalized) ||
    /\bdon'?t know\b/.test(normalized) ||
    /\bdont know\b/.test(normalized) ||
    /\bmaybe\b/.test(normalized) ||
    normalized === 'idk' ||
    normalized === 'unknown'
  ) {
    return 'unknown';
  }

  if (/^(no|nope|nah|none)\b/.test(normalized)) {
    return 'none';
  }

  if (/\b(yes|yeah|yep|yup)\b/.test(normalized)) {
    return 'private';
  }

  return 'unknown';
}

/**
 * Apply the private-coverage answer on top of whatever was already stored.
 * A no overwrites a previously assumed private type.
 */
export function applyPrivateCoverageAnswer<T extends InsuranceFields>(current: T, answer: string): T {
  const insurance_type = insuranceTypeFromPrivateCoverageAnswer(answer);

  if (insurance_type === 'private') {
    return {
      ...current,
      insurance_type,
      insurance_company: current.insurance_company ?? 'pending',
    };
  }

  return {
    ...current,
    insurance_type,
  };
}

/**
 * Quick intake never asks the private-coverage question, so sports, chronic
 * pain, and "not sure" stay unknown instead of being recorded as private.
 */
export function issueTypeToInsurance(issueType: QuickIssueType): 'wcb' | 'mva' | 'unknown' {
  if (issueType === 'work_injury') return 'wcb';
  if (issueType === 'mva') return 'mva';
  return 'unknown';
}

/**
 * Booking persona. WCB is an injured worker, MVA stays MVA, and every other
 * insurance answer is the undetermined persona — not MVA.
 */
export function bookingPersonaForInsurance(insuranceType: string | null | undefined): BookingPersona {
  if (insuranceType === 'wcb') return 'IW';
  if (insuranceType === 'mva') return 'MVA';
  return NON_MVA_PERSONA;
}
