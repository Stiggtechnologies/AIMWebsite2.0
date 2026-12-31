import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CENTRAL_PHONE_DISPLAY, CENTRAL_PHONE_TEL } from '@/lib/config';

export const metadata = {
  title: 'AIM Performance West – Location Information | Alberta Injury Management',
  description: 'Contact AIM for current West Edmonton location information. Online requests currently route to Centre 87.',
  robots: { index: false, follow: true },
};

export default function EdmontonWestLocationPage() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold text-aim-navy">AIM Performance West</h1>
      <p className="mt-6 leading-relaxed text-aim-slate">
        Online appointment requests are currently offered at our Edmonton Main Hub (Centre 87).
        Please contact our clinic to confirm current location and service availability before travelling.
      </p>
      <p className="mt-4 text-aim-slate">Main Hub: Unit 100, 4936 87 Street NW, Edmonton.</p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Button asChild><Link href="/locations/edmonton-main-hub">View Main Hub</Link></Button>
        <Button asChild variant="outline"><a href={`tel:${CENTRAL_PHONE_TEL}`}>{CENTRAL_PHONE_DISPLAY}</a></Button>
      </div>
    </section>
  );
}
