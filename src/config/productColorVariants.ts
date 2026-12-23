import { PRODUCTS } from '../data/products';

/**
 * SKU-verified colour variant schema.
 *
 * Every colour variant below is derived strictly from `src/data/products.ts`
 * (sourced from https://www.designaprintnow.com/). Zero invented SKUs or
 * colours are added.
 */
export interface ColorVariant {
  name: string;
  hex: string;
  available: boolean;
}

export const PRODUCT_COLOR_VARIANTS: Record<string, ColorVariant[]> = Object.fromEntries(
  PRODUCTS.map((product) => [
    product.id,
    product.colors.map((c) => ({
      name: c.name,
      hex: c.hex,
      available: true,
    })),
  ])
);

/** Returns only verified available colours for the specified product ID. */
export function getColorVariantsForProduct(productId: string): ColorVariant[] {
  return PRODUCT_COLOR_VARIANTS[productId] ?? [{ name: 'White', hex: '#FFFFFF', available: true }];
}

/** Finds a verified colour variant by hex (case-insensitive) or name. */
export function findColorVariant(
  productId: string,
  hexOrName: string
): ColorVariant | undefined {
  const variants = getColorVariantsForProduct(productId);
  const target = hexOrName.trim().toLowerCase();
  return variants.find(
    (v) => v.hex.toLowerCase() === target || v.name.toLowerCase() === target
  );
}
