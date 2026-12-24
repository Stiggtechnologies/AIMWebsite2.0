import { Suspense } from 'react';
import { BookingFlow } from '@/components/booking/booking-flow';

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F7F8] text-aim-slate">
          Loading booking…
        </div>
      }
    >
      <BookingFlow />
    </Suspense>
  );
}
