import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  short_description: string;
  specs: Record<string, string>;
  image_url: string;
  price_kes: number;
  price_on_request: boolean;
  featured: boolean;
}

const PRODUCT_COLUMNS = "id, slug, name, brand, category, short_description, specs, image_url, price_kes, price_on_request, featured";

function publicClient() {
  const url = process.env["SUPABASE_URL"]!;
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"]!;
  return createClient<Database>(url, key, {
    auth: { storage: undefined, persistSession: false, autoRefreshToken: false },
    global: {
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
}

export const listProducts = createServerFn({ method: "GET" }).handler(async (): Promise<Product[]> => {
  const { data, error } = await publicClient()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("sort_order", { ascending: true });
  if (error) throw new Error(`Could not load products: ${error.message}`);
  return (data ?? []) as Product[];
});

export const getProduct = createServerFn({ method: "GET" })
  .inputValidator((input: { slug: string }) => z.object({ slug: z.string().min(1).max(200) }).parse(input))
  .handler(async ({ data }): Promise<Product | null> => {
    const { data: row, error } = await publicClient()
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("slug", data.slug)
      .maybeSingle();
    if (error) throw new Error(`Could not load product: ${error.message}`);
    return (row as Product | null) ?? null;
  });

const phoneSchema = z
  .string()
  .trim()
  .transform((v) => v.replace(/[\s-]/g, ""))
  .refine((v) => /^(\+?254|0)(7|1)\d{8}$/.test(v), "Enter a valid Kenyan phone number");

const orderInput = z.object({
  items: z
    .array(z.object({ productId: z.string().uuid(), quantity: z.number().int().min(1).max(500) }))
    .min(1)
    .max(60),
  customer: z.object({
    name: z.string().trim().min(2).max(120),
    phone: phoneSchema,
    email: z.string().trim().email().max(160).optional().or(z.literal("")),
    county: z.string().trim().min(2).max(60),
    town: z.string().trim().min(2).max(80),
    address: z.string().trim().max(300).optional().or(z.literal("")),
    fulfilment: z.enum(["delivery", "pickup_lodwar", "pickup_nairobi"]),
    wantsInstallation: z.boolean(),
    notes: z.string().trim().max(1000).optional().or(z.literal("")),
  }),
});

export type OrderInput = z.input<typeof orderInput>;

export const createOrder = createServerFn({ method: "POST" })
  .inputValidator((input: OrderInput) => orderInput.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Merge duplicate lines, then price everything from the database (never trust the browser).
    const qty = new Map<string, number>();
    for (const i of data.items) qty.set(i.productId, (qty.get(i.productId) ?? 0) + i.quantity);
    const ids = [...qty.keys()];

    const { data: products, error: pErr } = await supabaseAdmin
      .from("products")
      .select("id, name, price_kes, is_active, price_on_request")
      .in("id", ids);
    if (pErr) throw new Error(`Could not price your order: ${pErr.message}`);
    const active = (products ?? []).filter((p) => p.is_active);
    if (active.length !== ids.length) throw new Error("Some items in your cart are no longer available.");
    if (active.some((p) => p.price_on_request || p.price_kes <= 0)) {
      throw new Error("Some items need a quote before they can be ordered. Please remove them from your cart.");
    }

    const lines = active.map((p) => {
      const quantity = Math.min(500, qty.get(p.id) ?? 1);
      return {
        product_id: p.id,
        product_name: p.name,
        unit_price_kes: p.price_kes,
        quantity,
        line_total_kes: p.price_kes * quantity,
      };
    });
    const subtotal = lines.reduce((s, l) => s + l.line_total_kes, 0);
    const c = data.customer;

    const { data: order, error: oErr } = await supabaseAdmin
      .from("orders")
      .insert({
        customer_name: c.name,
        phone: c.phone,
        email: c.email || null,
        county: c.county,
        town: c.town,
        address: c.address || null,
        fulfilment: c.fulfilment,
        wants_installation: c.wantsInstallation,
        notes: c.notes || null,
        subtotal_kes: subtotal,
        total_kes: subtotal,
      })
      .select("id, order_number")
      .single();
    if (oErr || !order) throw new Error(`Could not create your order: ${oErr?.message ?? "unknown error"}`);

    const { error: iErr } = await supabaseAdmin
      .from("order_items")
      .insert(lines.map((l) => ({ ...l, order_id: order.id })));
    if (iErr) {
      await supabaseAdmin.from("orders").delete().eq("id", order.id);
      throw new Error(`Could not save your order items: ${iErr.message}`);
    }

    return { id: order.id, orderNumber: order.order_number };
  });

export interface OrderView {
  id: string;
  orderNumber: string;
  customerName: string;
  phoneMasked: string;
  town: string;
  county: string;
  fulfilment: string;
  wantsInstallation: boolean;
  totalKes: number;
  status: string;
  mpesaCode: string | null;
  createdAt: string;
  items: { name: string; quantity: number; unitPriceKes: number; lineTotalKes: number }[];
}

function maskPhone(p: string) {
  return p.length > 6 ? `${p.slice(0, 4)}•••${p.slice(-3)}` : p;
}

export const getOrder = createServerFn({ method: "GET" })
  .inputValidator((input: { id: string }) => z.object({ id: z.string().uuid() }).parse(input))
  .handler(async ({ data }): Promise<OrderView | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: o, error } = await supabaseAdmin
      .from("orders")
      .select(
        "id, order_number, customer_name, phone, town, county, fulfilment, wants_installation, total_kes, status, mpesa_code, created_at, order_items(product_name, quantity, unit_price_kes, line_total_kes)",
      )
      .eq("id", data.id)
      .maybeSingle();
    if (error) throw new Error(`Could not load order: ${error.message}`);
    if (!o) return null;
    return {
      id: o.id,
      orderNumber: o.order_number,
      customerName: o.customer_name.split(" ")[0] ?? o.customer_name,
      phoneMasked: maskPhone(o.phone),
      town: o.town,
      county: o.county,
      fulfilment: o.fulfilment,
      wantsInstallation: o.wants_installation,
      totalKes: o.total_kes,
      status: o.status,
      mpesaCode: o.mpesa_code,
      createdAt: o.created_at,
      items: (o.order_items ?? []).map((i) => ({
        name: i.product_name,
        quantity: i.quantity,
        unitPriceKes: i.unit_price_kes,
        lineTotalKes: i.line_total_kes,
      })),
    };
  });

const paymentInput = z.object({
  orderId: z.string().uuid(),
  mpesaCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{10}$/, "M-Pesa codes are 10 letters and numbers, e.g. TKL4ABC123"),
  mpesaPhone: phoneSchema,
});

export const submitPayment = createServerFn({ method: "POST" })
  .inputValidator((input: z.input<typeof paymentInput>) => paymentInput.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: updated, error } = await supabaseAdmin
      .from("orders")
      .update({
        mpesa_code: data.mpesaCode,
        mpesa_phone: data.mpesaPhone,
        status: "payment_submitted",
        payment_submitted_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", data.orderId)
      .eq("status", "awaiting_payment")
      .select("id")
      .maybeSingle();
    if (error) {
      if (error.code === "23505") throw new Error("This M-Pesa code has already been used for another order.");
      throw new Error(`Could not save your payment: ${error.message}`);
    }
    if (!updated) throw new Error("This order is not waiting for payment any more.");
    return { ok: true };
  });
