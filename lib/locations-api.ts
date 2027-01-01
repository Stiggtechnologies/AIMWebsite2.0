import { LOCATIONS } from './config.ts';

export type PublicLocationRecord = {
  id: string;
  slug: string;
  name: string;
  address: {
    line_1: string;
    city: string;
    province: string;
    postal_code: string;
    country: string;
  };
  phone: string;
  email: string;
  hours: Record<string, string>;
  services: string[];
  coordinates: { latitude: number; longitude: number } | null;
  is_active: boolean;
};

/** Canonical public locations used when the AIM OS database has no locations table. */
export function fallbackPublicLocations(): PublicLocationRecord[] {
  return LOCATIONS.filter((location) => location.is_active).map((location) => ({
    id: location.id,
    slug: location.slug,
    name: location.name,
    address: {
      line_1: location.address_line_1,
      city: location.city,
      province: location.province,
      postal_code: location.postal_code,
      country: location.country,
    },
    phone: location.phone,
    email: location.email,
    hours: Object.fromEntries(
      Object.entries(location.hours).filter((entry): entry is [string, string] => typeof entry[1] === 'string'),
    ),
    services: [...location.services],
    coordinates: {
      latitude: location.latitude,
      longitude: location.longitude,
    },
    is_active: location.is_active,
  }));
}

export function isMissingLocationsTable(error: { code?: string; message?: string } | null): boolean {
  if (!error) return false;
  return error.code === 'PGRST205' || Boolean(error.message?.includes("Could not find the table 'public.locations'"));
}
