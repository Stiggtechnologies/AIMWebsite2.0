import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPreferredDateTime,
  hoursForIsoDate,
  isHolidayClosed,
  timeSlotsForDay,
  upcomingBookableDays,
} from './schedule.ts';

describe('clinic schedule', () => {
  test('weekday hours match the confirmed December schedule', () => {
    assert.equal(hoursForIsoDate('2026-12-27'), null); // Sunday
    assert.deepEqual(hoursForIsoDate('2026-12-21'), { startMin: 8 * 60 + 30, endMin: 16 * 60 + 30 }); // Monday
    assert.deepEqual(hoursForIsoDate('2026-12-22'), { startMin: 11 * 60, endMin: 19 * 60 }); // Tuesday
    assert.deepEqual(hoursForIsoDate('2026-12-23'), { startMin: 9 * 60, endMin: 17 * 60 }); // Wednesday
    assert.deepEqual(hoursForIsoDate('2026-12-19'), { startMin: 9 * 60, endMin: 12 * 60 }); // Saturday
  });

  test('holiday closures cover Christmas Eve through the 28th and New Year through Jan 3', () => {
    for (const isoDate of ['2026-12-24', '2026-12-25', '2026-12-26', '2026-12-27', '2026-12-28', '2026-12-31', '2027-01-01', '2027-01-02', '2027-01-03']) {
      assert.equal(isHolidayClosed(isoDate), true, isoDate);
      assert.equal(hoursForIsoDate(isoDate), null, isoDate);
    }
    assert.equal(isHolidayClosed('2026-12-29'), false);
    assert.equal(isHolidayClosed('2026-12-30'), false);
    assert.equal(isHolidayClosed('2027-01-04'), false);
  });

  test('from Christmas Eve the first open days are Dec 29, Dec 30, then Jan 4', () => {
    const now = new Date('2026-12-24T16:00:00.000Z');
    const days = upcomingBookableDays(60, now, 14);
    assert.equal(days[0]?.isoDate, '2026-12-29');
    assert.equal(days[1]?.isoDate, '2026-12-30');
    assert.equal(days[2]?.isoDate, '2027-01-04');
    assert.equal(days.some((day) => day.isoDate === '2026-12-24'), false);
    assert.equal(days.some((day) => day.isoDate === '2026-12-28'), false);
    assert.equal(days.some((day) => day.isoDate === '2027-01-01'), false);
    assert.equal(days.length, 14);
  });

  test('a 60-minute Saturday visit cannot start after 11:00', () => {
    const slots = timeSlotsForDay('2026-12-19', 60, new Date('2026-12-18T16:00:00.000Z'));
    assert.equal(slots[0]?.label, '9:00 AM');
    assert.equal(slots.at(-1)?.label, '11:00 AM');
  });

  test('Tuesday slots start at 11:00 AM', () => {
    const slots = timeSlotsForDay('2026-12-29', 60, new Date('2026-12-24T16:00:00.000Z'));
    assert.equal(slots[0]?.label, '11:00 AM');
    assert.equal(slots.at(-1)?.label, '6:00 PM');
  });

  test('preferred datetime copy avoids ISO date strings', () => {
    const label = formatPreferredDateTime('2026-12-29', '11:00 AM');
    assert.equal(label.includes('2026-12-29'), false);
    assert.match(label, /December|Dec/);
    assert.match(label, /11:00 AM/);
  });
});
