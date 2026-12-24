import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { FREE_SESSIONS } from './catalog.ts';
import { buildSessionIcs } from './ics.ts';

describe('education calendar files', () => {
  test('builds a downloadable ICS event for an in-clinic session', () => {
    const ics = buildSessionIcs({
      session: FREE_SESSIONS[0],
      format: 'in_clinic',
    });
    assert.match(ics, /BEGIN:VCALENDAR/);
    assert.match(ics, /BEGIN:VEVENT/);
    assert.match(ics, /Understanding Back Pain/);
    assert.match(ics, /Centre 87/);
    assert.match(ics, /DTSTART;TZID=America\/Edmonton:20270114T183000/);
    assert.match(ics, /DTEND;TZID=America\/Edmonton:20270114T193000/);
    assert.match(ics, /Hercules Grant\\, P\.T\.\\, BScPT\\, MEd\\, PhD/);
    assert.equal(ics.includes('Dr. Hercules'), false);
  });
});
