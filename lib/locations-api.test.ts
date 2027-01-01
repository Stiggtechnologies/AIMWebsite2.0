import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { fallbackPublicLocations, isMissingLocationsTable } from './locations-api.ts';

describe('public locations API fallback', () => {
  test('returns the Edmonton Main Hub with Monday to Saturday 8:00 AM to 8:00 PM', () => {
    const locations = fallbackPublicLocations();
    const mainHub = locations.find((location) => location.slug === 'edmonton-main-hub');
    assert.ok(mainHub);
    assert.equal(mainHub?.hours.monday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.tuesday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.wednesday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.thursday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.friday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.saturday, '8:00 AM – 8:00 PM');
    assert.equal(mainHub?.hours.sunday, 'Closed');
  });

  test('detects the missing locations table error from AIM OS', () => {
    assert.equal(
      isMissingLocationsTable({
        code: 'PGRST205',
        message: "Could not find the table 'public.locations' in the schema cache",
      }),
      true,
    );
    assert.equal(isMissingLocationsTable({ code: '42501', message: 'permission denied' }), false);
  });
});
