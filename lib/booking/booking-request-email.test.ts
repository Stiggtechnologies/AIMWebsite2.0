import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_BOOKING_NOTIFICATION_EMAIL,
  bookingNotificationRecipients,
  bookingRequestEmailHtml,
  bookingRequestEmailRows,
  bookingRequestEmailSubject,
  sendBookingRequestEmail,
} from './booking-request-email.ts';

const sample = {
  reference: 'BK-1042',
  firstName: 'Alex',
  lastName: 'Rivera',
  phone: '780-555-0142',
  email: 'alex.rivera@example.com',
  patientType: 'returning' as const,
  coverage: 'Private / Direct Billing',
  practitioner: 'Gunjan Soni',
  service: 'Initial Physical Therapy Assessment (60 min)',
  discipline: 'physiotherapy',
  preferredDate: '2026-12-29',
  preferredTime: '11:00 AM',
  notes: 'Self-booking request · Patient type: Returning',
  source: 'website',
};

describe('booking request email', () => {
  test('defaults the clinic inbox to aim2recover', () => {
    assert.equal(DEFAULT_BOOKING_NOTIFICATION_EMAIL, 'aim2recover@albertainjurymanagement.ca');
    assert.deepEqual(bookingNotificationRecipients(DEFAULT_BOOKING_NOTIFICATION_EMAIL), [
      'aim2recover@albertainjurymanagement.ca',
    ]);
  });

  test('builds the requested subject line', () => {
    assert.equal(
      bookingRequestEmailSubject(sample),
      'New Online Booking Request: Alex Rivera — Gunjan Soni (Tuesday, Dec 29, 2026 at 11:00 AM)',
    );
  });

  test('includes the front-desk booking fields', () => {
    const rows = Object.fromEntries(bookingRequestEmailRows(sample));
    assert.equal(rows['Confirmation reference'], 'BK-1042');
    assert.equal(rows['Patient name'], 'Alex Rivera');
    assert.equal(rows.Phone, '780-555-0142');
    assert.equal(rows.Email, 'alex.rivera@example.com');
    assert.equal(rows['New vs returning'], 'Returning patient');
    assert.equal(rows['Coverage / visit type'], 'Private / Direct Billing');
    assert.equal(rows.Practitioner, 'Gunjan Soni');
    assert.equal(rows.Service, 'Initial Physical Therapy Assessment (60 min)');
    assert.equal(rows.Discipline, 'Physiotherapy');
    assert.match(rows['Preferred date & time'], /11:00 AM/);
    assert.equal(rows.Source, 'website');
  });

  test('escapes HTML in the message body', () => {
    const html = bookingRequestEmailHtml({
      ...sample,
      notes: '<script>alert(1)</script>',
    });
    assert.equal(html.includes('<script>alert(1)</script>'), false);
    assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  });

  test('email delivery failure is returned instead of thrown', async () => {
    const result = await sendBookingRequestEmail(sample, async () => {
      throw new Error('CLINIC_SMTP_PASSWORD is not configured');
    });

    assert.equal(result.sent, false);
    assert.equal(result.recipient, 'aim2recover@albertainjurymanagement.ca');
    assert.match(result.error || '', /CLINIC_SMTP_PASSWORD is not configured/);
  });
});
