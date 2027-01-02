import { getServiceBySlug } from '@/lib/content/services';
import { ServicePage } from '@/components/blocks/service-page';
import { buildMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';

const SLUG = 'mva-rehabilitation';

export const metadata = buildMetadata({
  title: 'Motor Vehicle Accident Rehabilitation in Edmonton',
  description: 'Explore motor vehicle accident rehabilitation at Alberta Injury Management in Edmonton. Contact the clinic to discuss assessment and current insurance requirements.',
  path: `/services/${SLUG}`,
});

export default function Page() {
  const service = getServiceBySlug(SLUG);
  if (!service) return notFound();
  return <ServicePage service={service} />;
}
