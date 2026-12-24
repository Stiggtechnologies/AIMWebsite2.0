import { Suspense } from 'react';
import { BookingFlow } from '@/components/booking/booking-flow';
import { loadBookingCatalog } from '@/lib/booking/load-catalog';

export const revalidate = 60;

export default async function BookPage() {
  const catalog = await loadBookingCatalog();

  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7F8] text-aim-slate">
          Loading booking…
        </div>
      }
    >
      <BookingFlow practitioners={catalog.practitioners} services={catalog.services} />
    </Suspense>
  );
}
