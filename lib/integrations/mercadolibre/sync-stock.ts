import 'server-only';
import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import { mlFetch } from '@/lib/integrations/mercadolibre/api-client';
import { logMLSyncError } from '@/lib/integrations/mercadolibre/integrations-repo';

type VariantRow = {
  id: string;
  sku: string;
  stock_qty: number;
  updated_at?: string | null;
  price_cents: number;
  mercadolibre_item_id: string | null;
  mercadolibre_variation_code: string | null;
};

type MLAttributeCombination = {
  id: string;
  value_name: string | null;
};

type MLVariation = {
  id: number;
  seller_custom_field: string | null;
  available_quantity: number;
  /** ML devuelve price en pesos con decimales (ej. 79832.39).
   * Conversión a centavos: Math.round(price * 100). */
  price?: number;
  attribute_combinations?: MLAttributeCombination[];
};

/**
 * Devuelve TODOS los códigos posibles de una variation ML.
 * Usado para matching robusto: probamos cada formato hasta encontrar uno
 * que matchee con el `mercadolibre_variation_code` cargado en DB.
 *
 * Formatos soportados (orden no importa — todos se prueban):
 * 1. `variation.id` (ej. '182035179595'): siempre presente. Confiable.
 * 2. `seller_custom_field` (ej. 'SDEMI/DRWG15C3'): si seller lo seteó.
 * 3. `attribute_combinations[DESIGN/COLOR].value_name` parseado antes
 *    de ` - ` (ej. 'SDEMI'): si seller usa convención de naming.
 *
 * Bug detectado 2026-05-30 iter posterior: getVariationCode previa
 * devolvía 1 SOLO formato priorizado (seller_custom_field → DESIGN →
 * variation.id). Pero Yamain tiene DESIGN='Ovalado' para TODAS las
 * variations (no discrimina). La función devolvía 'Ovalado' para todas
 * y nunca llegaba al fallback variation.id. Fix: probar TODOS los
 * formatos en paralelo via variationMatches().
 */
function getAllVariationCodes(v: MLVariation): string[] {
  const codes: string[] = [String(v.id)];
  if (v.seller_custom_field && v.seller_custom_field.length > 0) {
    codes.push(v.seller_custom_field);
  }
  const designCombo = v.attribute_combinations?.find(
    (c) => c.id === 'DESIGN' || c.id === 'COLOR',
  );
  if (designCombo?.value_name) {
    const parsed = designCombo.value_name.split(' - ')[0]?.trim();
    if (parsed && parsed.length > 0) {
      codes.push(parsed);
    }
  }
  return codes;
}

/** Match variation contra código DB. Prueba todos los formatos posibles. */
function variationMatches(v: MLVariation, dbCode: string): boolean {
  return getAllVariationCodes(v).includes(dbCode);
}

type MLItem = {
  id: string;
  available_quantity: number;
  /** Precio del item en pesos con decimales. Para items multi-variation
   * el precio puede estar a nivel item (común para todas) o a nivel
   * variation. */
  price?: number;
  /** Precio ANTES de una rebaja/campaña. Si viene, `price` es el rebajado. */
  original_price?: number | null;
  variations?: MLVariation[];
};

/** Convierte precio ML (pesos con decimales) a centavos para DB. */
function priceToCents(price: number | undefined | null): number | null {
  if (price === undefined || price === null) return null;
  if (typeof price !== 'number' || !isFinite(price)) return null;
  return Math.round(price * 100);
}

/**
 * Sync stock de una variante DB hacia ML (outbound).
 *
 * Flow:
 * 1. Lee variante DB con mapping ML.
 * 2. Si no tiene mapping → no-op (variante no se vende en ML).
 * 3. GET /items/{MLA} para obtener context (variations array, IDs).
 * 4. Si single-variation: PUT /items/{MLA} con available_quantity.
 * 5. Si multi-variation: matchear variation_code con seller_custom_field
 *    de las variations[] del item, PUT /items/{MLA}/variations/{variation.id}.
 *
 * Best-effort: si falla, loggea a marketplace_sync_errors pero NO throw
 * (el checkout no debe fallar porque ML no responde).
 */
