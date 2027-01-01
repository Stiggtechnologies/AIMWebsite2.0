import { supabase } from '@/lib/supabase';
import type { SiteReview } from '@/lib/content/reviews';
import {
  filterCatalogReviews,
  isMissingReviewsTable,
  type ReviewQuery,
} from '@/lib/reviews-catalog';

export type { ReviewQuery };
export { filterCatalogReviews, isMissingReviewsTable };

export async function loadSiteReviews(query: ReviewQuery = {}): Promise<SiteReview[]> {
  const limit = query.limit && query.limit > 0 ? query.limit : 10;

  try {
    let dbQuery = supabase
      .from('reviews')
      .select('*')
      .order('published_at', { ascending: false })
      .limit(limit);

    if (query.serviceTag) dbQuery = dbQuery.contains('service_tags', [query.serviceTag]);
    if (query.personaTag) dbQuery = dbQuery.contains('persona_tags', [query.personaTag]);
    if (query.featured) dbQuery = dbQuery.eq('is_featured', true);
    if (query.transparency) dbQuery = dbQuery.eq('show_in_transparency', true);
    if (typeof query.rating === 'number') dbQuery = dbQuery.eq('rating', query.rating);

    const { data, error } = await dbQuery;
    if (!error) return (data || []) as SiteReview[];

    console.error('Error fetching reviews:', error);
    return filterCatalogReviews({ ...query, limit });
  } catch (error) {
    console.error('Reviews lookup failed:', error);
    return filterCatalogReviews({ ...query, limit });
  }
}
