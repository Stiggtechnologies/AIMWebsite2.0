import { Suspense } from 'react';
import Link from 'next/link';
import { BookingFlow } from '@/components/booking/booking-flow';
import { BookingHeader } from '@/components/booking/booking-header';
import { loadBookingCatalog } from '@/lib/booking/load-catalog';
import { CENTRAL_PHONE_DISPLAY, CENTRAL_PHONE_TEL } from '@/lib/config';
import { PRACTICE_PERFECT_PORTAL_URL } from '@/lib/booking/catalog';

export const revalidate = 60;

export default async function BookPage({ searchParams }: { searchParams?: { service?: string } }) {
  const catalog = await loadBookingCatalog();
  const requestedService = typeof searchParams?.service === 'string' ? searchParams.service : '';
  const hasRequestedService = !requestedService
    || catalog.services.some(service => service.siteSlugs.includes(requestedService));

  if (!catalog.practitioners.length || !hasRequestedService) {
    return (
      <div className="min-h-screen bg-[#F4F7F8] text-aim-slate">
        <BookingHeader />
        <section className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
          <h1 className="text-2xl font-semibold text-aim-navy">Request an appointment</h1>
          <p className="mt-4 leading-relaxed">
            Our clinic team will confirm current service and practitioner availability before scheduling.
            Please contact the Edmonton Main Hub (Centre 87).
          </p>
          <p className="mt-3">Unit 100, 4936 87 Street NW, Edmonton.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a className="rounded-lg bg-aim-teal px-4 py-3 font-semibold text-white" href={`tel:${CENTRAL_PHONE_TEL}`}>Call {CENTRAL_PHONE_DISPLAY}</a>
            <Link className="rounded-lg border border-aim-navy px-4 py-3 font-semibold text-aim-navy" href="/contact">Request a callback</Link>
          </div>
          <p className="mt-6 text-sm">Returning patient with a Practice Perfect login? <a className="underline" href={PRACTICE_PERFECT_PORTAL_URL}>Open the existing patient portal.</a></p>
          <p className="mt-3 text-sm">For your privacy, please do not submit medical details through public messaging.</p>
        </section>
      </div>
    );
  }

  return (
    <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-aim-slate text-white">Loading booking…</div>}>
      <BookingFlow practitioners={catalog.practitioners} services={catalog.services} />
    </Suspense>
  );
}