async function syncVariantStockToMLOnce(
  variantId: string,
  logErrors: boolean,
): Promise<{
  ok: boolean;
  reason?: string;
  pushed?: number;
}> {
  const supabase = createAdminClient();

  const { data: variant, error: variantError } = await supabase
    .from('product_variants')
    .select('id, sku, stock_qty, mercadolibre_item_id, mercadolibre_variation_code')
    .eq('id', variantId)
    .maybeSingle<VariantRow>();

  if (variantError || !variant) {
    return { ok: false, reason: 'variant_not_found' };
  }

  if (!variant.mercadolibre_item_id) {
    return { ok: true, reason: 'no_ml_mapping', pushed: variant.stock_qty };
  }

  const itemResult = await mlFetch<MLItem>(`/items/${variant.mercadolibre_item_id}`, {
    operation: 'sync_stock_outbound_fetch_item',
  });

  if (!itemResult.ok) {
    if (logErrors) await logMLSyncError({
      operation: 'sync_stock_outbound',
      variantId: variant.id,
      externalItemId: variant.mercadolibre_item_id,
      errorPayload: {
        stage: 'fetch_item',
        variant_id: variant.id,
        sku: variant.sku,
        ml_item_id: variant.mercadolibre_item_id,
        error: itemResult.error,
      },
    });
    return { ok: false, reason: itemResult.error };
  }

  const item = itemResult.data;
  const variations = item.variations ?? [];

  if (variations.length === 0) {
    if (variant.mercadolibre_variation_code) {
      return { ok: false, reason: 'variation_code_set_but_item_has_no_variations' };
    }
    const result = await mlFetch(`/items/${variant.mercadolibre_item_id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available_quantity: variant.stock_qty }),
      operation: 'sync_stock_outbound_put_item',
    });
    if (!result.ok) {
      if (logErrors) await logMLSyncError({
        operation: 'sync_stock_outbound',
        variantId: variant.id,
        externalItemId: variant.mercadolibre_item_id,
        errorPayload: {
          stage: 'put_item',
          variant_id: variant.id,
          sku: variant.sku,
          ml_item_id: variant.mercadolibre_item_id,
          stock_qty: variant.stock_qty,
          error: result.error,
        },
      });
      return { ok: false, reason: result.error };
    }
    return { ok: true, pushed: variant.stock_qty };
  }

  if (!variant.mercadolibre_variation_code) {
    return { ok: false, reason: 'item_has_variations_but_variation_code_missing' };
  }

  const matchedVariation = variations.find((v) =>
    variationMatches(v, variant.mercadolibre_variation_code!),
  );

  if (!matchedVariation) {
    if (logErrors) await logMLSyncError({
      operation: 'sync_stock_outbound',
      variantId: variant.id,
      externalItemId: variant.mercadolibre_item_id,
      errorPayload: {
        stage: 'match_variation',
        variant_id: variant.id,
        sku: variant.sku,
        ml_item_id: variant.mercadolibre_item_id,
        ml_variation_code: variant.mercadolibre_variation_code,
        available_variation_codes: variations.map((v) => getAllVariationCodes(v)),
      },
    });
    return { ok: false, reason: 'variation_not_found_in_item' };
  }

  const putResult = await mlFetch(
    `/items/${variant.mercadolibre_item_id}/variations/${matchedVariation.id}`,
    {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ available_quantity: variant.stock_qty }),
      operation: 'sync_stock_outbound_put_variation',
    },
  );

  if (!putResult.ok) {
    if (logErrors) await logMLSyncError({
      operation: 'sync_stock_outbound',
      variantId: variant.id,
      externalItemId: variant.mercadolibre_item_id,
      errorPayload: {
        stage: 'put_variation',
        variant_id: variant.id,
        sku: variant.sku,
        ml_item_id: variant.mercadolibre_item_id,
        ml_variation_id: matchedVariation.id,
        stock_qty: variant.stock_qty,
        error: putResult.error,
      },
    });
    return { ok: false, reason: putResult.error };
  }

  return { ok: true, pushed: variant.stock_qty };
}


/**
 * Empuja el stock de la web a Mercado Libre. Un reintento corto ante un fallo
 * (red / ML ocupado); si sale bien se marcan como resueltos los errores
 * pendientes de esa variante, y si falla queda el error SIN resolver (es lo que
 * le avisa a la sincronización de ML → web que NO debe pisar el stock de la web
 * con el valor viejo de ML).
 */
export async function syncVariantStockToML(
  variantId: string,
  options: { logErrors?: boolean; pendingIds?: string[] } = {},
): Promise<{
  ok: boolean;
  reason?: string;
}> {
  // Los reintentos que dispara la sincronización ML → web NO registran errores
  // nuevos: si no, el aviso «pendiente» se renovaría solo cada hora y la
  // variante quedaría bloqueada para siempre ante un error permanente.
  const logErrors = options.logErrors ?? true;
  const supabase = createAdminClient();
  const startedAt = new Date().toISOString();

  // Se empuja y después se VERIFICA: si mientras tanto otra venta movió el
  // stock de la web, lo que quedó en ML ya es viejo y se vuelve a empujar (así
  // un empuje lento no deja a ML con un valor desactualizado). Sólo con el
  // stock verificado se da por resuelto el aviso.
  let result: { ok: boolean; reason?: string; pushed?: number } = { ok: false };
  let verified = false;
  for (let attempt = 0; attempt < 4 && !verified; attempt++) {
    result = await syncVariantStockToMLOnce(variantId, logErrors);
    if (!result.ok && result.reason !== 'variant_not_found') {
      await new Promise((r) => setTimeout(r, 700));
      result = await syncVariantStockToMLOnce(variantId, logErrors);
    }
    if (!result.ok) break;
    const { data: now } = await supabase
      .from('product_variants')
      .select('stock_qty')
      .eq('id', variantId)
      .maybeSingle();
    verified = !!now && now.stock_qty === result.pushed;
  }

  if (result.ok && verified) {
    const nowIso = new Date().toISOString();
    // (a) Los avisos propios (`pendingIds`), por id: el de otra venta que se
    //     anotó mientras tanto NO se toca (lo resuelve su propio empuje).
    if (options.pendingIds && options.pendingIds.length > 0) {
      const { error: e1 } = await supabase
        .from('marketplace_sync_errors')
        .update({ resolved_at: nowIso })
        .in('id', options.pendingIds);
      if (e1) console.error('[ml-sync] no se pudo marcar resuelto:', e1.message);
    }
    // (b) Errores de empuje fallidos de esta variante: este empuje, ya
    //     verificado, los repara.
    const { error: e2 } = await supabase
      .from('marketplace_sync_errors')
      .update({ resolved_at: nowIso })
      .eq('variant_id', variantId)
      .eq('operation', 'sync_stock_outbound')
      .is('resolved_at', null)
      .neq('error_payload->>stage', 'pending')
      .lte('created_at', nowIso);
    if (e2) console.error('[ml-sync] no se pudo marcar resuelto:', e2.message);
    // (c) Reintento disparado por la sincronización ML → web (sin ids propios):
    //     resuelve los avisos pendientes anotados antes de empezar.
    if (!options.pendingIds) {
      const { error: e3 } = await supabase
        .from('marketplace_sync_errors')
        .update({ resolved_at: nowIso })
        .eq('variant_id', variantId)
        .eq('operation', 'sync_stock_outbound')
        .is('resolved_at', null)
        .lte('created_at', startedAt);
      if (e3) console.error('[ml-sync] no se pudo marcar resuelto:', e3.message);
    }
  }
  return { ok: result.ok, reason: result.reason };
}

/**
 * Deja anotado, ANTES de avisarle el stock a ML, que ese aviso está en camino.
 * Mientras no se resuelva, la sincronización ML → web no pisa el stock de esa
 * variante con el valor viejo de ML (cubre la ventana en que el aviso todavía
 * no salió o se corta sin llegar a registrar el error).
 */
export async function markStockOutboundPending(
  variantIds: string[],
): Promise<Map<string, string>> {
  const ids = new Map<string, string>();
  if (variantIds.length === 0) return ids;
  const { data, error } = await createAdminClient()
    .from('marketplace_sync_errors')
    .insert(
      variantIds.map((id) => ({
        marketplace: 'mercadolibre',
        operation: 'sync_stock_outbound',
        variant_id: id,
        error_payload: { stage: 'pending' },
      })),
    )
    .select('id, variant_id');
  if (error) {
    console.error('[ml-sync] no se pudo anotar el aviso pendiente:', error.message);
    return ids;
  }
  for (const row of data ?? []) ids.set(row.variant_id as string, row.id as string);
  return ids;
}

/**
 * Variantes con un aviso de stock a ML sin resolver en las últimas 24 h.
 * Devuelve `null` si no se pudo consultar (en ese caso NO se pisa nada: es
 * preferible no actualizar el stock una hora a inflarlo).
 */
async function variantsWithPendingOutbound(
  variantIds: string[],
): Promise<Set<string> | null> {
  if (variantIds.length === 0) return new Set();
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { data, error } = await createAdminClient()
    .from('marketplace_sync_errors')
    .select('variant_id')
    .eq('operation', 'sync_stock_outbound')
    .is('resolved_at', null)
    .gte('created_at', since)
    .in('variant_id', variantIds);
  if (error) {
    console.error('[ml-sync] no se pudo leer los avisos pendientes:', error.message);
    return null;
  }
  return new Set((data ?? []).map((r) => r.variant_id as string));
}

/**
 * Sync inbound: dado un MLA, fetcha ML y actualiza stock_qty + price_cents
 * de las variantes DB mapeadas. Usado por webhook (items topic) y cron de
 * reconciliación.
 *
 * Sincroniza 2 campos:
 * - `stock_qty`: desde `available_quantity` (item o variation)
 * - `price_cents`: desde `price` × 100 (item o variation). Solo si ML
 *   devuelve price y difiere del DB. Para multi-variation, el precio
 *   puede estar a nivel item (común a todas) — en ese caso usamos
 *   `item.price` como fallback para todas las variations sin price propio.
 *
 * Devuelve resumen de qué se sincronizó para logging.
 */
export async function syncStockFromMLItem(mlItemId: string): Promise<{
  ok: boolean;
  updated: number;
  skipped: number;
  reason?: string;
}> {
  const supabase = createAdminClient();

  // Foto del stock de la web ANTES de consultar a ML: el compare-and-set de más
  // abajo se hace contra ESTA lectura. Si una venta mueve el stock entre esta
  // foto y el update (incluida la ventana en que se espera la respuesta de ML),
  // la lectura de ML ya es vieja y no se pisa.
  const { data: variants } = await supabase
    .from('product_variants')
    .select('id, sku, stock_qty, updated_at, price_cents, mercadolibre_item_id, mercadolibre_variation_code')
    .eq('mercadolibre_item_id', mlItemId)
    .returns<VariantRow[]>();

  if (!variants || variants.length === 0) {
    return { ok: true, updated: 0, skipped: 0, reason: 'no_mapped_variants' };
  }

  const snapshotAt = Date.now();
  // Se decide ANTES de consultar a ML (y con la hora de la foto): si un aviso
  // estaba pendiente cuando se tomó la foto, esta corrida no pisa esa variante
  // aunque otro proceso lo resuelva mientras se espera la respuesta de ML.
  // Una variante cuyo aviso de stock a ML falló todavía no tiene el stock nuevo
  // en ML: pisar la web con ese valor viejo la inflaría (sobreventa). En vez de
  // eso se reintenta el empuje web → ML y no se toca el stock de la web.
  const pendingRaw = await variantsWithPendingOutbound(variants.map((v) => v.id));
  // Si no se pudo consultar, se trata a TODAS como pendientes (no se pisa stock).
  // Copia: `pendingRaw` queda sólo con los avisos PERSISTIDOS (los únicos que
  // se reintentan hacia ML); `pendingOutbound` suma además los cambios recientes.
  const pendingOutbound = new Set(pendingRaw ?? variants.map((v) => v.id));
  // Un stock de la web tocado hace instantes (una reserva cuyo aviso todavía no
  // quedó anotado) tampoco se pisa: la siguiente corrida lo reconcilia. Ventana corta a propósito
  // (la reserva y la anotación del aviso quedan a milisegundos): una ventana larga
  // retrasaría reflejar dos ventas seguidas hechas en ML.
  const RECENT_MS = 15_000;
  for (const v of variants) {
    if (v.updated_at && snapshotAt - Date.parse(v.updated_at) < RECENT_MS) {
      pendingOutbound.add(v.id);
    }
  }
  if (pendingRaw) {
    await Promise.all(
      [...pendingRaw].map((id) => syncVariantStockToML(id, { logErrors: false })),
    );
  }

  const itemResult = await mlFetch<MLItem>(`/items/${mlItemId}`, {
    operation: 'sync_stock_inbound_fetch_item',
  });

  if (!itemResult.ok) {
    return { ok: false, updated: 0, skipped: 0, reason: itemResult.error };
  }

  const item = itemResult.data;
  const variations = item.variations ?? [];
  const itemPriceCents = priceToCents(item.price);


  let updated = 0;
  let skipped = 0;

  const updatedVariantIds: string[] = [];

  // Con una rebaja/campaña activa, `price` es el precio rebajado: no se copia
  // a la web (quedaría el descuento como precio de lista).
  const inCampaign =
    item.original_price !== undefined &&
    item.original_price !== null &&
    item.original_price !== item.price;

  if (variations.length === 0) {
    const single = variants.find((v) => v.mercadolibre_variation_code === null);
    if (!single) {
      skipped = variants.length;
    } else {
      const patch: { stock_qty?: number; price_cents?: number } = {};
      if (
        !pendingOutbound.has(single.id) &&
        single.stock_qty !== item.available_quantity
      ) {
        patch.stock_qty = item.available_quantity;
      }
      if (!inCampaign && itemPriceCents !== null && single.price_cents !== itemPriceCents) {
        patch.price_cents = itemPriceCents;
      }
      if (Object.keys(patch).length > 0) {
        let q = supabase
          .from('product_variants')
          .update(patch)
          .eq('id', single.id)
          // Sólo si el stock sigue siendo el que leímos: si una venta lo movió
          // mientras tanto, no se pisa con una lectura vieja de ML.
          .eq('stock_qty', single.stock_qty);
        // Y la fila sin tocar desde la foto (evita el caso A→B→A: el stock
        // volvió al mismo número pero pasó por una venta o una devolución).
        if (single.updated_at) q = q.eq('updated_at', single.updated_at);
        const { data: changed } = await q.select('id');
        if (changed && changed.length > 0) {
          updated++;
          updatedVariantIds.push(single.id);
        } else {
          skipped++;
        }
      } else {
        skipped++;
      }
    }
  } else {
    for (const variant of variants) {
      if (!variant.mercadolibre_variation_code) {
        skipped++;
        continue;
      }
      const matched = variations.find((v) =>
        variationMatches(v, variant.mercadolibre_variation_code!),
      );
      if (!matched) {
        skipped++;
        continue;
      }
      // Precio: prefiere el de la variation, fallback al del item base.
      const variationPriceCents = priceToCents(matched.price) ?? itemPriceCents;
      const patch: { stock_qty?: number; price_cents?: number } = {};
      if (
        !pendingOutbound.has(variant.id) &&
        variant.stock_qty !== matched.available_quantity
      ) {
        patch.stock_qty = matched.available_quantity;
      }
      if (
        !inCampaign &&
        variationPriceCents !== null &&
        variant.price_cents !== variationPriceCents
      ) {
        patch.price_cents = variationPriceCents;
      }
      if (Object.keys(patch).length === 0) {
        skipped++;
        continue;
      }
      let q = supabase
        .from('product_variants')
        .update(patch)
        .eq('id', variant.id)
        .eq('stock_qty', variant.stock_qty); // ver nota arriba: no pisar una venta en curso
      if (variant.updated_at) q = q.eq('updated_at', variant.updated_at);
      const { data: changed } = await q.select('id');
      if (changed && changed.length > 0) {
        updated++;
        updatedVariantIds.push(variant.id);
      } else {
        skipped++;
      }
    }
  }

  if (updatedVariantIds.length > 0) {
    await revalidatePathsForVariants(updatedVariantIds);
  }

  return { ok: true, updated, skipped };
}

/**
 * Invalida el cache ISR de Next.js para las páginas afectadas por cambio
 * de stock. Sin esto, aunque la DB esté actualizada en 1s, la página
 * estática puede mostrar stock viejo hasta 5 min (`revalidate=300`).
 *
 * Páginas invalidadas:
 * - Página del producto: /{categorySlug}/{brandSlug}/{productSlug}
 * - Página de marca: /{categorySlug}/{brandSlug} (muestra in_stock_count)
 * - Página de categoría: /{categorySlug} (AggregateOffer + sub-categorías)
 */
async function revalidatePathsForVariants(variantIds: string[]): Promise<void> {
  const supabase = createAdminClient();
  const { data } = await supabase
    .from('product_variants')
    .select(
      'product:products!inner(slug, brand:brands!inner(slug), category:categories!inner(slug))',
    )
    .in('id', variantIds)
    .returns<
      Array<{
        product: {
          slug: string;
          brand: { slug: string };
          category: { slug: string };
        };
      }>
    >();

  const pathsSet = new Set<string>();
  for (const row of data ?? []) {
    const cat = row.product.category.slug;
    const brand = row.product.brand.slug;
    const slug = row.product.slug;
    pathsSet.add(`/${cat}/${brand}/${slug}`);
    pathsSet.add(`/${cat}/${brand}`);
    pathsSet.add(`/${cat}`);
  }

  for (const path of pathsSet) {
    try {
      revalidatePath(path);
    } catch (err) {
      console.error('[ml-sync] revalidatePath failed', { path, err });
    }
  }
}
