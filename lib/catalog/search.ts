import { createStaticClient } from '@/lib/supabase/static';

export type SearchProductResult = {
  type: 'product';
  slug: string;
  name: string;
  brandName: string;
  brandSlug: string;
  categorySlug: string;
  primaryImagePath: string | null;
  minPriceCents: number | null;
  href: string;
};

export type SearchBrandResult = {
  type: 'brand';
  slug: string;
  name: string;
  /** URL preferente de la marca — `/anteojos-de-sol/[slug]`. */
  href: string;
};

export type SearchResults = {
  products: SearchProductResult[];
  brands: SearchBrandResult[];
};

const PRODUCT_LIMIT = 8;
const BRAND_LIMIT = 5;

type ProductRow = {
  slug: string;
  name: string;
  brand: { slug: string; name: string; is_active: boolean };
  category: { slug: string; is_active: boolean };
  variants: Array<{
    price_cents: number;
    stock_qty: number;
    is_active: boolean;
    attributes: { model_code?: string } | null;
  }>;
  images: Array<{ storage_path: string; is_primary: boolean; sort_order: number }>;
};

type BrandRow = {
  slug: string;
  name: string;
};

/**
 * Search global: matchea productos por nombre, marca y código de modelo de
 * variante, palabra por palabra (case-insensitive, substring), y marcas por
 * nombre. Acepta texto vacío → devuelve vacío.
 *
 * Solo trae productos/marcas ACTIVAS. Sin fuzzy matching (iter 1) —
 * usa `ilike` con `%query%` que es suficiente para catálogo chico.
 *
 * Se llama desde `app/api/search/route.ts`, no directo desde el cliente:
 * como Server Action se llamaba en cada tecleo y cada invocación dispara
 * un refresh de ruta completo de Next.js (recarga el header entero de
 * fondo), lo que hacía que el dialog de búsqueda se cerrara solo mientras
 * el usuario escribía.
 *
 * Si en el futuro el catálogo crece a 100+ items y la búsqueda se siente
 * lenta, considerar trigram (`pg_trgm` extension) + index, o full-text
 * search con `tsvector`.
 */
export async function searchCatalog(query: string): Promise<SearchResults> {
  const q = query.trim();
  if (q.length === 0) return { products: [], brands: [] };
  if (q.length > 100) return { products: [], brands: [] };

  const supabase = createStaticClient();
  const pattern = `%${q.replace(/[%_]/g, '\\$&')}%`;

  // Se busca por PALABRAS (todas tienen que aparecer) y no por la frase entera:
  // "activist bio", "bio activist" y "activis bio" encuentran el mismo producto.
  // Cada palabra puede estar en el nombre, la marca o el código de modelo de
  // alguna variante (BIO-40, K12, 5280). Sin esto "BIO" solo no encontraba nada.
  const tokens = q
    .toLowerCase()
    .split(/\s+/)
    .map((t) => t.replace(/[,()"\\*%_]/g, ''))
    .filter(Boolean)
    .slice(0, 6);

  if (tokens.length === 0) return { products: [], brands: [] };

  // Etapa 1 (liviana): ids de productos cuyas variantes tienen un código de
  // modelo que matchea, y marcas. Etapa 2 (liviana): candidatos por nombre o por
  // esos ids, sin imágenes. Etapa 3: el detalle completo (imágenes, precios)
  // SOLO de los que se muestran. Así no se traen fotos de 60 productos por tecleo.
  const [byCodeRes, brandsRes] = await Promise.all([
    supabase
      .from('product_variants')
      .select('product_id')
      .eq('is_active', true)
      .or(tokens.map((t) => `attributes->>model_code.ilike.%${t}%`).join(','))
      .limit(40),
    supabase
      .from('brands')
      .select('slug, name')
      .eq('is_active', true)
      .ilike('name', pattern)
      .limit(BRAND_LIMIT)
      .returns<BrandRow[]>(),
  ]);

  const codeProductIds = Array.from(
    new Set((byCodeRes.data ?? []).map((v) => v.product_id as string)),
  );
  const orFilter = [
    ...tokens.map((t) => `name.ilike.%${t}%`),
    ...(codeProductIds.length > 0 ? [`id.in.(${codeProductIds.join(',')})`] : []),
  ].join(',');

  type LightRow = {
    id: string;
    name: string;
    brand: { name: string; is_active: boolean };
    category: { is_active: boolean };
    variants: Array<{ attributes: { model_code?: string } | null }>;
  };
  const lightRes = await supabase
    .from('products')
    .select(
      'id, name, brand:brands!inner(name, is_active), category:categories!inner(is_active), variants:product_variants(attributes)',
    )
    .eq('is_active', true)
    .or(orFilter)
    .limit(80)
    .returns<LightRow[]>();

  const topIds = (lightRes.data ?? [])
    .filter((p) => p.brand.is_active && p.category.is_active)
    .map((p) => {
      const haystack = [
        p.name,
        p.brand.name,
        ...p.variants.map((v) => v.attributes?.model_code ?? ''),
      ]
        .join(' ')
        .toLowerCase();
      const matchesAll = tokens.every((t) => haystack.includes(t));
      const nameHasAll = tokens.every((t) => p.name.toLowerCase().includes(t));
      // Palabras que arrancan una palabra del nombre/código ("bio" en BIO-40,
      // no en "Vesubio"): esas van primero.
      const wordStarts = tokens.filter((t) =>
        new RegExp(`(^|[^a-z0-9])${t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(haystack),
      ).length;
      return { id: p.id, matchesAll, nameHasAll, wordStarts };
    })
    .filter((r) => r.matchesAll)
    .sort(
      (a, b) =>
        b.wordStarts - a.wordStarts ||
        Number(b.nameHasAll) - Number(a.nameHasAll),
    )
    .slice(0, PRODUCT_LIMIT)
    .map((r) => r.id);

  const fullRes =
    topIds.length > 0
      ? await supabase
          .from('products')
          .select(
            `
          id,
          slug,
          name,
          brand:brands!inner(slug, name, is_active),
          category:categories!inner(slug, is_active),
          variants:product_variants(price_cents, stock_qty, is_active, attributes),
          images:product_images(storage_path, is_primary, sort_order)
        `,
          )
          .in('id', topIds)
          .returns<Array<ProductRow & { id: string }>>()
      : { data: [] as Array<ProductRow & { id: string }> };

  // Se respeta el orden de relevancia calculado arriba.
  const rows = (fullRes.data ?? []).sort(
    (a, b) => topIds.indexOf(a.id) - topIds.indexOf(b.id),
  );

  const products: SearchProductResult[] = rows
    .filter((p) => p.brand.is_active && p.category.is_active)
    .map((p) => {
      const inStock = p.variants.filter((v) => v.is_active && v.stock_qty > 0);
      const sortedImages = [...p.images].sort((a, b) => {
        if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1;
        return a.sort_order - b.sort_order;
      });
      return {
        type: 'product' as const,
        slug: p.slug,
        name: p.name,
        brandName: p.brand.name,
        brandSlug: p.brand.slug,
        categorySlug: p.category.slug,
        primaryImagePath: sortedImages[0]?.storage_path ?? null,
        minPriceCents:
          inStock.length > 0
            ? Math.min(...inStock.map((v) => v.price_cents))
            : null,
        href: `/${p.category.slug}/${p.brand.slug}/${p.slug}`,
      };
    });

  const brands: SearchBrandResult[] = (brandsRes.data ?? []).map((b) => ({
    type: 'brand' as const,
    slug: b.slug,
    name: b.name,
    href: `/anteojos-de-sol/${b.slug}`,
  }));

  return { products, brands };
}
