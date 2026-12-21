import { a as numberType, c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
import { a as hasTrackerAccess, c as projectSchema, i as equipmentSchema, l as serviceSchema, o as paymentSchema } from "./tracker-CFPVFS8Y.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createMiddleware } from "./createMiddleware-B_4t7rW1.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DwqC0mpS.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tracker.functions-BH8i5gi5.js
var requireTracker = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	const roles = (data ?? []).map((r) => r.role);
	if (error || !hasTrackerAccess(roles)) throw new Error("Staff access has not been authorised for this account.");
	return next({ context: {
		roles,
		isAdmin: roles.includes("admin")
	} });
});
var staffIdentity_createServerFn_handler = createServerRpc({
	id: "548df051df572355d396d9c09339849a1ae96b2e976a1d4f838e1d77902d2dcb",
	name: "staffIdentity",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => staffIdentity.__executeServer(opts));
var staffIdentity = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(staffIdentity_createServerFn_handler, async ({ context }) => {
	const [{ data: roles }, { data: profile }] = await Promise.all([context.supabase.from("user_roles").select("role").eq("user_id", context.userId), context.supabase.from("profiles").select("display_name").eq("id", context.userId).maybeSingle()]);
	return {
		roles: (roles ?? []).map((r) => r.role),
		displayName: profile?.display_name ?? "",
		userId: context.userId
	};
});
var trackerList_createServerFn_handler = createServerRpc({
	id: "173a5f3bba50db3f16ca35aa97f6aaad022966d23bd583d4ee91bfcd21caa373",
	name: "trackerList",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => trackerList.__executeServer(opts));
var trackerList = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({
	page: numberType().int().min(0).max(1e5),
	search: stringType().trim().max(160),
	stage: stringType().max(30)
}).parse(v)).handler(trackerList_createServerFn_handler, async ({ data, context }) => {
	let q = context.supabase.from("installation_projects").select("*", { count: "exact" }).order("created_at", { ascending: false });
	const term = data.search.replace(/[%,()]/g, "").trim();
	if (term) q = q.or(`customer_name.ilike.%${term}%,site_name.ilike.%${term}%,phone.ilike.%${term}%,location.ilike.%${term}%,project_number.ilike.%${term}%`);
	if (data.stage) q = q.eq("status", data.stage);
	const { data: projects, count, error } = await q.range(data.page * 30, data.page * 30 + 29);
	if (error) throw new Error("Could not load projects.");
	return {
		projects: projects ?? [],
		count: count ?? 0
	};
});
var trackerOverview_createServerFn_handler = createServerRpc({
	id: "c5b168dd8e945eee842f9ec21e8f86b8959ac6df6ad009e3c2eec74701593c0b",
	name: "trackerOverview",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => trackerOverview.__executeServer(opts));
var trackerOverview = createServerFn({ method: "GET" }).middleware([requireTracker]).handler(trackerOverview_createServerFn_handler, async ({ context }) => {
	const today = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
	const [active, services, scheduled, payments] = await Promise.all([
		context.supabase.from("installation_projects").select("id", {
			count: "exact",
			head: true
		}).not("status", "in", "(commissioned,cancelled)"),
		context.supabase.from("project_service_events").select("id", {
			count: "exact",
			head: true
		}).neq("status", "resolved"),
		context.supabase.from("installation_projects").select("id,project_number,site_name,installation_date,technician").in("status", ["scheduled", "installing"]).order("installation_date").limit(8),
		context.supabase.from("project_payments").select("id", {
			count: "exact",
			head: true
		}).eq("status", "planned").lt("due_on", today)
	]);
	if ([
		active,
		services,
		scheduled,
		payments
	].some((r) => r.error)) throw new Error("Could not load the project overview.");
	return {
		active: active.count ?? 0,
		openService: services.count ?? 0,
		overduePayments: payments.count ?? 0,
		scheduled: scheduled.data ?? []
	};
});
var trackerDetail_createServerFn_handler = createServerRpc({
	id: "f50e2afc72c53d92a51ae5cc77e73bfddbe1cef1f68ffe86f85eee80bca52ad9",
	name: "trackerDetail",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => trackerDetail.__executeServer(opts));
var trackerDetail = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(trackerDetail_createServerFn_handler, async ({ data, context }) => {
	const { data: project, error } = await context.supabase.from("installation_projects").select("*,project_equipment(*),project_payments(*),project_service_events(*)").eq("id", data.id).maybeSingle();
	if (error) throw new Error("Could not load the site history.");
	if (!project) throw new Error("Project not found.");
	const { data: history, error: historyError } = await context.supabase.from("project_history").select("*").eq("project_id", data.id).order("created_at", { ascending: false }).limit(100);
	if (historyError) throw new Error("Could not load the activity history.");
	return {
		project,
		history: history ?? []
	};
});
var saveTrackerProject_createServerFn_handler = createServerRpc({
	id: "170a59f19e8b0ae3c67e4c18061b47f6ae06c1c6749577e24685092aa28dac8c",
	name: "saveTrackerProject",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => saveTrackerProject.__executeServer(opts));
var saveTrackerProject = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => projectSchema.parse(v)).handler(saveTrackerProject_createServerFn_handler, async ({ data, context }) => {
	const { id, ...values } = data;
	const { data: row, error } = await (id ? context.supabase.from("installation_projects").update(values).eq("id", id) : context.supabase.from("installation_projects").insert({
		...values,
		created_by: context.userId
	})).select("id").single();
	if (error || !row) throw new Error("Could not save the project.");
	return row;
});
var addTrackerEquipment_createServerFn_handler = createServerRpc({
	id: "a25cee73f5020ff7f4a44d8b74681eebcad79a1fbdb5475ccd94c0a583e59731",
	name: "addTrackerEquipment",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => addTrackerEquipment.__executeServer(opts));
var addTrackerEquipment = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => equipmentSchema.parse(v)).handler(addTrackerEquipment_createServerFn_handler, async ({ data, context }) => {
	const { error } = await context.supabase.from("project_equipment").insert(data);
	if (error) throw new Error("Could not save the equipment.");
	return { ok: true };
});
var saveTrackerPayment_createServerFn_handler = createServerRpc({
	id: "98bc4847417534e76b8627e856dd434e1286a8bf424e65fc653ecb6332240d59",
	name: "saveTrackerPayment",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => saveTrackerPayment.__executeServer(opts));
var saveTrackerPayment = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => paymentSchema.parse(v)).handler(saveTrackerPayment_createServerFn_handler, async ({ data, context }) => {
	const { id, ...values } = data;
	const { data: row, error } = await (id ? context.supabase.from("project_payments").update(values).eq("id", id).eq("project_id", data.project_id) : context.supabase.from("project_payments").insert(values)).select("id").single();
	if (error || !row) throw new Error("Could not save the payment record.");
	return { ok: true };
});
var saveTrackerService_createServerFn_handler = createServerRpc({
	id: "2d4abbeb3e1fb0fe557dc3cb80749b9e783cc717bdc19ddea6a8c2cf77457b52",
	name: "saveTrackerService",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => saveTrackerService.__executeServer(opts));
var saveTrackerService = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => serviceSchema.parse(v)).handler(saveTrackerService_createServerFn_handler, async ({ data, context }) => {
	const { id, ...values } = data;
	const { data: row, error } = await (id ? context.supabase.from("project_service_events").update(values).eq("id", id).eq("project_id", data.project_id) : context.supabase.from("project_service_events").insert(values)).select("id").single();
	if (error || !row) throw new Error("Could not save the service record.");
	return { ok: true };
});
var trackerInbox_createServerFn_handler = createServerRpc({
	id: "a64036ea0635042a591332f22c7b4e94adb74c32725c0f7bf34fc701b6805009",
	name: "trackerInbox",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => trackerInbox.__executeServer(opts));
var trackerInbox = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({ page: numberType().int().min(0) }).parse(v)).handler(trackerInbox_createServerFn_handler, async ({ data, context }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const [quotes, orders] = await Promise.all([supabaseAdmin.from("quote_requests").select("*,installation_projects(id)", { count: "exact" }).order("created_at", { ascending: false }).range(data.page * 20, data.page * 20 + 19), supabaseAdmin.from("orders").select("id,order_number,customer_name,phone,email,town,county,total_kes,status,mpesa_code,wants_installation,created_at,installation_projects(id)", { count: "exact" }).order("created_at", { ascending: false }).range(data.page * 20, data.page * 20 + 19)]);
	if (quotes.error || orders.error) throw new Error("Could not load website enquiries and orders.");
	return {
		quotes: quotes.data ?? [],
		orders: orders.data ?? [],
		quoteCount: quotes.count ?? 0,
		orderCount: orders.count ?? 0,
		isAdmin: context.isAdmin
	};
});
var convertToProject_createServerFn_handler = createServerRpc({
	id: "597aca18e06c39b29dfc173d78cc62ff40fd743e42fe0a387e949f39208fd4ec",
	name: "convertToProject",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => convertToProject.__executeServer(opts));
var convertToProject = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => objectType({
	id: stringType().uuid(),
	source: enumType(["quote", "order"])
}).parse(v)).handler(convertToProject_createServerFn_handler, async ({ data, context }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	let values;
	if (data.source === "quote") {
		const { data: quote, error } = await supabaseAdmin.from("quote_requests").select("*").eq("id", data.id).single();
		if (error || !quote) throw new Error("Quote not found.");
		values = {
			customer_name: quote.name,
			phone: quote.contact,
			site_name: `${quote.name} — ${quote.project_type || "Solar installation"}`,
			location: quote.location || "To confirm",
			assessment: [quote.details, quote.sizing ? JSON.stringify(quote.sizing, null, 2) : ""].filter(Boolean).join("\n"),
			quote_request_id: quote.id
		};
	} else {
		const { data: order, error } = await supabaseAdmin.from("orders").select("*,order_items(product_name,quantity)").eq("id", data.id).single();
		if (error || !order) throw new Error("Order not found.");
		values = {
			customer_name: order.customer_name,
			phone: order.phone,
			email: order.email,
			site_name: `${order.customer_name} — ${order.order_number}`,
			location: `${order.town}, ${order.county}`,
			agreed_total_kes: order.total_kes,
			system_summary: order.order_items.map((i) => `${i.quantity} × ${i.product_name}`).join("\n"),
			order_id: order.id,
			payment_plan: `Order ${order.order_number}; payment status: ${order.status}. Verify receipts before recording payments.`
		};
	}
	const { data: row, error } = await context.supabase.from("installation_projects").insert({
		...values,
		created_by: context.userId
	}).select("id").single();
	if (error?.code === "23505") {
		const field = data.source === "quote" ? "quote_request_id" : "order_id";
		const { data: existing } = await context.supabase.from("installation_projects").select("id").eq(field, data.id).single();
		if (existing) return existing;
	}
	if (error || !row) throw new Error("Could not create the project from this enquiry.");
	return row;
});
var trackerTeam_createServerFn_handler = createServerRpc({
	id: "e737b2faba3a76da292f7ace875c446af4255bb5eb7b209fd29561a36e03abb5",
	name: "trackerTeam",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => trackerTeam.__executeServer(opts));
var trackerTeam = createServerFn({ method: "GET" }).middleware([requireTracker]).handler(trackerTeam_createServerFn_handler, async ({ context }) => {
	if (!context.isAdmin) return {
		profiles: [],
		roles: [],
		invitations: []
	};
	const [profiles, roles, invitations] = await Promise.all([
		context.supabase.from("profiles").select("id,display_name").order("created_at", { ascending: false }).limit(100),
		context.supabase.from("user_roles").select("user_id,role").order("user_id").limit(200),
		context.supabase.from("staff_invitations").select("email,role,claimed_at,claimed_by").order("created_at", { ascending: false }).limit(100)
	]);
	if (profiles.error || roles.error || invitations.error) throw new Error("Could not load staff access.");
	return {
		profiles: profiles.data ?? [],
		roles: roles.data ?? [],
		invitations: invitations.data ?? []
	};
});
var inviteTrackerStaff_createServerFn_handler = createServerRpc({
	id: "96f696e7c54c3b376e0aec49b13f66fd043534fcb84929c56819eda4143648a9",
	name: "inviteTrackerStaff",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => inviteTrackerStaff.__executeServer(opts));
var inviteTrackerStaff = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => objectType({
	email: stringType().trim().email().max(160),
	role: enumType(["admin", "moderator"])
}).parse(v)).handler(inviteTrackerStaff_createServerFn_handler, async ({ data, context }) => {
	if (!context.isAdmin) throw new Error("Only administrators can authorise staff.");
	const { error } = await context.supabase.rpc("invite_tracker_staff", {
		_email: data.email.toLowerCase(),
		_role: data.role
	});
	if (error?.code === "23505") throw new Error("This email already has a staff invitation.");
	if (error) throw new Error("Could not authorise this staff email.");
	return { ok: true };
});
var updateStaffName_createServerFn_handler = createServerRpc({
	id: "2849dba43a111149a2f0a562a39dda5c77bf82e91dda8e1fb7167b34faacc181",
	name: "updateStaffName",
	filename: "src/lib/tracker.functions.ts"
}, (opts) => updateStaffName.__executeServer(opts));
var updateStaffName = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((v) => objectType({ name: stringType().trim().min(2).max(120) }).parse(v)).handler(updateStaffName_createServerFn_handler, async ({ data, context }) => {
	const { error } = await context.supabase.from("profiles").update({ display_name: data.name }).eq("id", context.userId);
	if (error) throw new Error("Could not save your name.");
	return { ok: true };
});
//#endregion
export { addTrackerEquipment_createServerFn_handler, convertToProject_createServerFn_handler, inviteTrackerStaff_createServerFn_handler, saveTrackerPayment_createServerFn_handler, saveTrackerProject_createServerFn_handler, saveTrackerService_createServerFn_handler, staffIdentity_createServerFn_handler, trackerDetail_createServerFn_handler, trackerInbox_createServerFn_handler, trackerList_createServerFn_handler, trackerOverview_createServerFn_handler, trackerTeam_createServerFn_handler, updateStaffName_createServerFn_handler };
