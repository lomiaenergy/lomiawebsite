import { a as numberType, c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createClient } from "../_libs/supabase__supabase-js.mjs";
import { a as postInputSchema } from "./news-aSPP7p3D.mjs";
import { n as requireStaff } from "./admin-auth-CsRNug4Y.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news.functions-C5nquTYY.js
/** Server-side client that uses the public (publishable) key, so Row Level Security applies. */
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
var SUMMARY_COLUMNS = "id, slug, title, excerpt, category, cover_image_url, published_at, author_name";
var POST_COLUMNS = `${SUMMARY_COLUMNS}, body, attachment_url, attachment_name, updated_at`;
var listPosts_createServerFn_handler = createServerRpc({
	id: "b4c1ffdb18bd4e27c0fe158750c44fcf12d228ae6dd85a389b46c0137090317a",
	name: "listPosts",
	filename: "src/lib/news.functions.ts"
}, (opts) => listPosts.__executeServer(opts));
var listPosts = createServerFn({ method: "GET" }).inputValidator((v) => objectType({ limit: numberType().int().min(1).max(100).optional() }).parse(v ?? {})).handler(listPosts_createServerFn_handler, async ({ data }) => {
	let q = publicClient().from("posts").select(SUMMARY_COLUMNS).order("published_at", { ascending: false });
	if (data.limit) q = q.limit(data.limit);
	const { data: rows, error } = await q;
	if (error) throw new Error("Could not load news right now.");
	return rows ?? [];
});
var getPost_createServerFn_handler = createServerRpc({
	id: "428f937860df33f904c8ef38f8d3f56fa48c2c61d5ba7f82c83b203b466a3ced",
	name: "getPost",
	filename: "src/lib/news.functions.ts"
}, (opts) => getPost.__executeServer(opts));
var getPost = createServerFn({ method: "GET" }).inputValidator((v) => objectType({ slug: stringType().min(1).max(160) }).parse(v)).handler(getPost_createServerFn_handler, async ({ data }) => {
	const { data: row, error } = await publicClient().from("posts").select(POST_COLUMNS).eq("slug", data.slug).maybeSingle();
	if (error) throw new Error("Could not load this article right now.");
	return row ?? null;
});
var adminListPosts_createServerFn_handler = createServerRpc({
	id: "ff0e6464c593b0675e57a67e9f6a27797254c73d5415b5ab6b56ffbe377f545b",
	name: "adminListPosts",
	filename: "src/lib/news.functions.ts"
}, (opts) => adminListPosts.__executeServer(opts));
var adminListPosts = createServerFn({ method: "GET" }).middleware([requireStaff]).handler(adminListPosts_createServerFn_handler, async () => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data, error } = await supabaseAdmin.from("posts").select("id, slug, title, category, status, published_at, updated_at, cover_image_url").order("updated_at", { ascending: false }).limit(300);
	if (error) throw new Error("Could not load articles.");
	return data ?? [];
});
var adminGetPost_createServerFn_handler = createServerRpc({
	id: "d21d9700d9f776d748b35bd2e0ccd05774ce05c240b8d400389beb300f5592a0",
	name: "adminGetPost",
	filename: "src/lib/news.functions.ts"
}, (opts) => adminGetPost.__executeServer(opts));
var adminGetPost = createServerFn({ method: "GET" }).middleware([requireStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(adminGetPost_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: row, error } = await supabaseAdmin.from("posts").select(`${POST_COLUMNS}, status`).eq("id", data.id).maybeSingle();
	if (error) throw new Error("Could not load this article.");
	return row ?? null;
});
var adminSavePost_createServerFn_handler = createServerRpc({
	id: "cfed00845b4372d422a965ac4659874183859a1f7486c3f0fbfd9d9919f5228b",
	name: "adminSavePost",
	filename: "src/lib/news.functions.ts"
}, (opts) => adminSavePost.__executeServer(opts));
var adminSavePost = createServerFn({ method: "POST" }).middleware([requireStaff]).inputValidator((v) => postInputSchema.parse(v)).handler(adminSavePost_createServerFn_handler, async ({ data, context }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const publishedAt = data.status === "published" ? data.published_at ?? (/* @__PURE__ */ new Date()).toISOString() : data.published_at;
	const row = {
		title: data.title,
		slug: data.slug,
		excerpt: data.excerpt,
		body: data.body,
		category: data.category,
		cover_image_url: data.cover_image_url,
		attachment_url: data.attachment_url,
		attachment_name: data.attachment_url ? data.attachment_name : null,
		status: data.status,
		published_at: publishedAt,
		author_name: data.author_name
	};
	const result = data.id ? await supabaseAdmin.from("posts").update(row).eq("id", data.id).select("id, slug").single() : await supabaseAdmin.from("posts").insert({
		...row,
		created_by: context.userId
	}).select("id, slug").single();
	if (result.error) {
		if (result.error.code === "23505") throw new Error("Another article already uses that web address. Change it and save again.");
		throw new Error("Could not save the article. Please try again.");
	}
	return {
		id: result.data.id,
		slug: result.data.slug
	};
});
var adminDeletePost_createServerFn_handler = createServerRpc({
	id: "81fa075918af0fbd88b877fa549cf93b090d9ad8be7a571a9f2c9b108a931f22",
	name: "adminDeletePost",
	filename: "src/lib/news.functions.ts"
}, (opts) => adminDeletePost.__executeServer(opts));
var adminDeletePost = createServerFn({ method: "POST" }).middleware([requireStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(adminDeletePost_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.from("posts").delete().eq("id", data.id);
	if (error) throw new Error("Could not delete the article.");
	return { ok: true };
});
//#endregion
export { adminDeletePost_createServerFn_handler, adminGetPost_createServerFn_handler, adminListPosts_createServerFn_handler, adminSavePost_createServerFn_handler, getPost_createServerFn_handler, listPosts_createServerFn_handler };
