import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { AnandProfile } from '@/components/team/anand-profile';

export const metadata = buildMetadata({
  title: 'Persistent Pain Physiotherapy in Edmonton | Anand Jim John Sylem, PT',
  description:
    'Persistent pain physiotherapy in Edmonton with Anand Jim John Sylem, PT, following the principles of Cognitive Functional Therapy (CFT). Book a Persistent Pain Physiotherapy Assessment at Alberta Injury Management.',
  path: '/persistent-pain-physiotherapy',
});

export default function Page() {
  return (
    <>
      <div className="bg-aim-navy py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-teal">Alberta Injury Management · Edmonton</p>
          <p className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Persistent Pain Physiotherapy</p>
          <p className="mt-4 text-lg text-gray-300">
            Individualized care for persistent musculoskeletal pain, built around your experience, your movement, and your goals.
          </p>
        </div>
      </div>
      <section className="py-14 sm:py-20">
        <AnandProfile headingLevel="h1" />
        <div className="mx-auto mt-10 max-w-3xl px-6 text-aim-slate lg:px-8">
          <p>
            Learn more about our{' '}
            <Link href="/services/chronic-pain-rehabilitation" className="font-semibold text-aim-navy underline">
              chronic pain rehabilitation
            </Link>{' '}
            services, or ask our team about{' '}
            <Link href="/services/direct-billing" className="font-semibold text-aim-navy underline">
              direct billing
            </Link>
            .
          </p>
        </div>
      </section>
    </>
  );
}
