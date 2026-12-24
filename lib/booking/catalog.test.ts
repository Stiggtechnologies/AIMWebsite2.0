import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKING_PRACTITIONERS,
  BOOKING_SERVICES,
  disciplineFromServiceSlug,
  practitionersForService,
  servicesForPractitioner,
  splitFullName,
} from './catalog.ts';

describe('booking catalog', () => {
  test('lists the six active practitioners and excludes chiropractic', () => {
    const ids = BOOKING_PRACTITIONERS.map((person) => person.id);
    assert.deepEqual(ids, [
      'gunjan-soni',
      'anand-jim-john-sylem',
      'samoya-copeland',
      'kimoya-goslin',
      'carla-clacken',
      'annice-pappu',
    ]);
    const kimoya = BOOKING_PRACTITIONERS.find((person) => person.id === 'kimoya-goslin');
    assert.equal(kimoya?.initials, 'KG');
    assert.equal(kimoya?.photo, '/team/kimoya-goslin.jpg');
    assert.equal(kimoya?.photoReady, false);
    assert.deepEqual(kimoya?.serviceIds, [
      'initial-pt-assessment',
      'pt-follow-up',
      'ims-pt',
      'pelvic-health',
    ]);
    assert.equal(BOOKING_SERVICES.some((service) => service.discipline as string === 'chiropractic'), false);
  });

  test('every practitioner service id exists in the catalog', () => {
    for (const person of BOOKING_PRACTITIONERS) {
      const services = servicesForPractitioner(person);
      assert.equal(services.length, person.serviceIds.length, person.id);
    }
  });

  test('existing ?service= slugs still resolve to a discipline', () => {
    assert.equal(disciplineFromServiceSlug('physiotherapy'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('chronic-pain-rehabilitation'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('massage-therapy'), 'massage');
    assert.equal(disciplineFromServiceSlug('manual-osteopathy'), 'osteopathy');
    assert.equal(disciplineFromServiceSlug('pelvic-floor-physiotherapy'), 'physiotherapy');
  });

  test('chronic pain services stay with Jim', () => {
    const people = practitionersForService('chronic-pain-rehab').map((person) => person.id);
    assert.deepEqual(people, ['anand-jim-john-sylem']);
  });

  test('pelvic health is offered by Samoya and Kimoya', () => {
    const people = practitionersForService('pelvic-health').map((person) => person.id);
    assert.deepEqual(people, ['samoya-copeland', 'kimoya-goslin']);
  });

  test('splitFullName keeps multi-part first names', () => {
    assert.deepEqual(splitFullName('Anand Jim John Sylem'), {
      first_name: 'Anand Jim John',
      last_name: 'Sylem',
    });
  });
});
