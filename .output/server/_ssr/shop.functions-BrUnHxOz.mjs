import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as numberType, c as stringType, i as literalType, n as booleanType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop.functions-BrUnHxOz.js
var PRODUCT_COLUMNS = "id, slug, name, brand, category, short_description, specs, image_url, price_kes, price_on_request, featured";
function publicClient() {
	const url = process.env["SUPABASE_URL"];
	const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
	return createClient(url, key, {
		auth: {
			storage: void 0,
			persistSession: false,
			autoRefreshToken: false
		},
		global: { fetch: (input, init) => {
			const h = new Headers(init?.headers);
			if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
			h.set("apikey", key);
			return fetch(input, {
				...init,
				headers: h
			});
		} }
	});
}
var listProducts_createServerFn_handler = createServerRpc({
	id: "33d4a1191b9abd2d037a2654c3a135c5c598f43ed020d73a1fcc3faa561a9238",
	name: "listProducts",
	filename: "src/lib/shop.functions.ts"
}, (opts) => listProducts.__executeServer(opts));
var listProducts = createServerFn({ method: "GET" }).handler(listProducts_createServerFn_handler, async () => {
	const { data, error } = await publicClient().from("products").select(PRODUCT_COLUMNS).order("sort_order", { ascending: true });
	if (error) throw new Error(`Could not load products: ${error.message}`);
	return data ?? [];
});
var getProduct_createServerFn_handler = createServerRpc({
	id: "efa9437fe30eb9ca917623d47c09585b7a1971a47b7699f7c2e726a597367236",
	name: "getProduct",
	filename: "src/lib/shop.functions.ts"
}, (opts) => getProduct.__executeServer(opts));
var getProduct = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ slug: stringType().min(1).max(200) }).parse(input)).handler(getProduct_createServerFn_handler, async ({ data }) => {
	const { data: row, error } = await publicClient().from("products").select(PRODUCT_COLUMNS).eq("slug", data.slug).maybeSingle();
	if (error) throw new Error(`Could not load product: ${error.message}`);
	return row ?? null;
});
var phoneSchema = stringType().trim().transform((v) => v.replace(/[\s-]/g, "")).refine((v) => /^(\+?254|0)(7|1)\d{8}$/.test(v), "Enter a valid Kenyan phone number");
var orderInput = objectType({
	items: arrayType(objectType({
		productId: stringType().uuid(),
		quantity: numberType().int().min(1).max(500)
	})).min(1).max(60),
	customer: objectType({
		name: stringType().trim().min(2).max(120),
		phone: phoneSchema,
		email: stringType().trim().email().max(160).optional().or(literalType("")),
		county: stringType().trim().min(2).max(60),
		town: stringType().trim().min(2).max(80),
		address: stringType().trim().max(300).optional().or(literalType("")),
		fulfilment: enumType([
			"delivery",
			"pickup_lodwar",
			"pickup_nairobi"
		]),
		wantsInstallation: booleanType(),
		notes: stringType().trim().max(1e3).optional().or(literalType(""))
	})
});
var createOrder_createServerFn_handler = createServerRpc({
	id: "56192cebe8efff8635fc8f7510f9f58d0e1d9e4b80fe299b6535d6ffd499fac6",
	name: "createOrder",
	filename: "src/lib/shop.functions.ts"
}, (opts) => createOrder.__executeServer(opts));
var createOrder = createServerFn({ method: "POST" }).inputValidator((input) => orderInput.parse(input)).handler(createOrder_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const qty = /* @__PURE__ */ new Map();
	for (const i of data.items) qty.set(i.productId, (qty.get(i.productId) ?? 0) + i.quantity);
	const ids = [...qty.keys()];
	const { data: products, error: pErr } = await supabaseAdmin.from("products").select("id, name, price_kes, is_active, price_on_request").in("id", ids);
	if (pErr) throw new Error(`Could not price your order: ${pErr.message}`);
	const active = (products ?? []).filter((p) => p.is_active);
	if (active.length !== ids.length) throw new Error("Some items in your cart are no longer available.");
	if (active.some((p) => p.price_on_request || p.price_kes <= 0)) throw new Error("Some items need a quote before they can be ordered. Please remove them from your cart.");
	const lines = active.map((p) => {
		const quantity = Math.min(500, qty.get(p.id) ?? 1);
		return {
			product_id: p.id,
			product_name: p.name,
			unit_price_kes: p.price_kes,
			quantity,
			line_total_kes: p.price_kes * quantity
		};
	});
	const subtotal = lines.reduce((s, l) => s + l.line_total_kes, 0);
	const c = data.customer;
	const { data: order, error: oErr } = await supabaseAdmin.from("orders").insert({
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
		total_kes: subtotal
	}).select("id, order_number").single();
	if (oErr || !order) throw new Error(`Could not create your order: ${oErr?.message ?? "unknown error"}`);
	const { error: iErr } = await supabaseAdmin.from("order_items").insert(lines.map((l) => ({
		...l,
		order_id: order.id
	})));
	if (iErr) {
		await supabaseAdmin.from("orders").delete().eq("id", order.id);
		throw new Error(`Could not save your order items: ${iErr.message}`);
	}
	return {
		id: order.id,
		orderNumber: order.order_number
	};
});
function maskPhone(p) {
	return p.length > 6 ? `${p.slice(0, 4)}•••${p.slice(-3)}` : p;
}
var getOrder_createServerFn_handler = createServerRpc({
	id: "f08b065c84009432f9d33a68533b8991625a6c66b356c4600b11817dd9dae97a",
	name: "getOrder",
	filename: "src/lib/shop.functions.ts"
}, (opts) => getOrder.__executeServer(opts));
var getOrder = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ id: stringType().uuid() }).parse(input)).handler(getOrder_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: o, error } = await supabaseAdmin.from("orders").select("id, order_number, customer_name, phone, town, county, fulfilment, wants_installation, total_kes, status, mpesa_code, created_at, order_items(product_name, quantity, unit_price_kes, line_total_kes)").eq("id", data.id).maybeSingle();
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
			lineTotalKes: i.line_total_kes
		}))
	};
});
var paymentInput = objectType({
	orderId: stringType().uuid(),
	mpesaCode: stringType().trim().toUpperCase().regex(/^[A-Z0-9]{10}$/, "M-Pesa codes are 10 letters and numbers, e.g. TKL4ABC123"),
	mpesaPhone: phoneSchema
});
var submitPayment_createServerFn_handler = createServerRpc({
	id: "af0c664321e44a79377b87286bbc969171ececeafd1ad0ee3e6becf6236688a7",
	name: "submitPayment",
	filename: "src/lib/shop.functions.ts"
}, (opts) => submitPayment.__executeServer(opts));
var submitPayment = createServerFn({ method: "POST" }).inputValidator((input) => paymentInput.parse(input)).handler(submitPayment_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: updated, error } = await supabaseAdmin.from("orders").update({
		mpesa_code: data.mpesaCode,
		mpesa_phone: data.mpesaPhone,
		status: "payment_submitted",
		payment_submitted_at: (/* @__PURE__ */ new Date()).toISOString(),
		updated_at: (/* @__PURE__ */ new Date()).toISOString()
	}).eq("id", data.orderId).eq("status", "awaiting_payment").select("id").maybeSingle();
	if (error) {
		if (error.code === "23505") throw new Error("This M-Pesa code has already been used for another order.");
		throw new Error(`Could not save your payment: ${error.message}`);
	}
	if (!updated) throw new Error("This order is not waiting for payment any more.");
	return { ok: true };
});
//#endregion
export { createOrder_createServerFn_handler, getOrder_createServerFn_handler, getProduct_createServerFn_handler, listProducts_createServerFn_handler, submitPayment_createServerFn_handler };
