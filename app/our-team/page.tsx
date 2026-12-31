import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { STAFF, StaffProfile } from '@/components/team/staff';

export const metadata = buildMetadata({
  title: 'Meet Our Team | Physiotherapists in Edmonton',
  description:
    'Meet the Alberta Injury Management team at Centre 87 in Edmonton: physiotherapists Anand Jim John Sylem, PT, Gunjan Soni, PT, Samoya Copeland, PT and Kimoya Goslin, PT, registered massage therapist Carla Clacken, and clinic manager and manual osteopathic therapist Annice Pappu.',
  path: '/our-team',
});

export default function Page() {
  return (
    <>
      <div className="bg-aim-navy py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Meet Our Team</h1>
          <p className="mt-4 text-lg text-gray-300">
            The people you will work with at Alberta Injury Management, Centre 87 in Edmonton.
          </p>
        </div>
      </div>
      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-6 lg:px-8">
          {STAFF.map((m) => (
            <StaffProfile key={m.slug} member={m} />
          ))}
          <p className="text-sm text-aim-slate">
            Only registered members of the College of Physiotherapists of Alberta use the title physiotherapist or PT. You can{' '}
            <a href="https://www.cpta.ab.ca/for-the-public/verify-a-physiotherapist/" className="underline" rel="noopener" target="_blank">
              verify a physiotherapist
            </a>{' '}
            on the College register. Read more{' '}
            <Link href="/about" className="underline">about AIM</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
