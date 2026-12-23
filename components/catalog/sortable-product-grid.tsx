'use client';

import { useLayoutEffect, useMemo, useState } from 'react';
import { SortSelect } from '@/components/catalog/sort-select';
import { ProductCard } from '@/components/product/product-card';
import { RevealOnScroll } from '@/components/ui/reveal-on-scroll';
import { normalizeSort, sortCatalog, type SortValue } from '@/lib/catalog/sort';

type CardData = React.ComponentProps<typeof ProductCard>['product'];

/**
 * Grilla con "Ordenar por" para las páginas de marca, género y forma.
 *
 * No usa `useSearchParams` a propósito: esas pages son ISR y el HTML tiene que
 * salir con el grid completo (SEO). El orden vive en estado local y se refleja
 * en `?orden=` para que volver atrás desde una ficha no lo pierda.
 */
export function SortableProductGrid({
  items,
  ariaLabel,
}: {
  items: CardData[];
  ariaLabel: string;
}) {
  const [sort, setSort] = useState<SortValue>('relevancia');

  // Layout effect: al volver desde una ficha reordena ANTES de pintar, así la
  // grilla no salta y el navegador restaura bien el scroll.
  useLayoutEffect(() => {
    const orden = new URLSearchParams(window.location.search).get('orden');
    setSort(normalizeSort(orden ?? undefined));
  }, []);

  const sorted = useMemo(() => sortCatalog(items, sort), [items, sort]);

  const onChange = (value: string) => {
    const next = normalizeSort(value);
    setSort(next);
    const url = new URL(window.location.href);
    if (next === 'relevancia') url.searchParams.delete('orden');
    else url.searchParams.set('orden', next);
    window.history.replaceState(null, '', url);
  };

  return (
    <>
      {items.length > 1 && (
        <div className="mb-6 flex justify-end">
          <SortSelect selected={sort} onChange={onChange} />
        </div>
      )}
      <section
        aria-label={ariaLabel}
        className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 md:gap-x-10 md:gap-y-20 lg:grid-cols-4"
      >
        {sorted.map((item, idx) => (
          <RevealOnScroll
            key={item.slug}
            delay={(idx % 3) * 70}
            className="h-full"
            eager={idx < 4}
          >
            <ProductCard product={item} priority={idx < 4} />
          </RevealOnScroll>
        ))}
      </section>
    </>
  );
}
