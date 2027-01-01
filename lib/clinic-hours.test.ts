import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  MAIN_HUB_BOOKING_HOURS_LABEL,
  MAIN_HUB_CLOSE_MIN,
  MAIN_HUB_DAY_HOURS,
  MAIN_HUB_HOURS_SUMMARY,
  MAIN_HUB_OPEN_MIN,
  MAIN_HUB_OPENING_HOURS_SPECIFICATION,
} from './clinic-hours.ts';

describe('main hub clinic hours', () => {
  test('public copy states Monday to Saturday 8:00 AM to 8:00 PM', () => {
    assert.equal(MAIN_HUB_OPEN_MIN, 8 * 60);
    assert.equal(MAIN_HUB_CLOSE_MIN, 20 * 60);
    assert.match(MAIN_HUB_HOURS_SUMMARY, /Monday to Saturday, 8:00 AM to 8:00 PM/);
    assert.match(MAIN_HUB_HOURS_SUMMARY, /Closed Sunday/);
    assert.match(MAIN_HUB_BOOKING_HOURS_LABEL, /Mon–Sat 8:00 AM–8:00 PM/);
    assert.equal(MAIN_HUB_DAY_HOURS.Sunday, 'Closed');
    for (const day of ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const) {
      assert.equal(MAIN_HUB_DAY_HOURS[day], '8:00 AM – 8:00 PM');
    }
  });

  test('structured data covers Monday through Saturday', () => {
    const spec = MAIN_HUB_OPENING_HOURS_SPECIFICATION[0];
    assert.deepEqual(spec.dayOfWeek, [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
    ]);
    assert.equal(spec.opens, '08:00');
    assert.equal(spec.closes, '20:00');
  });
});
