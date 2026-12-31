import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { MAIN_HUB_GETTING_HERE } from './getting-here.ts';

describe('Main Hub getting-here copy', () => {
  test('states free on-site parking and current ETS routes', () => {
    assert.match(MAIN_HUB_GETTING_HERE.parkingBody, /Free parking/);
    assert.match(MAIN_HUB_GETTING_HERE.parkingBody, /on-site surface lot/);
    assert.match(MAIN_HUB_GETTING_HERE.transitBody, /Edmonton Transit Service \(ETS\)/);
    assert.match(MAIN_HUB_GETTING_HERE.transitBody, /routes 6/);
    assert.match(MAIN_HUB_GETTING_HERE.transitBody, /507/);
    assert.match(MAIN_HUB_GETTING_HERE.transitBody, /87 Street and 51 Avenue/);
  });

  test('does not invent unverified parking rules or old route numbers', () => {
    const blob = JSON.stringify(MAIN_HUB_GETTING_HERE);
    assert.doesNotMatch(blob, /time limit/i);
    assert.doesNotMatch(blob, /75 parking/i);
    assert.doesNotMatch(blob, /75 stalls/i);
    assert.doesNotMatch(blob, /\broute 8\b/i);
    assert.doesNotMatch(blob, /street parking/i);
  });

  test('directions URL points at the clinic address', () => {
    assert.match(MAIN_HUB_GETTING_HERE.directionsUrl, /google\.com\/maps\/dir/);
    assert.match(
      decodeURIComponent(MAIN_HUB_GETTING_HERE.directionsUrl),
      /4936 87 Street NW/
    );
  });
});
