import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { AnandProfile } from '@/components/team/anand-profile';

export const metadata = buildMetadata({
  title: 'Persistent Pain Physiotherapy in Edmonton | Anand Jim John Sylem, PT',
  description:
    'Helping You Understand Your Pain, Build Confidence, and Improve Your Quality of Life. Are you living with persistent musculoskeletal pain that has not improved despite trying different treatments? Perhaps pain is affecting your sleep, work, mood, or ability to enjoy everyday activities.',
  path: '/persistent-pain-physiotherapy',
});

export default function Page() {
  return (
    <>
      <div className="bg-aim-navy py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-aim-teal">Alberta Injury Management · Edmonton</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">Persistent Pain Physiotherapy</h1>
          <p className="mt-4 text-lg text-gray-300">
            Helping You Understand Your Pain, Build Confidence, and Improve Your Quality of Life
          </p>
        </div>
      </div>
      <section className="py-14 sm:py-20">
        <AnandProfile headingLevel="h2" />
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
