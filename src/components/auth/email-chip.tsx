import * as React from "react";

interface EmailChipProps {
  value: string;
  onEdit: () => void;
}

export function EmailChip({ value, onEdit }: EmailChipProps) {
  return (
    <div className="flex h-14 w-full items-center justify-between rounded-[var(--radius-sm)] bg-[var(--surface-base)] px-4">
      <span className="truncate text-base font-normal leading-6 text-[var(--text-primary)]">
        {value}
      </span>
      <button
        type="button"
        onClick={onEdit}
        className="shrink-0 text-base font-semibold leading-6 text-[var(--neutral-900)] hover:underline"
      >
        Edit
      </button>
    </div>
  );
}
