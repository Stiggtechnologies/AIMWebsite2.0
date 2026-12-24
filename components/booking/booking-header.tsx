import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Phone } from 'lucide-react';
import { CENTRAL_PHONE_DISPLAY, CENTRAL_PHONE_TEL } from '@/lib/config';
import { BOOKING_HOURS_LABEL } from '@/lib/booking/schedule';

export function BookingHeader() {
  return (
    <header className="border-b border-aim-divider-gray/70 bg-white">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link href="/" className="flex min-w-0 items-center gap-3 rounded-md focus:outline-none focus:ring-2 focus:ring-aim-teal focus:ring-offset-2">
          <Image
            src="/aim-logo-28oct18-resized.jpg"
            alt="Alberta Injury Management"
            width={140}
            height={47}
            className="h-10 w-auto sm:h-12"
            priority
          />
          <div className="hidden min-w-0 sm:block">
            <p className="text-sm font-semibold text-aim-navy sm:text-base">Alberta Injury Management</p>
            <p className="text-xs text-aim-slate">Edmonton clinic booking</p>
          </div>
        </Link>
        <a
          href={`tel:${CENTRAL_PHONE_TEL}`}
          className="inline-flex h-11 min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-aim-navy/15 bg-aim-off-white px-3 text-sm font-semibold text-aim-navy hover:bg-aim-steel-blue"
        >
          <Phone className="h-4 w-4 text-aim-teal" aria-hidden="true" />
          <span className="sr-only">Call </span>
          {CENTRAL_PHONE_DISPLAY}
        </a>
      </div>
      <div className="border-t border-aim-divider-gray/50 bg-aim-off-white">
        <div className="mx-auto flex max-w-3xl flex-col gap-1 px-4 py-2.5 text-xs text-aim-slate sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:text-sm">
          <p className="font-medium text-aim-navy sm:hidden">Alberta Injury Management</p>
          <p className="flex items-start gap-1.5">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-aim-teal" aria-hidden="true" />
            <span>Unit #100, 4936 87 St NW, Edmonton</span>
          </p>
          <p>{BOOKING_HOURS_LABEL}</p>
        </div>
      </div>
    </header>
  );
}
