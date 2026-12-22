import type { Product, Currency } from "./types.ts";

export function formatPrice(product: Product, currency: Currency): string {
  return product.name + ": " + product.price + " " + currency;
}
