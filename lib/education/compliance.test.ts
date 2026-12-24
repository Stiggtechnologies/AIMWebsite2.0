import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import {
  FREE_SESSION_DISCLAIMER,
  HERCULES_GRANT_CREDENTIALS,
  MARKETING_CONSENT_LABEL,
  NON_CLINICAL_RECEIPT_NOTICE,
} from './copy.ts';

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
      NON_CLINICAL_RECEIPT_NOTICE,
      'Non-Clinical Educational Workshop — Not Eligible for Physiotherapy Insurance Reimbursement.',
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
    }
  });
});
