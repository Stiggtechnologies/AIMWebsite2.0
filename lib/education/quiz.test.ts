import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { HERCULES_GRANT_CREDENTIALS } from './copy.ts';
import { recommendFromQuiz } from './quiz.ts';

describe('education quiz recommendations', () => {
  test('maps back and spine to the January Hercules Grant session', () => {
    const result = recommendFromQuiz({
      concern: 'back_spine',
      duration: '2_to_6_weeks',
      goal: 'understand',
      demand: 'household',
      format: 'either',
    });
    assert.equal(result.session.id, 'b2c-free-back-talk-2027-01-14');
    assert.equal(result.session.presenter, HERCULES_GRANT_CREDENTIALS);
    assert.equal(result.guideTitle, 'Back & Spine Recovery Guide');
  });

  test('maps workplace injury and return-to-activity to the ergonomics session', () => {
    const result = recommendFromQuiz({
      concern: 'workplace_mva',
      duration: 'under_2_weeks',
      goal: 'return_activity',
      demand: 'trades',
      format: 'in_clinic',
    });
    assert.equal(result.session.id, 'b2c-free-neck-talk-2027-01-28');
  });

  test('maps pelvic health and persistent pain to seeded AIMOS community talks', () => {
    assert.equal(
      recommendFromQuiz({
        concern: 'pelvic_health',
        duration: '6_weeks_to_3_months',
        goal: 'daily_comfort',
        demand: 'household',
        format: 'live_online',
      }).session.id,
      'b2c-free-neck-talk-2027-01-28',
    );
    assert.equal(
      recommendFromQuiz({
        concern: 'persistent_pain_concussion',
        duration: 'over_3_months',
        goal: 'understand',
        demand: 'household',
        format: 'guide_first',
      }).session.id,
      'b2c-free-back-talk-2027-01-14',
    );
  });
});
