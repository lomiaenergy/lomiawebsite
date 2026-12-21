import { describe, expect, it } from "vitest";
import { excerptFromMarkdown, postInputSchema, slugify } from "./news";
import { productInputSchema } from "./product-admin";

describe("news helpers", () => {
  it("makes clean web addresses", () => {
    expect(slugify("Lomia wins KES 25M tender!")).toBe("lomia-wins-kes-25m-tender");
    expect(slugify("  Solar & Storage — Café  ")).toBe("solar-and-storage-cafe");
  });
  it("builds a plain summary from markdown", () => {
    const text = excerptFromMarkdown("## Heading\n\nWe **installed** [60 kWp](https://x.co) at the school.", 200);
    expect(text).toBe("Heading We installed 60 kWp at the school.");
  });
  it("rejects bad slugs and insecure links", () => {
    const base = {
      title: "Valid title", slug: "valid-slug", excerpt: "", body: "text", category: "news",
      cover_image_url: "", attachment_url: "", attachment_name: null, status: "draft",
      published_at: null, author_name: "Lomia",
    };
    expect(postInputSchema.safeParse(base).success).toBe(true);
    expect(postInputSchema.safeParse({ ...base, slug: "Bad Slug" }).success).toBe(false);
    expect(postInputSchema.safeParse({ ...base, cover_image_url: "http://insecure.example/a.png" }).success).toBe(false);
  });
  it("validates product input", () => {
    const base = {
      name: "Jinko 585W", slug: "jinko-585w", brand: "Jinko", category: "panels", short_description: "",
      specs: { Power: "585 W" }, image_url: "https://x.supabase.co/storage/v1/object/public/site-media/products/a.webp",
      featured: false, is_active: true, sort_order: 0, price_on_request: false, price_kes: 15000, cost: null, currency: "KES",
    };
    expect(productInputSchema.safeParse(base).success).toBe(true);
    expect(productInputSchema.safeParse({ ...base, category: "nonsense" }).success).toBe(false);
    expect(productInputSchema.safeParse({ ...base, image_url: "javascript:alert(1)" }).success).toBe(false);
  });
});
