import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import {
  gtagEvent, gtagPageview, gtagCTAClick, gtagPhoneClick,
  gtagFormStart, gtagFormSubmit, gtagBookingConfirm, gtagScrollDepth,
} from './gtag.ts';
import { bookableLocations, openLocations } from './content/locations.ts';
import { upcomingBookableDays, timeSlotsForDay } from './booking/schedule.ts';

const source = (path: string) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('privacy hold denies all external browser analytics even with an available tag', () => {
  const previous = Object.getOwnPropertyDescriptor(globalThis, 'window');
  const calls: unknown[][] = [];
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: { gtag: (...args: unknown[]) => calls.push(args) },
  });
  try {
    // Entirely fictional markers. No real booking, patient data or endpoint.
    gtagPageview('/book?service=fictional', 'Booking');
    gtagEvent('synthetic_event', { example: 'fictional' });
    gtagPhoneClick('780-000-0000');
    gtagCTAClick('example', 'Request', '/book');
    gtagFormStart('example', 'booking');
    gtagFormSubmit('example', 'booking', true);
    gtagBookingConfirm('FAKE-BOOKING-001', 'fictional-service', 'fictional-location');
    gtagScrollDepth('/book', 50);
    assert.deepEqual(calls, []);
  } finally {
    if (previous) Object.defineProperty(globalThis, 'window', previous);
    else Reflect.deleteProperty(globalThis, 'window');
  }
});

test('no global Google tag bootstrap or external analytics webhook', () => {
  assert.doesNotMatch(source('app/layout.tsx'), /googletagmanager\.com|google-analytics|gtag\('config'/);
  const events = source('lib/events.ts');
  assert.doesNotMatch(events, /sendToWebhook|this\.webhookUrl|booking_id: bookingId|appointment_type: appointmentType/);
  assert.match(events, /eventType === 'booking_confirm' \|\| eventType === 'ai_message'/);
  assert.match(events, /fetch\('\/api\/events'/);
  const endpoint = source('app/api/events/route.ts');
  assert.match(endpoint, /\['booking_confirm', 'booking_confirmed', 'ai_message'\]\.includes\(event_type\)/);
  assert.ok(endpoint.indexOf('Patient-linked event analytics are on privacy hold') < endpoint.indexOf('const supabase = createServerSupabaseClient()'));
  assert.match(source('components/booking/booking-flow.tsx'), /trackBookingConfirmation\(\);/);
  assert.match(source('components/ai/ai-intake-conversation.tsx'), /trackBookingConfirmation\(\);/);
});

test('only Centre87 is listed/bookable online; direct West request explains location', () => {
  for (const entries of [bookableLocations(), openLocations()]) {
    assert.deepEqual(entries.map((location) => location.slug), ['edmonton-main-hub']);
  }
  const flow = source('components/booking/booking-flow.tsx');
  assert.match(flow, /const siteLocation = DEFAULT_LOCATION\.slug/);
  assert.match(flow, /requestedOtherLocation/);
  assert.match(flow, /Online appointment requests are currently for the Edmonton Main Hub/);
  const west = source('app/locations/edmonton-west/page.tsx');
  assert.doesNotMatch(west, /href="\/book|Book Appointment|Book Now/);
});

test('holiday closure and clinic-time request windows are unchanged, not a reservation', () => {
  const syntheticNow = new Date('2026-12-31T12:00:00Z');
  const days = upcomingBookableDays(60, syntheticNow, 2);
  assert.equal(days[0].isoDate, '2027-01-04');
  assert.deepEqual(timeSlotsForDay('2027-01-01', 60, syntheticNow), []);
  assert.equal(timeSlotsForDay('2027-01-05', 60, syntheticNow)[0].label, '11:00 AM');
  assert.match(source('components/booking/booking-flow.tsx'), /Preferred times during clinic hours. We will confirm what is open/);
  assert.match(source('components/ai/ai-intake-conversation.tsx'), /this is not a booked appointment/);
});
