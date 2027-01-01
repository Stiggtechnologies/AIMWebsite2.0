import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPreferredDateTime,
  hoursForIsoDate,
  isHolidayClosed,
  timeSlotsForDay,
  upcomingBookableDays,
} from './schedule.ts';

const OPEN_HOURS = { startMin: 8 * 60, endMin: 20 * 60 };

describe('clinic schedule', () => {
  test('weekday hours are 8:00 AM to 8:00 PM Monday through Saturday', () => {
    assert.equal(hoursForIsoDate('2027-01-10'), null); // Sunday
    assert.deepEqual(hoursForIsoDate('2027-01-04'), OPEN_HOURS); // Monday
    assert.deepEqual(hoursForIsoDate('2027-01-05'), OPEN_HOURS); // Tuesday
    assert.deepEqual(hoursForIsoDate('2027-01-06'), OPEN_HOURS); // Wednesday
    assert.deepEqual(hoursForIsoDate('2027-01-09'), OPEN_HOURS); // Saturday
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

  test('a 60-minute visit starts at 8:00 AM and cannot start after 7:00 PM', () => {
    const slots = timeSlotsForDay('2027-01-09', 60, new Date('2027-01-08T16:00:00.000Z'));
    assert.equal(slots[0]?.label, '8:00 AM');
    assert.equal(slots.at(-1)?.label, '7:00 PM');
  });

  test('a 30-minute visit can start at 7:30 PM and a 45-minute visit at 7:00 PM', () => {
    const thirty = timeSlotsForDay('2027-01-05', 30, new Date('2027-01-04T16:00:00.000Z'));
    const fortyFive = timeSlotsForDay('2027-01-05', 45, new Date('2027-01-04T16:00:00.000Z'));
    assert.equal(thirty[0]?.label, '8:00 AM');
    assert.equal(thirty.at(-1)?.label, '7:30 PM');
    assert.equal(fortyFive.at(-1)?.label, '7:00 PM');
  });

  test('Sunday has no bookable slots', () => {
    const slots = timeSlotsForDay('2027-01-10', 60, new Date('2027-01-08T16:00:00.000Z'));
    assert.deepEqual(slots, []);
  });

  test('preferred datetime copy avoids ISO date strings', () => {
    const label = formatPreferredDateTime('2027-01-05', '8:00 AM');
    assert.equal(label.includes('2027-01-05'), false);
    assert.match(label, /January|Jan/);
    assert.match(label, /8:00 AM/);
  });
});
