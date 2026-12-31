import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import {
  BOOKING_PRACTITIONERS,
  BOOKING_SERVICES,
  disciplineFromServiceSlug,
  groupServicesForDisplay,
  practitionersForService,
  servicesForPractitioner,
  splitFullName,
} from './catalog.ts';

describe('booking catalog', () => {
  test('lists the bookable practitioners and excludes chiropractic', () => {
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
    assert.equal(kimoya?.active, true);
    assert.equal(kimoya?.acceptingNewClients, true);
    assert.deepEqual(kimoya?.serviceIds, ['pelvic-health']);
    assert.deepEqual(
      BOOKING_PRACTITIONERS.filter((person) => person.active !== false && person.acceptingNewClients !== false).map((person) => person.id),
      [
        'gunjan-soni',
        'anand-jim-john-sylem',
        'samoya-copeland',
        'kimoya-goslin',
        'carla-clacken',
        'annice-pappu',
      ],
    );
    assert.equal(BOOKING_SERVICES.some((service) => service.discipline as string === 'chiropractic'), false);
  });

  test('each practitioner has the verified service list', () => {
    const names = (id: string) => {
      const person = BOOKING_PRACTITIONERS.find((item) => item.id === id)!;
      return servicesForPractitioner(person).map((service) => `${service.name} (${service.durationMin})`);
    };
    assert.deepEqual(names('gunjan-soni'), [
      'Initial Physical Therapy Assessment (60)',
      'Physical Therapy Follow-Up (30)',
      'Intramuscular Stimulation (IMS) / Dry Needling (45)',
      'Concussion Rehabilitation (60)',
      'Sports / Workers\' Compensation Board (WCB) / Motor Vehicle Accident (MVA) Rehab (60)',
    ]);
    assert.equal(names('anand-jim-john-sylem').length, 7);
    assert.equal(names('samoya-copeland').includes('Shockwave Therapy (30)'), true);
    assert.deepEqual(names('kimoya-goslin'), ['Pelvic Health Physiotherapy (60)']);
    assert.equal(names('carla-clacken').includes('Cupping Therapy (45)'), true);
    assert.equal(names('annice-pappu').includes('Footmaxx Gait & Foot Scanning (30)'), true);
  });

  test('every practitioner service id exists in the catalog', () => {
    for (const person of BOOKING_PRACTITIONERS) {
      const services = servicesForPractitioner(person);
      assert.equal(services.length, person.serviceIds.length, person.id);
    }
  });

  test('multi-duration massage services group into scannable rows', () => {
    const carla = BOOKING_PRACTITIONERS.find((person) => person.id === 'carla-clacken')!;
    const groups = groupServicesForDisplay(servicesForPractitioner(carla));
    assert.deepEqual(groups.map((group) => group.name), [
      'Therapeutic Massage',
      'Deep Tissue Massage',
      'Hot Stone Massage',
      'Cupping Therapy',
      'Pre / Post-Natal Massage',
    ]);
    assert.deepEqual(groups[0].services.map((service) => service.durationMin), [30, 45, 60, 75, 90]);
  });

  test('existing ?service= slugs still resolve to a discipline', () => {
    assert.equal(disciplineFromServiceSlug('physiotherapy'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('chronic-pain-rehabilitation'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('persistent-pain-physiotherapy'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('massage-therapy'), 'massage');
    assert.equal(disciplineFromServiceSlug('manual-osteopathy'), 'osteopathy');
    assert.equal(disciplineFromServiceSlug('pelvic-floor-physiotherapy'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('concussion-rehabilitation'), 'physiotherapy');
    assert.equal(disciplineFromServiceSlug('orthotics'), 'osteopathy');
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
