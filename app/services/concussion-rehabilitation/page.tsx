import { getServiceBySlug } from '@/lib/content/services';
import { ServicePage } from '@/components/blocks/service-page';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';

const SLUG = 'concussion-rehabilitation';

export const metadata = buildMetadata({
  title: 'Concussion Rehabilitation in Edmonton',
  description: 'Learn about concussion rehabilitation at Alberta Injury Management in Edmonton and contact the clinic to discuss assessment and appointment options.',
  path: `/services/${SLUG}`,
});

export default function Page() {
  const service = getServiceBySlug(SLUG);
  if (!service) return notFound();
  return <ServicePage service={{ ...service, name: 'Concussion Rehabilitation in Edmonton' }} />;
}
