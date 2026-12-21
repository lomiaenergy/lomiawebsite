import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowLeft, ExternalLink, Loader2, Plus, Save, X } from "lucide-react";
import { toast } from "sonner";
import { ImageUpload } from "@/components/admin/image-upload";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { adminHead } from "@/lib/admin-head";
import { CATEGORIES } from "@/lib/categories";
import { formatKES } from "@/lib/format";
import { productInputSchema, slugify, type AdminProduct } from "@/lib/product-admin";
import { adminSaveProduct } from "@/lib/product-admin.functions";
import { adminProductQuery } from "@/lib/product-admin.queries";

export const Route = createFileRoute("/_authenticated/admin/products/$id")({
  staticData: { sitemap: false },
  loader: async ({ context, params }) => {
    if (params.id !== "new") await context.queryClient.ensureQueryData(adminProductQuery(params.id));
  },
  head: () => adminHead("Edit product", "Update product details, price and photo."),
  component: Page,
});

function Page() {
  const { id } = Route.useParams();
  return id === "new" ? <Form key="new" /> : <Existing id={id} />;
}

function Existing({ id }: { id: string }) {
  const { data } = useSuspenseQuery(adminProductQuery(id));
  if (!data) {
    return (
      <div className="py-16 text-center">
        <p className="font-semibold">Product not found.</p>
        <Button asChild variant="navy" className="mt-4"><Link to="/admin/products">Back to products</Link></Button>
      </div>
    );
  }
  return <Form key={data.id} existing={data} />;
}

