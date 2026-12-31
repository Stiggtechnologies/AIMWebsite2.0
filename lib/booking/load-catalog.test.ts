import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { BOOKING_PRACTITIONERS } from './catalog.ts';
import { loadBookingCatalog, mergeCompetencyRows } from './load-catalog.ts';

describe('booking catalog loader', () => {
  test('falls back to the verified catalog when competency rows are empty', () => {
    const catalog = mergeCompetencyRows([]);
    assert.equal(catalog.source, 'catalog');
    assert.equal(catalog.practitioners.length, 6);
    assert.equal(catalog.practitioners.some((person) => person.id === 'kimoya-goslin'), true);
    assert.deepEqual(
      catalog.practitioners.find((person) => person.id === 'gunjan-soni')?.serviceIds,
      BOOKING_PRACTITIONERS.find((person) => person.id === 'gunjan-soni')?.serviceIds,
    );
  });

  test('overrides one practitioner and keeps catalog services for missing practitioners', () => {
    const catalog = mergeCompetencyRows([
      {
        practitioner_slug: 'samoya-copeland',
        service_id: 'pelvic-health',
        is_active: true,
        accepting_new_clients: true,
      },
    ]);
    assert.equal(catalog.source, 'supabase');
    assert.deepEqual(
      catalog.practitioners.find((person) => person.id === 'samoya-copeland')?.serviceIds,
      ['pelvic-health'],
    );
    assert.deepEqual(
      catalog.practitioners.find((person) => person.id === 'gunjan-soni')?.serviceIds,
      BOOKING_PRACTITIONERS.find((person) => person.id === 'gunjan-soni')?.serviceIds,
    );
  });

  test('hides a practitioner who is not accepting new clients', () => {
    const catalog = mergeCompetencyRows([
      {
        provider_slug: 'carla-clacken',
        service_name: 'Cupping Therapy',
        duration_min: 45,
        accepting_new_clients: false,
      },
    ]);
    assert.equal(catalog.practitioners.some((person) => person.id === 'carla-clacken'), false);
    assert.equal(catalog.practitioners.some((person) => person.id === 'annice-pappu'), true);
  });

  test('keeps Kimoya Goslin bookable for pelvic health', () => {
    const catalog = mergeCompetencyRows([
      {
        practitioner_slug: 'kimoya-goslin',
        service_id: 'pelvic-health',
        is_active: true,
        accepting_new_clients: true,
      },
    ]);
    assert.deepEqual(
      catalog.practitioners.find((person) => person.id === 'kimoya-goslin')?.serviceIds,
      ['pelvic-health'],
    );
    assert.equal(catalog.practitioners.some((person) => person.id === 'samoya-copeland'), true);
  });

  test('unreachable Supabase falls back to the catalog', async () => {
    const catalog = await loadBookingCatalog(async () => {
      throw new Error('network down');
    });
    assert.equal(catalog.source, 'catalog');
    assert.equal(catalog.practitioners.length, 6);
    assert.equal(catalog.practitioners.some((person) => person.id === 'kimoya-goslin'), true);
  });
});
