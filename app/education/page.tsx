import { EducationLanding } from '@/components/education/education-landing';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Community Talks and Workforce Education',
  description:
    'Free monthly physiotherapy education talks, ungated recovery guides, and Edmonton employer workforce briefings from Alberta Injury Management. General education only; clinical assessment is booked separately.',
  path: '/education',
});

export default function EducationPage() {
  return <EducationLanding />;
}
