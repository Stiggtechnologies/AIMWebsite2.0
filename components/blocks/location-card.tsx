import Link from 'next/link';
import { MapPin, Clock, ArrowRight, Car } from 'lucide-react';
import type { Location } from '@/lib/content/locations';

export function LocationCard({ location }: { location: Location }) {
  const isOpen = location.status === 'open';
  const isComingSoon = location.status === 'coming-soon';
  return (
    <article className="flex h-full flex-col rounded-2xl border border-aim-divider-gray/50 bg-white p-6 transition hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${
          isOpen
            ? 'bg-emerald-50 text-emerald-700'
            : isComingSoon
              ? 'bg-amber-50 text-amber-700'
              : 'bg-aim-off-white text-aim-slate'
        }`}>
          {isOpen ? 'Open Now' : isComingSoon ? 'Coming Soon' : 'Not Yet Open'}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-aim-navy">{location.name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-aim-slate/80">{location.shortDescriptor}</p>
      <div className="mt-5 space-y-2.5 text-sm text-aim-slate">
        <div className="flex items-start gap-2.5">
          <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-aim-teal" />
          <span>{location.area}</span>
        </div>
        {isOpen && location.hours.Monday && (
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-aim-teal" />
            <span>
              {location.hours.Saturday &&
              location.hours.Saturday !== 'Closed' &&
              location.hours.Saturday === location.hours.Monday
                ? `Mon–Sat ${location.hours.Monday}`
                : `Mon–Fri ${location.hours.Monday}`}
              {location.hours.Saturday &&
              location.hours.Saturday !== 'Closed' &&
              location.hours.Saturday !== location.hours.Monday
                ? ` · Sat ${location.hours.Saturday}`
                : ''}
            </span>
          </div>
        )}
        {isOpen && location.parking && (
          <div className="flex items-start gap-2.5">
            <Car className="mt-0.5 h-4 w-4 flex-shrink-0 text-aim-teal" />
            <span>{location.parking}</span>
          </div>
        )}
        {isComingSoon && location.opening && (
          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 flex-shrink-0 text-aim-teal" />
            <span>Opening {location.opening}</span>
          </div>
        )}
      </div>
      <div className="mt-6 flex-1" />
      <div className="flex flex-wrap gap-3 pt-2">
        <Link
          href={`/locations/${location.slug}`}
          className="inline-flex items-center gap-1.5 rounded-xl border border-aim-navy/15 bg-aim-off-white px-4 py-2 text-sm font-semibold text-aim-navy transition hover:bg-aim-navy/5"
        >
          View clinic <ArrowRight className="h-3.5 w-3.5" />
        </Link>
        {isOpen && (
          <Link
            href={`/book?location=${location.slug}`}
            className="inline-flex items-center rounded-xl bg-aim-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-aim-teal/90"
          >
            Book now
          </Link>
        )}
        {isComingSoon && (
          <Link
            href={`/contact?interest=waitlist-${location.slug}`}
            className="inline-flex items-center rounded-xl bg-aim-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-aim-teal/90"
          >
            Join waitlist
          </Link>
        )}
      </div>
    </article>
  );
}
