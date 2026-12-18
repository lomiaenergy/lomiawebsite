import { describe, expect, it } from "vitest";
import { canAddToCart, productPriceLabel } from "./product-pricing";

describe("Product pricing", () => {
  it("keeps quote-only products out of the cart and hides the zero placeholder price", () => {
    const product = { price_kes: 0, price_on_request: true };

    expect(canAddToCart(product)).toBe(false);
    expect(productPriceLabel(product)).toBe("Price on request");
  });

  it("allows a normally priced product to be ordered", () => {
    const product = { price_kes: 175000, price_on_request: false };

    expect(canAddToCart(product)).toBe(true);
    expect(productPriceLabel(product)).toBe("KSh 175,000");
  });
});
