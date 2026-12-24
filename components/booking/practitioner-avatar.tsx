'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { BookingPractitioner } from '@/lib/booking/catalog';
import { cn } from '@/lib/utils';

export function PractitionerAvatar({
  practitioner,
  size = 72,
  className,
}: {
  practitioner: Pick<BookingPractitioner, 'name' | 'photo' | 'photoReady' | 'photoAlt' | 'initials'>;
  size?: number;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const showPhoto = practitioner.photoReady && !failed;

  if (!showPhoto) {
    return (
      <div
        className={cn(
          'flex shrink-0 items-center justify-center rounded-full bg-aim-steel-blue font-semibold tracking-wide text-aim-navy ring-2 ring-white',
          className
        )}
        style={{ width: size, height: size, fontSize: size * 0.32 }}
        aria-hidden="true"
      >
        {practitioner.initials}
      </div>
    );
  }

  return (
    <Image
      src={practitioner.photo}
      alt={practitioner.photoAlt}
      width={size}
      height={size}
      className={cn('shrink-0 rounded-full object-cover ring-2 ring-white', className)}
      style={{ width: size, height: size }}
      onError={() => setFailed(true)}
    />
  );
}
