import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { isSameDayPaidBookingBlocked, nextCalendarDay, parseFreeSessionDate } from './same-day.ts';

describe('CPTA same-day paid booking guard', () => {
  test('accepts a real calendar date and rejects impossible dates', () => {
    assert.equal(parseFreeSessionDate('2027-01-21'), '2027-01-21');
    assert.equal(parseFreeSessionDate('2027-02-29'), null);
    assert.equal(parseFreeSessionDate('21-01-2027'), null);
    assert.equal(parseFreeSessionDate(''), null);
  });

  test('blocks only the exact free-session date', () => {
    assert.equal(isSameDayPaidBookingBlocked('2027-01-21', '2027-01-21'), true);
    assert.equal(isSameDayPaidBookingBlocked('2027-01-22', '2027-01-21'), false);
    assert.equal(isSameDayPaidBookingBlocked('2027-01-20', '2027-01-21'), false);
    assert.equal(isSameDayPaidBookingBlocked('2027-01-21', 'not-a-date'), false);
  });

  test('next calendar day crosses month boundaries', () => {
    assert.equal(nextCalendarDay('2027-01-21'), '2027-01-22');
    assert.equal(nextCalendarDay('2027-01-31'), '2027-02-01');
  });
});
