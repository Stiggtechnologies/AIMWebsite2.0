import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  COVERAGE_ELIGIBILITY_NOTE,
  FREE_SESSION_DISCLAIMER,
  HERCULES_GRANT_CREDENTIALS,
  LIVE_SESSION_SAFETY_NOTE,
  MARKETING_CONSENT_LABEL,
} from './copy.ts';
import { payloadContainsHealthDetails } from './schemas.ts';

const ROOT = join(process.cwd());
const SCAN_DIRS = [
  'lib/education',
  'components/education',
  'app/education',
  'app/api/education',
];

function walk(dir: string): string[] {
  const abs = join(ROOT, dir);
  try {
    statSync(abs);
  } catch {
    return [];
  }
  const files: string[] = [];
  for (const entry of readdirSync(abs)) {
    const next = join(abs, entry);
    if (statSync(next).isDirectory()) files.push(...walk(join(dir, entry)));
    else if (/\.(ts|tsx)$/.test(entry) && !entry.endsWith('.test.ts')) files.push(next);
  }
  return files;
}

describe('education CPTA and HPA copy', () => {
  test('required compliance strings stay intact', () => {
    assert.equal(HERCULES_GRANT_CREDENTIALS, 'Hercules Grant, P.T., BScPT, MEd, PhD');
    assert.equal(
      FREE_SESSION_DISCLAIMER,
      'This free session provides general physiotherapy education only and is not an individual physiotherapy assessment or treatment.',
    );
    assert.equal(
      LIVE_SESSION_SAFETY_NOTE,
      'General physiotherapy education only—not an individual assessment or treatment. Recordings capture the presenter only. If you have acute or red-flag symptoms, seek prompt clinical evaluation.',
    );
    assert.equal(
      COVERAGE_ELIGIBILITY_NOTE,
      'WCB, auto-injury, and extended health coverage depend on your individual plan and payer eligibility.',
    );
    assert.match(MARKETING_CONSENT_LABEL, /unsubscribe anytime/);
  });

  test('education sources never use Dr. Hercules, Tallawah, or banned superlatives', () => {
    const files = SCAN_DIRS.flatMap(walk);
    assert.ok(files.length > 0, 'expected education source files to exist');
    for (const file of files) {
      const text = readFileSync(file, 'utf8');
      assert.equal(/Dr\.?\s*Hercules/i.test(text), false, file);
      assert.equal(/Tallawah/i.test(text), false, file);
      assert.equal(/\bSpecialist\b/.test(text), false, file);
      assert.equal(/#1\b/.test(text), false, file);
      assert.equal(/\bBest\b/.test(text), false, file);
      assert.equal(/generic exercise sheets fail/i.test(text), false, file);
      assert.equal(/most trusted/i.test(text), false, file);
      assert.equal(/CFT mastery/i.test(text), false, file);
      assert.equal(/complete recovery/i.test(text), false, file);
    }
  });

  test('Phase 1 has no consumer workshop checkout route', () => {
    assert.equal(existsSync(join(ROOT, 'app/api/education/checkout/route.ts')), false);
  });

  test('quiz health details are rejected from education payloads', () => {
    assert.equal(payloadContainsHealthDetails({ quiz_answers: { concern: 'back_spine' } }), true);
    assert.equal(payloadContainsHealthDetails({ concern: 'back_spine', duration: 'over_3_months' }), true);
    assert.equal(
      payloadContainsHealthDetails({
        kind: 'guide_request',
        topic_title: 'Back & Spine Recovery Guide',
        session_title: 'Back Pain Without the Guesswork: What Actually Works',
      }),
      false,
    );
  });
});
