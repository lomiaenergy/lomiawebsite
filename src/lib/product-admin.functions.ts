import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireAdmin } from "./admin-auth";
import { productInputSchema, type AdminProduct, type AdminProductRow } from "./product-admin";

export const adminListProducts = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .handler(async (): Promise<AdminProductRow[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [{ data: products, error }, { data: costs }] = await Promise.all([
      supabaseAdmin
        .from("products")
        .select("id, slug, name, brand, category, image_url, price_kes, price_on_request, featured, is_active")
        .order("category")
        .order("sort_order")
        .limit(1000),
      supabaseAdmin.from("product_costs").select("product_id").limit(2000),
    ]);
    if (error) throw new Error("Could not load products.");
    const withCost = new Set((costs ?? []).map((c) => c.product_id));
    return (products ?? []).map((p) => ({ ...p, has_cost: withCost.has(p.id) }));
  });

export const adminGetProduct = createServerFn({ method: "GET" })
  .middleware([requireAdmin])
  .inputValidator((v: { id: string }) => z.object({ id: z.string().uuid() }).parse(v))
  .handler(async ({ data }): Promise<AdminProduct | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const [{ data: p, error }, { data: c }] = await Promise.all([
      supabaseAdmin.from("products").select("*").eq("id", data.id).maybeSingle(),
      supabaseAdmin.from("product_costs").select("cost, currency").eq("product_id", data.id).maybeSingle(),
    ]);
    if (error) throw new Error("Could not load this product.");
    if (!p) return null;
    const specs: Record<string, string> = {};
    for (const [k, v] of Object.entries((p.specs ?? {}) as Record<string, unknown>)) specs[k] = String(v ?? "");
    return {
      id: p.id,
      slug: p.slug,
      name: p.name,
      brand: p.brand,
      category: p.category,
      image_url: p.image_url,
      price_kes: p.price_kes,
      price_on_request: p.price_on_request,
      featured: p.featured,
      is_active: p.is_active,
      short_description: p.short_description,
      specs,
      sort_order: p.sort_order,
      cost: c ? Number(c.cost) : null,
      currency: (c?.currency as "USD" | "EUR" | "KES") ?? "KES",
    };
  });

export const adminSaveProduct = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((v: unknown) => productInputSchema.parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const row = {
      name: data.name,
      brand: data.brand,
      category: data.category,
      short_description: data.short_description,
      specs: data.specs,
      image_url: data.image_url,
      featured: data.featured,
      is_active: data.is_active,
      sort_order: data.sort_order,
      price_on_request: data.price_on_request,
      price_kes: data.price_kes,
    };
    let id = data.id;
    if (id) {
      // The web address stays fixed after creation so existing links and Google results keep working.
      const { error } = await supabaseAdmin.from("products").update(row).eq("id", id);
      if (error) throw new Error("Could not save the product. Please try again.");
    } else {
      const { data: created, error } = await supabaseAdmin.from("products").insert({ ...row, slug: data.slug }).select("id").single();
      if (error) {
        if (error.code === "23505") throw new Error("Another product already uses that web address. Change it and save again.");
        throw new Error("Could not create the product. Please try again.");
      }
      id = created.id;
    }
    // A cost makes the price follow the exchange rate, margin and VAT automatically (a database trigger recalculates it).
    if (data.cost !== null) {
      const { error } = await supabaseAdmin.from("product_costs").upsert({ product_id: id, cost: data.cost, currency: data.currency });
      if (error) throw new Error("The product saved but the cost could not be updated.");
    } else {
      await supabaseAdmin.from("product_costs").delete().eq("product_id", id);
    }
    const { data: after } = await supabaseAdmin.from("products").select("price_kes, slug").eq("id", id).single();
    return { id, slug: after?.slug ?? data.slug, price_kes: after?.price_kes ?? data.price_kes };
  });

export const adminSetProductActive = createServerFn({ method: "POST" })
  .middleware([requireAdmin])
  .inputValidator((v: { id: string; is_active: boolean }) => z.object({ id: z.string().uuid(), is_active: z.boolean() }).parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("products").update({ is_active: data.is_active }).eq("id", data.id);
    if (error) throw new Error("Could not update the product.");
    return { ok: true };
  });
