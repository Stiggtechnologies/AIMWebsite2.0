import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import {
  NON_MVA_PERSONA,
  applyPrivateCoverageAnswer,
  bookingPersonaForInsurance,
  insuranceTypeFromInjuryDescription,
  insuranceTypeFromPrivateCoverageAnswer,
  issueTypeToInsurance,
} from './insurance.ts';

describe('guided intake injury classification', () => {
  test('a workplace injury is WCB', () => {
    assert.equal(insuranceTypeFromInjuryDescription('work injury'), 'wcb');
    assert.equal(insuranceTypeFromInjuryDescription('WCB claim'), 'wcb');
    assert.equal(insuranceTypeFromInjuryDescription('workplace fall'), 'wcb');
  });

  test('a motor vehicle injury is MVA', () => {
    assert.equal(insuranceTypeFromInjuryDescription('car accident'), 'mva');
    assert.equal(insuranceTypeFromInjuryDescription('MVA'), 'mva');
    assert.equal(insuranceTypeFromInjuryDescription('vehicle collision'), 'mva');
  });

  test('sports, chronic pain, and other injuries are not recorded as private', () => {
    assert.equal(insuranceTypeFromInjuryDescription('sports injury'), null);
    assert.equal(insuranceTypeFromInjuryDescription('chronic pain'), null);
    assert.equal(insuranceTypeFromInjuryDescription('knee pain'), null);
    assert.equal(insuranceTypeFromInjuryDescription('not sure'), null);
  });
});

describe('private health insurance answer', () => {
  test('yes is private', () => {
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('yes'), 'private');
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('Yes, I have Blue Cross'), 'private');
  });

  test("no is none, including when private was already assumed", () => {
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('no'), 'none');
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('No.'), 'none');
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('nope'), 'none');

    const saved = applyPrivateCoverageAnswer({ insurance_type: 'private' }, 'no');
    assert.equal(saved.insurance_type, 'none');
  });

  test('an unclear answer is unknown, not private', () => {
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('not sure'), 'unknown');
    assert.equal(insuranceTypeFromPrivateCoverageAnswer("I don't know"), 'unknown');
    assert.equal(insuranceTypeFromPrivateCoverageAnswer('maybe later'), 'unknown');

    const saved = applyPrivateCoverageAnswer({ insurance_type: 'private' }, 'not sure');
    assert.equal(saved.insurance_type, 'unknown');
  });

  test('a yes records a pending insurer without dropping the rest of the record', () => {
    const saved = applyPrivateCoverageAnswer(
      { insurance_type: 'private', wcb_claim: '' },
      'yes',
    );
    assert.equal(saved.insurance_type, 'private');
    assert.equal(saved.insurance_company, 'pending');
  });
});

describe('quick intake issue type', () => {
  test('work injury and MVA keep their types', () => {
    assert.equal(issueTypeToInsurance('work_injury'), 'wcb');
    assert.equal(issueTypeToInsurance('mva'), 'mva');
  });

  test('other, sports, and chronic pain are unknown rather than private', () => {
    assert.equal(issueTypeToInsurance('other'), 'unknown');
    assert.equal(issueTypeToInsurance('sports'), 'unknown');
    assert.equal(issueTypeToInsurance('chronic_pain'), 'unknown');
  });
});

describe('booking persona', () => {
  test('WCB is IW and MVA is MVA', () => {
    assert.equal(bookingPersonaForInsurance('wcb'), 'IW');
    assert.equal(bookingPersonaForInsurance('mva'), 'MVA');
  });

  test('private, none, unknown, and a missing type are a non-MVA persona', () => {
    for (const insuranceType of ['private', 'none', 'unknown', undefined, null, 'sports']) {
      const persona = bookingPersonaForInsurance(insuranceType);
      assert.equal(persona, NON_MVA_PERSONA);
      assert.notEqual(persona, 'MVA');
    }
  });
});
