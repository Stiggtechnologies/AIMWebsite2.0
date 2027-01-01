import { SITE_REVIEWS, type SiteReview } from './content/reviews.ts';

export type ReviewQuery = {
  serviceTag?: string | null;
  personaTag?: string | null;
  featured?: boolean;
  transparency?: boolean;
  rating?: number;
  limit?: number;
};

export function isMissingReviewsTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return error.code === 'PGRST205' || Boolean(error.message?.includes("Could not find the table 'public.reviews'"));
}

export function filterCatalogReviews(query: ReviewQuery = {}, catalog: SiteReview[] = SITE_REVIEWS): SiteReview[] {
  const limit = query.limit && query.limit > 0 ? query.limit : 10;
  return catalog
    .filter((review) => {
      if (query.serviceTag && !review.service_tags.includes(query.serviceTag)) return false;
      if (query.personaTag && !review.persona_tags.includes(query.personaTag)) return false;
      if (query.featured && !review.is_featured) return false;
      if (query.transparency && !review.show_in_transparency) return false;
      if (typeof query.rating === 'number' && review.rating !== query.rating) return false;
      if (!query.transparency && review.show_in_transparency) return false;
      return true;
    })
    .sort((a, b) => b.published_at.localeCompare(a.published_at))
    .slice(0, limit);
}
