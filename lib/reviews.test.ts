import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { SITE_REVIEWS } from './content/reviews.ts';
import { filterCatalogReviews, isMissingReviewsTable } from './reviews-catalog.ts';

describe('site review catalog fallback', () => {
  test('uses only curated catalog reviews and does not invent extras', () => {
    const reviews = filterCatalogReviews({ limit: 50 });
    assert.equal(reviews.length, SITE_REVIEWS.filter((review) => !review.show_in_transparency).length);
    assert.equal(reviews.some((review) => review.reviewer_name === 'Troy Stewart'), true);
    assert.equal(reviews.some((review) => review.show_in_transparency), false);
  });

  test('featured fallback returns the catalog featured reviews', () => {
    const reviews = filterCatalogReviews({ featured: true, limit: 2 });
    assert.deepEqual(reviews.map((review) => review.reviewer_name), ['Troy Stewart', 'Noah Cluney']);
  });

  test('detects the missing reviews table error from AIM OS', () => {
    assert.equal(
      isMissingReviewsTable({
        code: 'PGRST205',
        message: "Could not find the table 'public.reviews' in the schema cache",
      }),
      true,
    );
  });
});
