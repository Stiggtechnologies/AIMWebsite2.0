import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BOOKING_PRACTITIONERS } from './catalog.ts';
import { loadBookingCatalog, selectBookingCandidates, type CatalogEvidence } from './load-catalog.ts';

const now = new Date('2027-01-04T18:00:00Z');
const person = BOOKING_PRACTITIONERS.find(person => person.serviceIds.includes('initial-pt-assessment'))!;
function fixture(): CatalogEvidence {
  return {
    clinicId: 'fixture-clinic',
    providers: [{ clinic_id: 'fixture-clinic', id: 'fixture-provider', canonical_name: person.name, employment_status: 'active' }],
    services: [{ clinic_id: 'fixture-clinic', service_code: 'PT INIT 1', service_name: 'Synthetic assessment', active: true, required_minutes: 45, duration_verified: true }],
    competencies: [{ clinic_id: 'fixture-clinic', pp_provider_id: 'fixture-provider', service_code: 'PT INIT 1', competency_level: 'certified', verification_status: 'manager_verified', verified_at: '2026-12-01T00:00:00Z', effective_from: '2026-12-01', effective_to: null, accepting_new_clients: true }],
  };
}
const candidates = (evidence: CatalogEvidence) => selectBookingCandidates(evidence, undefined, now);
const allow = async () => ({ allowed: true, required_minutes: 45 });

test('exact clinic/provider/service mapping uses verified duration and requires guardrail', async () => {
  const matches = candidates(fixture());
  assert.equal(matches.length, 1);
  assert.equal(matches[0].service.durationMin, 45);
  assert.equal(matches[0].serviceCode, 'PT INIT 1');
  const catalog = await loadBookingCatalog(async () => fixture(), allow, now);
  assert.equal(catalog.practitioners.length, 1);
  assert.deepEqual(catalog.practitioners[0].serviceIds, ['initial-pt-assessment']);
  assert.equal(catalog.services[0].durationMin, 45);
});
test('empty evidence, missing verifier, rejecting read or guard denied return no named offerings', async () => {
  for (const catalog of [
    await loadBookingCatalog(async () => ({ clinicId: 'fixture-clinic', providers: [], services: [], competencies: [] }), allow, now),
    await loadBookingCatalog(async () => fixture(), undefined, now),
    await loadBookingCatalog(async () => { throw new Error('synthetic read failure'); }, allow, now),
    await loadBookingCatalog(async () => fixture(), async () => null, now),
    await loadBookingCatalog(async () => fixture(), async () => ({ allowed: false, required_minutes: 45 }), now),
    await loadBookingCatalog(async () => fixture(), async () => ({ allowed: true, required_minutes: 60 }), now),
  ]) {
    assert.deepEqual(catalog.practitioners, []);
    assert.deepEqual(catalog.services, []);
  }
});
test('competency must be certified, accepting and verified in the effective window', () => {
  const changes = [
    { accepting_new_clients: false }, { competency_level: 'supervised' }, { competency_level: 'not_offered' },
    { verification_status: 'derived' }, { verification_status: 'disputed' }, { verified_at: null },
    { verified_at: '2028-01-01T00:00:00Z' }, { effective_to: '2027-01-03' }, { effective_from: '2027-01-05' },
    { clinic_id: 'other-clinic' }, { pp_provider_id: 'other-provider' }, { service_code: 'unknown' },
  ];
  for (const change of changes) {
    const evidence = fixture();
    Object.assign(evidence.competencies[0], change);
    assert.deepEqual(candidates(evidence), [], JSON.stringify(change));
  }
});
test('no short-name, inactive, cross-clinic or ambiguous provider and no unverified duration', () => {
  for (const change of [{ canonical_name: person.name.split(' ')[0] }, { employment_status: 'inactive' }, { clinic_id: 'other-clinic' }]) {
    const evidence = fixture();
    Object.assign(evidence.providers[0], change);
    assert.deepEqual(candidates(evidence), []);
  }
  for (const change of [{ duration_verified: false }, { active: false }, { required_minutes: 0 }, { required_minutes: null }, { clinic_id: 'other-clinic' }]) {
    const evidence = fixture();
    Object.assign(evidence.services[0], change);
    assert.deepEqual(candidates(evidence), []);
  }
  for (const key of ['providers', 'services', 'competencies'] as const) {
    const evidence = fixture();
    evidence[key].push({ ...evidence[key][0] });
    assert.deepEqual(candidates(evidence), []);
  }
});
test('unmapped offerings including combined payer services are not invented', () => {
  const evidence = fixture();
  evidence.services[0].service_code = 'WCB';
  evidence.competencies[0].service_code = 'WCB';
  assert.deepEqual(candidates(evidence), []);
});
