import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { educationRegisterSchema, payloadContainsHealthDetails } from './schemas.ts';

describe('education register schema', () => {
  test('accepts a guide request without quiz answers or marketing consent', () => {
    const parsed = educationRegisterSchema.safeParse({
      kind: 'guide_request',
      full_name: 'Alex Patient',
      email: 'alex@example.com',
      topic_title: 'Back & Spine Recovery Guide',
      session_title: 'Back Pain Without the Guesswork: What Actually Works',
    });
    assert.equal(parsed.success, true);
    if (parsed.success && parsed.data.kind === 'guide_request') {
      assert.equal(parsed.data.marketing_consent, false);
    }
  });

  test('rejects payloads that include quiz health details', () => {
    assert.equal(
      payloadContainsHealthDetails({
        kind: 'guide_request',
        quiz_answers: { concern: 'back_spine', duration: 'over_3_months' },
      }),
      true,
    );
  });
});
