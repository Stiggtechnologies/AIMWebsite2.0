import type { Metadata } from 'next';
import type { BlogPost } from '@/lib/content/blog';
import type { Webinar, WebinarVideo } from '@/lib/content/webinars';

const SITE_URL = 'https://aimphysiotherapy.ca';
const SITE_NAME = 'Alberta Injury Management';

export function buildMetadata(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  return {
    title: `${opts.title} | ${SITE_NAME}`,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      locale: 'en_CA',
      url,
      siteName: SITE_NAME,
      title: opts.title,
      description: opts.description,
      images: opts.image ? [{ url: opts.image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: opts.title,
      description: opts.description,
    },
  };
}

export function medicalBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalBusiness',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    areaServed: { '@type': 'AdministrativeArea', name: 'Alberta, Canada' },
    medicalSpecialty: [
      'PhysicalTherapy',
      'SportsMedicine',
      'Rehabilitation',
    ],
    priceRange: '$$',
    telephone: '+1-780-250-8188',
  };
}

export function localBusinessSchema(loc: {
  name: string;
  slug: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  phone: string;
  latitude?: number;
  longitude?: number;
  openingHours?: string[];
  amenityFeature?: Array<{ name: string; value: boolean }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Physiotherapy',
    name: loc.name,
    url: `${SITE_URL}/locations/${loc.slug}`,
    telephone: loc.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.streetAddress,
      addressLocality: loc.city,
      addressRegion: loc.region,
      postalCode: loc.postalCode,
      addressCountry: 'CA',
    },
    ...(loc.latitude && loc.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: loc.latitude, longitude: loc.longitude } }
      : {}),
    ...(loc.openingHours ? { openingHoursSpecification: loc.openingHours } : {}),
    ...(loc.amenityFeature
      ? {
          amenityFeature: loc.amenityFeature.map((feature) => ({
            '@type': 'LocationFeatureSpecification',
            name: feature.name,
            value: feature.value,
          })),
        }
      : {}),
  };
}

export function medicalClinicSchema(loc: {
  name: string;
  streetAddress: string;
  city: string;
  region: string;
  postalCode: string;
  phone: string;
  email?: string;
  url?: string;
  latitude?: number;
  longitude?: number;
  amenityFeature?: Array<{ name: string; value: boolean }>;
  openingHoursSpecification?: ReadonlyArray<{
    '@type': string;
    dayOfWeek: readonly string[] | string;
    opens: string;
    closes: string;
  }>;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name: loc.name,
    url: loc.url ?? SITE_URL,
    telephone: loc.phone,
    ...(loc.email ? { email: loc.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: loc.streetAddress,
      addressLocality: loc.city,
      addressRegion: loc.region,
      postalCode: loc.postalCode,
      addressCountry: 'CA',
    },
    ...(loc.latitude && loc.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: loc.latitude, longitude: loc.longitude } }
      : {}),
    ...(loc.openingHoursSpecification
      ? { openingHoursSpecification: loc.openingHoursSpecification }
      : {}),
    ...(loc.amenityFeature
      ? {
          amenityFeature: loc.amenityFeature.map((feature) => ({
            '@type': 'LocationFeatureSpecification',
            name: feature.name,
            value: feature.value,
          })),
        }
      : {}),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function blogPostingSchema(post: BlogPost) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    dateModified: post.lastUpdated,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: 'AIM Physiotherapy' },
    mainEntityOfPage: `${SITE_URL}/resources/${post.slug}`,
  };
}

export function videoObjectSchema(webinar: Webinar, video: WebinarVideo) {
  return {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: webinar.title,
    description: webinar.description,
    thumbnailUrl: video.thumbnailUrl,
    uploadDate: video.uploadDate,
    duration: video.duration,
    embedUrl: video.embedUrl,
    publisher: { '@type': 'Organization', name: 'AIM Physiotherapy' },
    ...(video.transcriptUrl ? { transcript: video.transcriptUrl } : {}),
  };
}

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
