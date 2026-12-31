import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { bookingConfirmSchema } from './confirm-schema.ts';

const basePayload = {
  persona: 'patient',
  contact_method: 'phone' as const,
  contact_value: '7805550100',
};

describe('booking confirm schema', () => {
  test('accepts from_free_session null', () => {
    const parsed = bookingConfirmSchema.parse({
      ...basePayload,
      from_free_session: null,
    });
    assert.equal(parsed.from_free_session, null);
  });

  test('accepts omitted from_free_session', () => {
    const parsed = bookingConfirmSchema.parse(basePayload);
    assert.equal(parsed.from_free_session, undefined);
  });

  test('accepts other optional booking fields as null', () => {
    const parsed = bookingConfirmSchema.parse({
      ...basePayload,
      practitioner_id: null,
      preferred_date: null,
      preferred_time: null,
      phone: null,
    });
    assert.equal(parsed.practitioner_id, null);
    assert.equal(parsed.preferred_date, null);
    assert.equal(parsed.preferred_time, null);
  });
});
