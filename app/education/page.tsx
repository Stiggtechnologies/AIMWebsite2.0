import { Suspense } from 'react';
import { EducationLanding } from '@/components/education/education-landing';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Patient and Workforce Education',
  description:
    'Free monthly physiotherapy education sessions, recovery guides, and Edmonton employer workforce briefings from Alberta Injury Management. General education only; clinical assessment is booked separately.',
  path: '/education',
});

export default function EducationPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[50vh] items-center justify-center bg-[#F4F7F8] text-aim-slate">
          Loading education…
        </div>
      }
    >
      <EducationLanding />
    </Suspense>
  );
}
