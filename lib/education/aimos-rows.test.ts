import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import {
  EDUCATION_CORPORATE_COLUMNS,
  EDUCATION_REGISTRATION_COLUMNS,
  buildCorporateInquiryRow,
  buildEducationRegistrationRow,
  buildSourceUtm,
  isMissingEducationRelation,
  mapAttendanceMode,
  mapCorporateTier,
} from './aimos-rows.ts';

describe('AIMOS education row mapping', () => {
  test('maps website formats onto live attendance_mode values', () => {
    assert.equal(mapAttendanceMode('live_zoom'), 'online');
    assert.equal(mapAttendanceMode('in_clinic'), 'in_clinic');
    assert.equal(mapAttendanceMode('guide'), 'lead_magnet');
  });

  test('writes only live education_registrations columns', () => {
    const optedInAt = new Date('2026-12-24T12:00:00.000Z');
    const row = buildEducationRegistrationRow({
      programId: 'a1000000-0000-4000-8000-000000000003',
      sessionId: 'b1000000-0000-4000-8000-000000000001',
      firstName: 'Alex',
      lastName: 'Patient',
      email: 'alex@example.com',
      phone: '780-555-0100',
      attendanceMode: 'online',
      marketingConsent: true,
      crmLeadId: '11111111-1111-4111-8111-111111111111',
      sourceUtm: buildSourceUtm({
        reference: 'EDU-ABC12345',
        sessionSlug: 'b2c-free-back-talk-2027-01-14',
        sessionDate: '2027-01-14',
        programSlug: 'b2c-free-back-talk',
      }),
      now: optedInAt,
    });

    assert.deepEqual(Object.keys(row).sort(), [...EDUCATION_REGISTRATION_COLUMNS].sort());
    assert.equal(row.track, 'b2c');
    assert.equal(row.attendance_mode, 'online');
    assert.equal(row.status, 'registered');
    assert.equal(row.pipa_casl_opt_in, true);
    assert.equal(row.pipa_casl_opted_in_at, optedInAt.toISOString());
    assert.equal(row.crm_lead_id, '11111111-1111-4111-8111-111111111111');
    assert.equal(row.source_utm.source, 'website_education');
    assert.equal('clinic_id' in row, false);
    assert.equal('marketing_consent' in row, false);
    assert.equal('reference' in row, false);
    assert.equal('registration_type' in row, false);
    assert.equal('session_date' in row, false);
    assert.equal('format' in row, false);
    assert.equal('source' in row, false);
  });

  test('leaves pipa_casl_opted_in_at null when marketing consent is off', () => {
    const row = buildEducationRegistrationRow({
      firstName: 'Alex',
      lastName: 'Patient',
      email: 'alex@example.com',
      attendanceMode: 'lead_magnet',
      marketingConsent: false,
      crmLeadId: '11111111-1111-4111-8111-111111111111',
      sourceUtm: buildSourceUtm({ reference: 'EDU-ABC12345' }),
    });
    assert.equal(row.pipa_casl_opt_in, false);
    assert.equal(row.pipa_casl_opted_in_at, null);
    assert.equal(row.attendance_mode, 'lead_magnet');
  });

  test('maps corporate programs onto live requested_tier values', () => {
    assert.equal(mapCorporateTier('msi-wcb-brief'), 'employer_brief');
    assert.equal(mapCorporateTier('lunch-and-learn'), 'free_lunch_learn');
    assert.equal(mapCorporateTier('onsite-half-day'), 'paid_workshop');
    assert.equal(mapCorporateTier('onsite-full-day'), 'paid_workshop');
    assert.equal(mapCorporateTier('mobility-retainer'), 'annual_retainer');

    const row = buildCorporateInquiryRow({
      companyName: 'North Shop',
      contactName: 'Jordan Lee',
      email: 'jordan@example.com',
      phone: '780-555-0199',
      industry: 'industrial_trades',
      headcountBand: '25-99',
      interestedProgram: 'lunch-and-learn',
      crmLeadId: '22222222-2222-4222-8222-222222222222',
      notes: 'Lunch-and-learn for the shop floor',
    });
    assert.deepEqual(Object.keys(row).sort(), [...EDUCATION_CORPORATE_COLUMNS].sort());
    assert.equal(row.requested_tier, 'free_lunch_learn');
    assert.equal(row.status, 'new');
    assert.equal(row.crm_lead_id, '22222222-2222-4222-8222-222222222222');
    assert.equal('clinic_id' in row, false);
    assert.equal('marketing_consent' in row, false);
    assert.equal('interested_program' in row, false);
  });

  test('does not treat a missing column as a missing table', () => {
    assert.equal(
      isMissingEducationRelation({
        code: 'PGRST204',
        message: "Could not find the 'clinic_id' column of 'education_registrations' in the schema cache",
      }),
      false,
    );
    assert.equal(
      isMissingEducationRelation({
        code: 'PGRST205',
        message: "Could not find the table 'public.education_registrations' in the schema cache",
      }),
      true,
    );
  });

  test('register and corporate routes no longer write mismatched columns or queued jobs', () => {
    const register = readFileSync(join(process.cwd(), 'app/api/education/register/route.ts'), 'utf8');
    const corporate = readFileSync(join(process.cwd(), 'app/api/education/corporate-inquiry/route.ts'), 'utf8');
    const store = readFileSync(join(process.cwd(), 'lib/education/store.ts'), 'utf8');
    for (const source of [register, corporate, store]) {
      assert.equal(source.includes("status: 'queued'"), false);
      assert.equal(source.includes('queueEducationJob'), false);
      assert.equal(source.includes('marketing_consent:'), false);
    }
    assert.equal(register.includes('clinic_id: lead.clinicId'), false);
    assert.equal(corporate.includes('interested_program:'), false);
  });
});
