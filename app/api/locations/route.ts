import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';
import { fallbackPublicLocations, isMissingLocationsTable } from '@/lib/locations-api';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { data, error } = await supabase
      .from('locations')
      .select('*')
      .eq('is_active', true)
      .order('name');

    if (error) {
      console.error('Error fetching locations:', error);
      if (isMissingLocationsTable(error) || !data) {
        return NextResponse.json({ locations: fallbackPublicLocations(), source: 'catalog' });
      }
      return NextResponse.json(
        { error: 'Failed to fetch locations' },
        { status: 500 }
      );
    }

    if (!data?.length) {
      return NextResponse.json({ locations: fallbackPublicLocations(), source: 'catalog' });
    }

    return NextResponse.json({ locations: data, source: 'database' });
  } catch (error) {
    console.error('Locations API error:', error);
    return NextResponse.json({ locations: fallbackPublicLocations(), source: 'catalog' });
  }
}
