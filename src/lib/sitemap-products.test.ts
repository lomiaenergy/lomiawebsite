import { describe, expect, it, vi } from "vitest";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { sitemapProductSlugs } from "./sitemap-products";

function publicCatalogue(batches: Array<{ data: Array<{ slug: string }> | null; error: { message: string } | null }>) {
  const range = vi.fn();
  for (const batch of batches) range.mockResolvedValueOnce(batch);
  const order = vi.fn(() => ({ range }));
  const eq = vi.fn(() => ({ order }));
  const select = vi.fn(() => ({ eq }));
  const from = vi.fn(() => ({ select }));
  return { client: { from } as unknown as SupabaseClient<Database>, range, eq, order };
}

describe("sitemap public catalogue", () => {
  it("reads all batches using active-only filtering and unique ordering", async () => {
    const catalogue = publicCatalogue([
      { data: Array.from({ length: 1000 }, (_, i) => ({ slug: `product-${i}` })), error: null },
      { data: [{ slug: "last-product" }], error: null },
      { data: [], error: null },
    ]);
    const slugs = await sitemapProductSlugs(catalogue.client);
    expect(slugs).toHaveLength(1001);
    expect(slugs[1000]).toBe("last-product");
    expect(catalogue.eq).toHaveBeenCalledWith("is_active", true);
    expect(catalogue.order).toHaveBeenCalledWith("id");
    expect(catalogue.range.mock.calls).toEqual([[0, 999], [1000, 1999], [1001, 2000]]);
  });

  it("rejects a later-batch failure instead of returning partial products", async () => {
    const catalogue = publicCatalogue([
      { data: [{ slug: "first-product" }], error: null },
      { data: null, error: { message: "Read failed" } },
    ]);
    await expect(sitemapProductSlugs(catalogue.client)).rejects.toThrow("Read failed");
  });
});