function Form({ existing }: { existing?: AdminProduct }) {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const save = useServerFn(adminSaveProduct);

  const [name, setName] = useState(existing?.name ?? "");
  const [slug, setSlug] = useState(existing?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(existing));
  const [brand, setBrand] = useState(existing?.brand ?? "");
  const [category, setCategory] = useState(existing?.category ?? "panels");
  const [description, setDescription] = useState(existing?.short_description ?? "");
  const [specs, setSpecs] = useState<Array<[string, string]>>(Object.entries(existing?.specs ?? {}));
  const [image, setImage] = useState<string | null>(existing?.image_url ?? null);
  const [featured, setFeatured] = useState(existing?.featured ?? false);
  const [active, setActive] = useState(existing?.is_active ?? true);
  const [sort, setSort] = useState(String(existing?.sort_order ?? 0));
  const [onRequest, setOnRequest] = useState(existing?.price_on_request ?? false);
  const [price, setPrice] = useState(String(existing?.price_kes ?? 0));
  const [useCost, setUseCost] = useState(existing ? existing.cost !== null : false);
  const [cost, setCost] = useState(existing?.cost !== null && existing?.cost !== undefined ? String(existing.cost) : "");
  const [currency, setCurrency] = useState<"USD" | "EUR" | "KES">(existing?.currency ?? "USD");
  const [busy, setBusy] = useState(false);

  async function submit() {
    const specObject: Record<string, string> = {};
    for (const [k, v] of specs) if (k.trim()) specObject[k.trim()] = v.trim();
    const parsed = productInputSchema.safeParse({
      ...(existing ? { id: existing.id } : {}),
      name,
      slug: slug || slugify(name, 160),
      brand,
      category,
      short_description: description,
      specs: specObject,
      image_url: image ?? "/images/products/kit.webp",
      featured,
      is_active: active,
      sort_order: Number.parseInt(sort || "0", 10) || 0,
      price_on_request: onRequest,
      price_kes: Math.round(Number(price) || 0),
      cost: useCost && cost.trim() !== "" ? Number(cost) : null,
      currency: useCost ? currency : "KES",
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    if (useCost && (cost.trim() === "" || Number.isNaN(Number(cost)))) {
      toast.error("Enter the supplier cost, or switch to a fixed price.");
      return;
    }
    setBusy(true);
    try {
      const saved = await save({ data: parsed.data });
      await qc.invalidateQueries({ queryKey: ["admin"] });
      await qc.invalidateQueries({ queryKey: ["products"] });
      await qc.invalidateQueries({ queryKey: ["product"] });
      toast.success(`Saved. Shop price: ${saved.price_kes > 0 ? formatKES(saved.price_kes) : "not set"}.`);
      if (!existing) await navigate({ to: "/admin/products/$id", params: { id: saved.id }, replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <Link to="/admin/products" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy">
        <ArrowLeft className="size-4" /> All products
      </Link>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-navy">{existing ? "Edit product" : "New product"}</h1>
        {existing && (
          <Button asChild variant="outline" size="sm">
            <Link to="/shop/$slug" params={{ slug: existing.slug }} target="_blank">
              View in shop <ExternalLink />
            </Link>
          </Button>
        )}
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <ImageUpload folder="products" name={name || "product"} value={image} onChange={setImage} label="Product photo" />

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <Label htmlFor="name">Product name</Label>
              <Input
                id="name"
                value={name}
                maxLength={200}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!slugTouched) setSlug(slugify(e.target.value, 160));
                }}
              />
            </div>
            <div>
              <Label htmlFor="brand">Brand</Label>
              <Input id="brand" value={brand} maxLength={80} onChange={(e) => setBrand(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="cat">Category</Label>
              <select id="cat" value={category} onChange={(e) => setCategory(e.target.value)} className="h-10 w-full rounded-md border bg-background px-3 text-sm">
                {CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="desc">Short description</Label>
              <Textarea id="desc" rows={3} maxLength={600} value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="slug">Web address</Label>
              <Input
                id="slug"
                value={slug}
                disabled={Boolean(existing)}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value, 160));
                }}
              />
              <p className="mt-1 text-xs text-muted-foreground">
                {existing ? "Fixed after creation so existing links keep working." : `lomiaenergy.com/shop/${slug || "…"}`}
              </p>
            </div>
          </div>

          <div>
            <p className="text-sm font-medium">Specifications</p>
            <p className="text-xs text-muted-foreground">Shown on the product page, for example “Power: 585 W”. Use “Includes” to list what is in a kit.</p>
            <div className="mt-3 space-y-2">
              {specs.map(([k, v], i) => (
                <div key={i} className="flex gap-2">
                  <Input
                    value={k}
                    placeholder="Name"
                    aria-label="Specification name"
                    className="w-2/5"
                    onChange={(e) => setSpecs(specs.map((s, j) => (j === i ? [e.target.value, s[1]] : s)))}
                  />
                  <Input
                    value={v}
                    placeholder="Value"
                    aria-label="Specification value"
                    onChange={(e) => setSpecs(specs.map((s, j) => (j === i ? [s[0], e.target.value] : s)))}
                  />
                  <Button type="button" variant="ghost" size="icon" aria-label="Remove row" onClick={() => setSpecs(specs.filter((_, j) => j !== i))}>
                    <X />
                  </Button>
                </div>
              ))}
              <Button type="button" variant="outline" size="sm" onClick={() => setSpecs([...specs, ["", ""]])}>
                <Plus /> Add specification
              </Button>
            </div>
          </div>
        </div>

        <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
          <div className="space-y-4 rounded-2xl border bg-card p-5">
            <label className="flex items-center justify-between gap-3 text-sm font-medium">
              Visible in shop
              <Switch checked={active} onCheckedChange={setActive} />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm font-medium">
              Featured on home page
              <Switch checked={featured} onCheckedChange={setFeatured} />
            </label>
            <div>
              <Label htmlFor="sort">Display order</Label>
              <Input id="sort" type="number" value={sort} onChange={(e) => setSort(e.target.value)} />
              <p className="mt-1 text-xs text-muted-foreground">Lower numbers appear first.</p>
            </div>
          </div>

          <div className="space-y-4 rounded-2xl border bg-card p-5">
            <p className="text-sm font-semibold">Pricing</p>
            <label className="flex items-center justify-between gap-3 text-sm">
              Quote only (hide price)
              <Switch checked={onRequest} onCheckedChange={setOnRequest} />
            </label>
            <label className="flex items-center justify-between gap-3 text-sm">
              Price from supplier cost
              <Switch checked={useCost} onCheckedChange={setUseCost} />
            </label>
            {useCost ? (
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input type="number" min={0} step="0.01" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="Cost" aria-label="Supplier cost" />
                  <select value={currency} onChange={(e) => setCurrency(e.target.value as "USD" | "EUR" | "KES")} className="h-10 rounded-md border bg-background px-2 text-sm" aria-label="Currency">
                    <option>USD</option>
                    <option>EUR</option>
                    <option>KES</option>
                  </select>
                </div>
                <p className="text-xs text-muted-foreground">
                  The shop price is worked out automatically from this cost using the current exchange rate, margin and VAT.
                  {existing ? ` Current shop price: ${formatKES(existing.price_kes)}.` : ""}
                </p>
              </div>
            ) : (
              <div>
                <Label htmlFor="price">Shop price (KSh, VAT inclusive)</Label>
                <Input id="price" type="number" min={0} value={price} onChange={(e) => setPrice(e.target.value)} />
              </div>
            )}
          </div>

          <Button variant="navy" className="w-full" disabled={busy} onClick={submit}>
            {busy ? <Loader2 className="animate-spin" /> : <Save />}
            Save product
          </Button>
        </aside>
      </div>
    </>
  );
}
