import type { MetadataRoute } from 'next';
import { services } from '@/lib/content/services';
import { conditions } from '@/lib/content/conditions';
import { blogPosts } from '@/lib/content/blog';
import { webinars } from '@/lib/content/webinars';

const BASE = 'https://aimphysiotherapy.ca';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    '',
    '/about',
    '/our-team',
    '/persistent-pain-physiotherapy',
    '/services',
    '/locations',
    '/conditions',
    '/programs',
    '/programs/wcb',
    '/programs/mva',
    '/programs/athletic',
    '/programs/senior',
    '/get-care',
    '/insurers',
    '/ai-disclosure',
    '/for-patients',
    '/for-patients/what-to-expect',
    '/for-patients/direct-billing',
    '/for-patients/wcb-claims',
    '/for-patients/motor-vehicle-accidents',
    '/for-patients/faq',
    '/for-patients/new-patient-information',
    '/for-employers',
    '/for-referrers',
    '/for-lawyers',
    '/partnerships',
    '/careers',
    '/contact',
    '/book',
    '/education',
    '/resources',
    '/privacy',
    '/terms-of-use',
    '/data-deletion',
    '/accessibility',
  ].map((p) => ({
    url: `${BASE}${p}`,
    changeFrequency: 'weekly' as const,
    priority: p === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${BASE}/services/${s.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }));

  // Service pages that exist as static routes under app/services/ but are not
  // entries in the services data module (so the map above misses them).
  const routeOnlyServicePages = [
    'functional-capacity-evaluations',
    'performance-rehabilitation',
    'return-to-work',
    'work-conditioning',
    'work-hardening',
  ].map((slug) => ({
    url: `${BASE}/services/${slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }));

  const conditionRoutes = conditions.map((c) => ({
    url: `${BASE}/conditions/${c.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  // Include only the verified operating site; future locations require
  // affirmative launch evidence before indexing.
  const locationRoutes = ['edmonton-main-hub'].map(slug => ({
    url: `${BASE}/locations/${slug}`,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const resourceRoutes = blogPosts.map((p) => ({
    url: `${BASE}/resources/${p.slug}`,
    lastModified: new Date(p.lastUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  const webinarIndexRoute = {
    url: `${BASE}/resources/webinars`,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  };

  const webinarRoutes = webinars.filter(w => w.status === 'published').map((w) => ({
    url: `${BASE}/resources/webinars/${w.slug}`,
    lastModified: new Date(w.lastUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  const routes = [
    ...staticRoutes,
    ...serviceRoutes,
    ...routeOnlyServicePages,
    ...conditionRoutes,
    ...locationRoutes,
    ...resourceRoutes,
    webinarIndexRoute,
    ...webinarRoutes,
  ];
  return Array.from(new Map(routes.map(route => [route.url, route])).values());
}
