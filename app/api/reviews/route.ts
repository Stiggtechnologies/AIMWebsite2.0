import { NextResponse } from 'next/server';
import { loadSiteReviews } from '@/lib/reviews';


export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10', 10);
    const reviews = await loadSiteReviews({
      serviceTag: searchParams.get('service'),
      personaTag: searchParams.get('persona'),
      featured: searchParams.get('featured') === 'true',
      transparency: searchParams.get('transparency') === 'true',
      limit: Number.isFinite(limit) ? limit : 10,
    });

    return NextResponse.json({
      reviews,
      count: reviews.length,
    });
  } catch (error) {
    console.error('Error in reviews API:', error);
    return NextResponse.json({
      reviews: [],
      count: 0,
    });
  }
}
