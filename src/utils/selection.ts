import type {
  IProduct,
  IReviewLine,
  IShipping,
  SelectionMap,
} from '@/types/bundle';

/**
 * Pure derivations over the selection map. No React — the context, components and
 * any future tests all read the same logic from here. The map is keyed by
 * `selectionKey`, so each colour variant gets its own quantity bucket and "Red"
 * and "Blue" of one product never collide.
 */

/** Key a product (optionally a specific variant) into the selection map. A
 *  variant-less product uses its bare id. */
export const selectionKey = (productId: string, variantId?: string): string =>
  variantId ? `${productId}::${variantId}` : productId;

export const getVariantQuantity = (
  selections: SelectionMap,
  productId: string,
  variantId?: string,
): number => selections[selectionKey(productId, variantId)] ?? 0;

/** Total across all of a product's variants (or its single bucket). Drives the
 *  card's selected state and the per-step "N selected" counter. */
export const getProductQuantity = (
  selections: SelectionMap,
  product: IProduct,
): number => {
  if (product.variants?.length) {
    return product.variants.reduce(
      (sum, variant) => sum + getVariantQuantity(selections, product.id, variant.id),
      0,
    );
  }
  return getVariantQuantity(selections, product.id);
};

/** Distinct products with quantity > 0 in a step — the "N selected" count. */
export const getStepSelectedCount = (
  selections: SelectionMap,
  products: IProduct[],
  stepId: string,
): number =>
  products.filter(
    (product) => product.stepId === stepId && getProductQuantity(selections, product) > 0,
  ).length;

/** One review row per (product × variant) with quantity > 0, in catalog order. */
export const buildReviewLines = (
  selections: SelectionMap,
  products: IProduct[],
): IReviewLine[] => {
  const lines: IReviewLine[] = [];

  for (const product of products) {
    const variants = product.variants?.length
      ? product.variants
      : [undefined];

    for (const variant of variants) {
      const quantity = getVariantQuantity(selections, product.id, variant?.id);
      if (quantity <= 0) continue;

      const unitCompareAt = product.compareAt ?? product.price;
      lines.push({
        key: selectionKey(product.id, variant?.id),
        product,
        variant,
        quantity,
        lineCompareAt: unitCompareAt * quantity,
        lineActive: product.price * quantity,
      });
    }
  }

  return lines;
};

export interface IBundleTotals {
  /** Pre-discount one-time total (struck through). */
  compareTotal: number;
  /** What the shopper pays today. */
  activeTotal: number;
  /** compareTotal − activeTotal. */
  savings: number;
}

/**
 * One-time hardware totals. Recurring lines (the monthly plan) are deliberately
 * excluded — a `/mo` subscription doesn't belong in a one-time checkout total —
 * and shipping is folded in (its compare-at feeds the savings, its price is free).
 */
export const computeTotals = (
  lines: IReviewLine[],
  shipping: IShipping,
): IBundleTotals => {
  let compareTotal = shipping.compareAt;
  let activeTotal = shipping.price;

  for (const line of lines) {
    if (line.product.recurring) continue;
    compareTotal += line.lineCompareAt;
    activeTotal += line.lineActive;
  }

  return {
    compareTotal,
    activeTotal,
    savings: compareTotal - activeTotal,
  };
};
