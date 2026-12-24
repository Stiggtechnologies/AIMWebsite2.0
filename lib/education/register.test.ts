import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { educationRegisterSchema, payloadContainsHealthDetails } from './schemas.ts';
import { getFreeSession, sessionFormats } from './catalog.ts';
import {
  buildEducationRegistrationRow,
  buildSourceUtm,
  mapAttendanceMode,
} from './aimos-rows.ts';
import { blockPHIInPayload } from '../phi-validator.ts';

const FREE_SESSION_PAYLOAD = {
  kind: 'free_session' as const,
  first_name: 'Alex',
  last_name: 'Patient',
  email: 'alex@example.com',
  session_id: 'b2c-free-back-talk-2027-01-14',
  session_date: '2027-01-14',
  format: 'live_zoom' as const,
  marketing_consent: false,
};

describe('education free-session registration', () => {
  test('accepts a seeded session identifier and writes a clean registration row', () => {
    assert.equal(payloadContainsHealthDetails(FREE_SESSION_PAYLOAD), false);

    const parsed = educationRegisterSchema.safeParse(FREE_SESSION_PAYLOAD);
    assert.equal(parsed.success, true, parsed.success ? '' : parsed.error.message);
    if (!parsed.success || parsed.data.kind !== 'free_session') {
      throw new Error('expected a free_session registration payload');
    }

    const phiCheck = blockPHIInPayload(parsed.data);
    assert.equal(
      phiCheck.isValid,
      true,
      `session identifier was treated as sensitive data: ${phiCheck.violations.join('; ')}`,
    );

    const session = getFreeSession(parsed.data.session_id);
    assert.ok(session, 'expected the seeded back-pain talk to be listed');
    assert.equal(session.isoDate, parsed.data.session_date);
    assert.equal(sessionFormats(session).includes(parsed.data.format), true);

    const row = buildEducationRegistrationRow({
      programId: 'a1000000-0000-4000-8000-000000000003',
      sessionId: session.aimosSessionId,
      firstName: parsed.data.first_name,
      lastName: parsed.data.last_name,
      email: parsed.data.email,
      attendanceMode: mapAttendanceMode(parsed.data.format),
      marketingConsent: parsed.data.marketing_consent,
      crmLeadId: '11111111-1111-4111-8111-111111111111',
      sourceUtm: buildSourceUtm({
        reference: 'EDU-ABC12345',
        sessionSlug: session.id,
        sessionDate: session.isoDate,
        programSlug: session.programSlug,
      }),
    });

    assert.equal(row.first_name, 'Alex');
    assert.equal(row.last_name, 'Patient');
    assert.equal(row.email, 'alex@example.com');
    assert.equal(row.attendance_mode, 'online');
    assert.equal(row.status, 'registered');
    assert.equal(row.pipa_casl_opt_in, false);
    assert.equal(row.pipa_casl_opted_in_at, null);
    assert.equal(row.session_id, 'b1000000-0000-4000-8000-000000000001');
    assert.equal(row.source_utm.session_slug, 'b2c-free-back-talk-2027-01-14');
    assert.equal(row.source_utm.session_date, '2027-01-14');
    assert.equal(
      blockPHIInPayload(row.source_utm).isValid,
      true,
      'written session slug/date metadata was treated as sensitive data',
    );
  });

  test('still rejects quiz answers before registration can proceed', () => {
    assert.equal(
      payloadContainsHealthDetails({
        ...FREE_SESSION_PAYLOAD,
        quiz_answers: { concern: 'back_spine', duration: 'over_3_months' },
      }),
      true,
    );
  });

  test('still blocks a date of birth typed into a name field', () => {
    const parsed = educationRegisterSchema.safeParse({
      ...FREE_SESSION_PAYLOAD,
      first_name: '1985-05-17',
    });
    assert.equal(parsed.success, true);
    if (!parsed.success) return;
    const phiCheck = blockPHIInPayload(parsed.data);
    assert.equal(phiCheck.isValid, false, 'a date of birth slipped through first_name');
  });
});
