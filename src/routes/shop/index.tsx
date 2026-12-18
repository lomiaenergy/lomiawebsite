import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Search, Smartphone } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/site/product-card";
import { FEATURED_BRANDS } from "@/lib/brands";
import { CATEGORIES, categoryLabel } from "@/lib/categories";
import { MPESA } from "@/lib/site";
import { productsQuery } from "@/lib/shop.queries";

type ShopSearch = {
  category?: string | undefined;
  brand?: string | undefined;
  q?: string | undefined;
  sort?: "featured" | "price-asc" | "price-desc" | undefined;
};

export const Route = createFileRoute("/shop/")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): ShopSearch => ({
    category: typeof s["category"] === "string" && CATEGORIES.some((c) => c.id === s["category"]) ? (s["category"] as string) : undefined,
    brand: typeof s["brand"] === "string" && FEATURED_BRANDS.some((b) => b.id === s["brand"]) ? (s["brand"] as string) : undefined,
    q: typeof s["q"] === "string" && s["q"].trim() ? s["q"].slice(0, 80) : undefined,
    sort: s["sort"] === "price-asc" || s["sort"] === "price-desc" ? s["sort"] : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Solar shop — Deye, JA Solar, Huawei, Swatten & Jinko | Lomia Energy" },
      {
        name: "description",
        content:
          "Shop Deye, JA Solar, Huawei, Swatten and Jinko solar panels, inverters and lithium batteries, plus complete home kits. M-Pesa checkout or request a quote.",
      },
      { property: "og:title", content: "Lomia Energy solar shop" },
      { property: "og:description", content: "Genuine solar components and complete home systems, delivered across Kenya." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
  component: ShopPage,
});

function ShopPage() {
  const { category, brand, q, sort } = Route.useSearch();
  const navigate = useNavigate({ from: "/shop/" });
  const { data: products } = useSuspenseQuery(productsQuery());

  const term = (q ?? "").toLowerCase();
  let list = products.filter(
    (p) =>
      (!category || p.category === category) &&
      (!brand || p.brand === brand) &&
      (!term || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term)),
  );
  const quoteLast = (a: (typeof products)[number], b: (typeof products)[number]) =>
    Number(a.price_on_request) - Number(b.price_on_request);
  if (sort === "price-asc") list = [...list].sort((a, b) => quoteLast(a, b) || a.price_kes - b.price_kes);
  if (sort === "price-desc") list = [...list].sort((a, b) => quoteLast(a, b) || b.price_kes - a.price_kes);

  const chip = (active: boolean) =>
    `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
      active ? "border-navy bg-navy text-navy-foreground" : "bg-card hover:border-sun"
    }`;

  return (
    <>
      <section className="border-b bg-surface">
        <div className="container-site py-10">
          <p className="eyebrow">Lomia solar shop</p>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
            <h1 className="text-3xl font-extrabold text-navy md:text-4xl">
              {category ? categoryLabel(category) : brand ? `${brand} products` : "All solar products"}
            </h1>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <Smartphone className="size-4 text-mpesa" /> Prices include VAT · Pay via M-Pesa Paybill {MPESA.paybillDisplay}
            </p>
          </div>
          <div className="mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="Product categories">
            <Link to="/shop" search={{ brand, q, sort }} className={chip(!category)}>
              All
            </Link>
            {CATEGORIES.map((c) => (
              <Link key={c.id} to="/shop" search={{ category: c.id, brand, q, sort }} className={chip(category === c.id)}>
                {c.short}
              </Link>
            ))}
          </div>
          <div className="mt-5 border-t pt-5">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Shop by brand</p>
            <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Featured brands">
              <Link to="/shop" search={{ category, q, sort }} className={chip(!brand)}>
                All brands
              </Link>
              {FEATURED_BRANDS.map((b) => (
                <Link
                  key={b.id}
                  to="/shop"
                  search={{ category, brand: brand === b.id ? undefined : b.id, q, sort }}
                  className={chip(brand === b.id)}
                >
                  {b.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-site py-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search e.g. Deye 5kW, Huawei, 585W"
              defaultValue={q ?? ""}
              onChange={(e) =>
                navigate({ search: (prev) => ({ ...prev, q: e.target.value || undefined }), replace: true })
              }
              className="h-10 bg-card pl-9"
              aria-label="Search products"
            />
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-muted-foreground">{list.length} products</span>
            <select
              aria-label="Sort products"
              value={sort ?? "featured"}
              onChange={(e) =>
                navigate({
                  search: (prev) => ({
                    ...prev,
                    sort: e.target.value === "featured" ? undefined : (e.target.value as ShopSearch["sort"]),
                  }),
                  replace: true,
                })
              }
              className="h-10 rounded-md border border-input bg-card px-3 text-sm"
            >
              <option value="featured">Recommended</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="mt-16 rounded-2xl border border-dashed p-12 text-center">
            <p className="font-display text-lg font-bold text-navy">No products match your search.</p>
            <p className="mt-1 text-muted-foreground">Try another word, or ask us on WhatsApp — we source on request.</p>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
