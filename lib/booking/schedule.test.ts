import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPreferredDateTime,
  hoursForIsoDate,
  timeSlotsForDay,
  upcomingBookableDays,
} from './schedule.ts';

describe('clinic schedule', () => {
  test('Sundays are closed and Saturdays end at 12:30', () => {
    assert.equal(hoursForIsoDate('2026-12-27'), null); // Sunday
    assert.deepEqual(hoursForIsoDate('2026-12-26'), { startMin: 9 * 60, endMin: 12 * 60 + 30 });
    assert.deepEqual(hoursForIsoDate('2026-12-24'), { startMin: 9 * 60, endMin: 19 * 60 }); // Thursday
  });

  test('the date strip skips Sundays across a 14-day window', () => {
    const now = new Date('2026-12-24T16:00:00.000Z'); // Thursday morning in Edmonton
    const days = upcomingBookableDays(60, now, 14);
    assert.ok(days.length > 0);
    assert.equal(days.some((day) => day.isoDate === '2026-12-27'), false);
    assert.equal(days[0].isoDate, '2026-12-24');
  });

  test('a 60-minute Saturday visit cannot start after 11:30', () => {
    const slots = timeSlotsForDay('2026-12-26', 60, new Date('2026-12-24T16:00:00.000Z'));
    assert.equal(slots[0]?.label, '9:00 AM');
    assert.equal(slots.at(-1)?.label, '11:30 AM');
  });

  test('preferred datetime copy avoids ISO date strings', () => {
    const label = formatPreferredDateTime('2026-12-24', '10:00 AM');
    assert.equal(label.includes('2026-12-24'), false);
    assert.match(label, /December|Dec/);
    assert.match(label, /10:00 AM/);
  });
});
