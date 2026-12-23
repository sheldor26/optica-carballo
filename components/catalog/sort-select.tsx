'use client';

import { ArrowUpDown } from 'lucide-react';
import { SORT_OPTIONS, type SortValue } from '@/lib/catalog/sort';

/** El desplegable "Ordenar por", igual en todas las grillas. */
export function SortSelect({
  selected,
  onChange,
}: {
  selected: SortValue;
  onChange: (value: string) => void;
}) {
  return (
    <label className="text-muted-foreground inline-flex items-center gap-2 text-sm">
      <ArrowUpDown className="size-4 shrink-0" aria-hidden="true" />
      <span className="sr-only sm:not-sr-only">Ordenar por</span>
      <select
        value={selected}
        onChange={(e) => onChange(e.target.value)}
        className="border-border/60 bg-background text-foreground focus-visible:ring-ring rounded-md border px-2.5 py-1.5 text-sm outline-none focus-visible:ring-2"
        aria-label="Ordenar productos"
      >
        {SORT_OPTIONS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
