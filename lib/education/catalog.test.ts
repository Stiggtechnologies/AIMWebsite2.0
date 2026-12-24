import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { FREE_SESSIONS, sessionFormats } from './catalog.ts';
import { ANAND_SYLEM_CREDENTIALS, HERCULES_GRANT_CREDENTIALS, SAMOYA_COPELAND_CREDENTIALS } from './copy.ts';
import { mapLiveEducationSessions } from './load-sessions.ts';

describe('education session catalog', () => {
  test('falls back to seeded AIMOS Q1 2027 community talks', () => {
    assert.deepEqual(
      FREE_SESSIONS.map((session) => [session.isoDate, session.presenter, session.title]),
      [
        ['2027-01-14', HERCULES_GRANT_CREDENTIALS, 'Free Community Talk: Understanding Back Pain'],
        ['2027-01-28', SAMOYA_COPELAND_CREDENTIALS, 'Free Community Talk: Desk Neck and Headache'],
        ['2027-03-18', ANAND_SYLEM_CREDENTIALS, 'Free Community Talk: Understanding Back Pain'],
      ],
    );
    assert.equal(sessionFormats(FREE_SESSIONS[2]).includes('in_clinic'), false);
  });

  test('maps live B2C sessions and ignores corporate workshops', () => {
    const sessions = mapLiveEducationSessions([
      {
        id: 'live-back',
        title: 'Free Community Talk: Understanding Back Pain',
        instructor_name: HERCULES_GRANT_CREDENTIALS,
        session_date: '2027-01-14',
        start_time: '18:30:00',
        end_time: '19:30:00',
        format: 'hybrid',
        status: 'scheduled',
        education_programs: { slug: 'b2c-free-back-talk', track: 'b2c', rung: 1, active: true },
      },
      {
        id: 'live-corporate',
        title: 'Free Lunch-and-Learn: Safer Work Movement',
        instructor_name: SAMOYA_COPELAND_CREDENTIALS,
        session_date: '2027-02-18',
        start_time: '12:00:00',
        end_time: '12:45:00',
        format: 'onsite_corporate',
        status: 'scheduled',
        education_programs: { slug: 'b2b-free-lunch-learn', track: 'b2b', rung: 1, active: true },
      },
    ]);
    assert.equal(sessions.length, 1);
    assert.equal(sessions[0].aimosSessionId, 'live-back');
    assert.equal(sessions[0].isoDate, '2027-01-14');
  });
});
