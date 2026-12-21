import { c as stringType, n as booleanType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as requireAdmin } from "./admin-auth-CsRNug4Y.mjs";
import { n as productInputSchema } from "./product-admin-B_YfZ2dR.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-admin.functions-COnEUr02.js
var adminListProducts_createServerFn_handler = createServerRpc({
	id: "f7279e589128373eda965b7a66948b82e8a8641d5860c280078941941f1bb2e1",
	name: "adminListProducts",
	filename: "src/lib/product-admin.functions.ts"
}, (opts) => adminListProducts.__executeServer(opts));
var adminListProducts = createServerFn({ method: "GET" }).middleware([requireAdmin]).handler(adminListProducts_createServerFn_handler, async () => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const [{ data: products, error }, { data: costs }] = await Promise.all([supabaseAdmin.from("products").select("id, slug, name, brand, category, image_url, price_kes, price_on_request, featured, is_active").order("category").order("sort_order").limit(1e3), supabaseAdmin.from("product_costs").select("product_id").limit(2e3)]);
	if (error) throw new Error("Could not load products.");
	const withCost = new Set((costs ?? []).map((c) => c.product_id));
	return (products ?? []).map((p) => ({
		...p,
		has_cost: withCost.has(p.id)
	}));
});
var adminGetProduct_createServerFn_handler = createServerRpc({
	id: "faf42cea3b0508eabe526069b79baf244f57731a02c2ca355c87cd4750e53686",
	name: "adminGetProduct",
	filename: "src/lib/product-admin.functions.ts"
}, (opts) => adminGetProduct.__executeServer(opts));
var adminGetProduct = createServerFn({ method: "GET" }).middleware([requireAdmin]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(adminGetProduct_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const [{ data: p, error }, { data: c }] = await Promise.all([supabaseAdmin.from("products").select("*").eq("id", data.id).maybeSingle(), supabaseAdmin.from("product_costs").select("cost, currency").eq("product_id", data.id).maybeSingle()]);
	if (error) throw new Error("Could not load this product.");
	if (!p) return null;
	const specs = {};
	for (const [k, v] of Object.entries(p.specs ?? {})) specs[k] = String(v ?? "");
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
		currency: c?.currency ?? "KES"
	};
});
var adminSaveProduct_createServerFn_handler = createServerRpc({
	id: "9b360033c2c60a3efb391a898d057f5a20b5cfd48afc832d58c90a07811bd339",
	name: "adminSaveProduct",
	filename: "src/lib/product-admin.functions.ts"
}, (opts) => adminSaveProduct.__executeServer(opts));
var adminSaveProduct = createServerFn({ method: "POST" }).middleware([requireAdmin]).inputValidator((v) => productInputSchema.parse(v)).handler(adminSaveProduct_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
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
		price_kes: data.price_kes
	};
	let id = data.id;
	if (id) {
		const { error } = await supabaseAdmin.from("products").update(row).eq("id", id);
		if (error) throw new Error("Could not save the product. Please try again.");
	} else {
		const { data: created, error } = await supabaseAdmin.from("products").insert({
			...row,
			slug: data.slug
		}).select("id").single();
		if (error) {
			if (error.code === "23505") throw new Error("Another product already uses that web address. Change it and save again.");
			throw new Error("Could not create the product. Please try again.");
		}
		id = created.id;
	}
	if (data.cost !== null) {
		const { error } = await supabaseAdmin.from("product_costs").upsert({
			product_id: id,
			cost: data.cost,
			currency: data.currency
		});
		if (error) throw new Error("The product saved but the cost could not be updated.");
	} else await supabaseAdmin.from("product_costs").delete().eq("product_id", id);
	const { data: after } = await supabaseAdmin.from("products").select("price_kes, slug").eq("id", id).single();
	return {
		id,
		slug: after?.slug ?? data.slug,
		price_kes: after?.price_kes ?? data.price_kes
	};
});
var adminSetProductActive_createServerFn_handler = createServerRpc({
	id: "004db969c9c7b0ff858157ffd93e67cb089084d84e4abd03e9ca474b8cc75770",
	name: "adminSetProductActive",
	filename: "src/lib/product-admin.functions.ts"
}, (opts) => adminSetProductActive.__executeServer(opts));
var adminSetProductActive = createServerFn({ method: "POST" }).middleware([requireAdmin]).inputValidator((v) => objectType({
	id: stringType().uuid(),
	is_active: booleanType()
}).parse(v)).handler(adminSetProductActive_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("products").update({ is_active: data.is_active }).eq("id", data.id);
	if (error) throw new Error("Could not update the product.");
	return { ok: true };
});
//#endregion
export { adminGetProduct_createServerFn_handler, adminListProducts_createServerFn_handler, adminSaveProduct_createServerFn_handler, adminSetProductActive_createServerFn_handler };
