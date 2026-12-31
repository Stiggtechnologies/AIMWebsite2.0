import { Car, Accessibility, Bus, MapPin, Navigation } from 'lucide-react';
import {
  MAIN_HUB_FULL_ADDRESS,
  MAIN_HUB_GETTING_HERE,
} from '@/lib/content/getting-here';

export function GettingHere({
  compact = false,
}: {
  compact?: boolean;
}) {
  const info = MAIN_HUB_GETTING_HERE;

  return (
    <div
      id="getting-here"
      className={
        compact
          ? 'rounded-2xl border border-aim-divider-gray/50 bg-white p-6'
          : 'grid gap-6 lg:grid-cols-2'
      }
    >
      <div className={compact ? '' : 'rounded-2xl border border-aim-divider-gray/50 bg-white p-6'}>
        <h3 className="text-sm font-semibold uppercase tracking-wider text-aim-teal">
          {info.heading}
        </h3>
        <p className="mt-3 text-sm leading-6 text-aim-slate">
          {info.clinicName} is in {info.buildingName} at {MAIN_HUB_FULL_ADDRESS}.
        </p>
        <dl className="mt-5 space-y-4 text-sm text-aim-slate">
          <div className="flex items-start gap-3">
            <Car className="mt-0.5 h-5 w-5 flex-shrink-0 text-aim-navy" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-aim-navy">{info.parkingHeading}</dt>
              <dd className="mt-1 leading-6">{info.parkingBody}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Bus className="mt-0.5 h-5 w-5 flex-shrink-0 text-aim-navy" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-aim-navy">{info.transitHeading}</dt>
              <dd className="mt-1 leading-6">{info.transitBody}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Navigation className="mt-0.5 h-5 w-5 flex-shrink-0 text-aim-navy" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-aim-navy">{info.drivingHeading}</dt>
              <dd className="mt-1 leading-6">{info.drivingBody}</dd>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Accessibility className="mt-0.5 h-5 w-5 flex-shrink-0 text-aim-navy" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-aim-navy">{info.accessibilityHeading}</dt>
              <dd className="mt-1 leading-6">{info.accessibilityBody}</dd>
            </div>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={info.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-aim-teal px-4 py-2 text-sm font-semibold text-white transition hover:bg-aim-teal/90"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Get directions
          </a>
          <a
            href={info.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-aim-navy/15 bg-aim-off-white px-4 py-2 text-sm font-semibold text-aim-navy transition hover:bg-aim-navy/5"
          >
            Open map
          </a>
        </div>
      </div>
      {!compact && (
        <div className="overflow-hidden rounded-2xl border border-aim-divider-gray/50 bg-white">
          <iframe
            title="Map of Alberta Injury Management at Centre 87, Edmonton"
            src={info.osmEmbedUrl}
            className="h-72 w-full border-0 lg:h-full lg:min-h-[360px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      )}
    </div>
  );
}

export function GettingHereBookingNote() {
  return (
    <p className="mt-4 text-sm leading-6 text-aim-slate/80">
      {MAIN_HUB_GETTING_HERE.bookingLine}{' '}
      <a
        href={MAIN_HUB_GETTING_HERE.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-aim-teal underline-offset-2 hover:underline"
      >
        Get directions
      </a>
    </p>
  );
}
