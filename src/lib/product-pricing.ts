import { formatKES } from "@/lib/format";

export interface ProductPricing {
  price_kes: number;
  price_on_request: boolean;
}

export function canAddToCart(product: ProductPricing) {
  return !product.price_on_request && product.price_kes > 0;
}

export function productPriceLabel(product: ProductPricing) {
  return product.price_on_request ? "Price on request" : formatKES(product.price_kes);
}
