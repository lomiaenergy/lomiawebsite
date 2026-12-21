import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useMemo, useState } from "react";
import { ImageOff, Pencil, Plus, Search } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { adminHead } from "@/lib/admin-head";
import { CATEGORIES, categoryLabel } from "@/lib/categories";
import { formatKES } from "@/lib/format";
import { hasPlaceholderImage } from "@/lib/product-admin";
import { adminSetProductActive } from "@/lib/product-admin.functions";
import { adminProductsQuery } from "@/lib/product-admin.queries";

export const Route = createFileRoute("/_authenticated/admin/products/")({
  staticData: { sitemap: false },
  loader: ({ context }) => context.queryClient.ensureQueryData(adminProductsQuery()),
  head: () => adminHead("Products", "Update product details, prices and photos."),
  component: AdminProducts,
});

function AdminProducts() {
  const { data: products } = useSuspenseQuery(adminProductsQuery());
  const qc = useQueryClient();
  const setActive = useServerFn(adminSetProductActive);
  const [term, setTerm] = useState("");
  const [category, setCategory] = useState("");
  const [onlyNoPhoto, setOnlyNoPhoto] = useState(false);

  const list = useMemo(() => {
    const t = term.trim().toLowerCase();
    return products.filter(
      (p) =>
        (!category || p.category === category) &&
        (!onlyNoPhoto || hasPlaceholderImage(p.image_url)) &&
        (!t || `${p.name} ${p.brand}`.toLowerCase().includes(t)),
    );
  }, [products, term, category, onlyNoPhoto]);
  const noPhoto = products.filter((p) => hasPlaceholderImage(p.image_url)).length;

  async function toggle(id: string, value: boolean) {
    try {
      await setActive({ data: { id, is_active: value } });
      await qc.invalidateQueries({ queryKey: ["admin", "products"] });
      await qc.invalidateQueries({ queryKey: ["products"] });
      await qc.invalidateQueries({ queryKey: ["product"] });
      toast.success(value ? "Product is visible in the shop." : "Product hidden from the shop.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update.");
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold text-navy">Products</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {products.length} products · {noPhoto} still use a generic photo
          </p>
        </div>
        <Button asChild variant="navy">
          <Link to="/admin/products/$id" params={{ id: "new" }}>
            <Plus /> New product
          </Link>
        </Button>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="relative min-w-56 flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={term} onChange={(e) => setTerm(e.target.value)} placeholder="Search by name or brand" className="pl-9" />
        </div>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-10 rounded-md border bg-background px-3 text-sm"
          aria-label="Filter by category"
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <Button type="button" variant={onlyNoPhoto ? "navy" : "outline"} onClick={() => setOnlyNoPhoto((v) => !v)}>
          <ImageOff /> Needs a photo
        </Button>
      </div>

      <div className="mt-6 divide-y rounded-2xl border bg-card">
        {list.length === 0 && <p className="p-8 text-center text-sm text-muted-foreground">No products match.</p>}
        {list.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center gap-4 p-4">
            <div className="size-16 shrink-0 overflow-hidden rounded-lg border bg-surface">
              <img src={p.image_url} alt="" loading="lazy" className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.name}</p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span>{p.brand}</span>·<span>{categoryLabel(p.category)}</span>·
                <span>{p.price_on_request ? "Quote only" : formatKES(p.price_kes)}</span>
                {hasPlaceholderImage(p.image_url) && <Badge variant="secondary">Generic photo</Badge>}
                {p.featured && <Badge variant="sun">Featured</Badge>}
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-muted-foreground">
              <Switch checked={p.is_active} onCheckedChange={(v) => toggle(p.id, v)} aria-label={`Show ${p.name} in shop`} />
              {p.is_active ? "Visible" : "Hidden"}
            </label>
            <Button asChild variant="outline" size="sm">
              <Link to="/admin/products/$id" params={{ id: p.id }}>
                <Pencil /> Edit
              </Link>
            </Button>
          </div>
        ))}
      </div>
    </>
  );
}
