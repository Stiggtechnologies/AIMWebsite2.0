'use client';

import { MARKETING_CONSENT_LABEL } from '@/lib/education/copy';

export function ConsentCheckbox({
  id,
  checked,
  onChecked,
}: {
  id: string;
  checked: boolean;
  onChecked: (value: boolean) => void;
}) {
  return (
    <label htmlFor={id} className="flex items-start gap-3 rounded-xl bg-[#F7FAFB] p-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) => onChecked(event.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 rounded border-aim-divider-gray text-aim-teal focus:ring-aim-teal"
      />
      <span className="text-sm leading-6 text-aim-slate">
        {MARKETING_CONSENT_LABEL}
        <span className="mt-1 block text-xs text-aim-slate/70">
          Optional. Leave unchecked if you only want the guide or session confirmation. This is a separate PIPA and CASL opt-in for marketing emails.
        </span>
      </span>
    </label>
  );
}
