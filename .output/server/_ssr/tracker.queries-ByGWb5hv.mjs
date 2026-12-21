import { a as numberType, c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
import { a as hasTrackerAccess, c as projectSchema, i as equipmentSchema, l as serviceSchema, o as paymentSchema } from "./tracker-CFPVFS8Y.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createMiddleware } from "./createMiddleware-B_4t7rW1.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DwqC0mpS.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B5_rzRI_.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tracker.queries-ByGWb5hv.js
var requireTracker = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	const roles = (data ?? []).map((r) => r.role);
	if (error || !hasTrackerAccess(roles)) throw new Error("Staff access has not been authorised for this account.");
	return next({ context: {
		roles,
		isAdmin: roles.includes("admin")
	} });
});
var staffIdentity = createServerFn({ method: "GET" }).middleware([requireSupabaseAuth]).handler(createSsrRpc("548df051df572355d396d9c09339849a1ae96b2e976a1d4f838e1d77902d2dcb"));
var trackerList = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({
	page: numberType().int().min(0).max(1e5),
	search: stringType().trim().max(160),
	stage: stringType().max(30)
}).parse(v)).handler(createSsrRpc("173a5f3bba50db3f16ca35aa97f6aaad022966d23bd583d4ee91bfcd21caa373"));
var trackerOverview = createServerFn({ method: "GET" }).middleware([requireTracker]).handler(createSsrRpc("c5b168dd8e945eee842f9ec21e8f86b8959ac6df6ad009e3c2eec74701593c0b"));
var trackerDetail = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("f50e2afc72c53d92a51ae5cc77e73bfddbe1cef1f68ffe86f85eee80bca52ad9"));
var saveTrackerProject = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => projectSchema.parse(v)).handler(createSsrRpc("170a59f19e8b0ae3c67e4c18061b47f6ae06c1c6749577e24685092aa28dac8c"));
var addTrackerEquipment = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => equipmentSchema.parse(v)).handler(createSsrRpc("a25cee73f5020ff7f4a44d8b74681eebcad79a1fbdb5475ccd94c0a583e59731"));
var saveTrackerPayment = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => paymentSchema.parse(v)).handler(createSsrRpc("98bc4847417534e76b8627e856dd434e1286a8bf424e65fc653ecb6332240d59"));
var saveTrackerService = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => serviceSchema.parse(v)).handler(createSsrRpc("2d4abbeb3e1fb0fe557dc3cb80749b9e783cc717bdc19ddea6a8c2cf77457b52"));
var trackerInbox = createServerFn({ method: "GET" }).middleware([requireTracker]).inputValidator((v) => objectType({ page: numberType().int().min(0) }).parse(v)).handler(createSsrRpc("a64036ea0635042a591332f22c7b4e94adb74c32725c0f7bf34fc701b6805009"));
var convertToProject = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => objectType({
	id: stringType().uuid(),
	source: enumType(["quote", "order"])
}).parse(v)).handler(createSsrRpc("597aca18e06c39b29dfc173d78cc62ff40fd743e42fe0a387e949f39208fd4ec"));
var trackerTeam = createServerFn({ method: "GET" }).middleware([requireTracker]).handler(createSsrRpc("e737b2faba3a76da292f7ace875c446af4255bb5eb7b209fd29561a36e03abb5"));
var inviteTrackerStaff = createServerFn({ method: "POST" }).middleware([requireTracker]).inputValidator((v) => objectType({
	email: stringType().trim().email().max(160),
	role: enumType(["admin", "moderator"])
}).parse(v)).handler(createSsrRpc("96f696e7c54c3b376e0aec49b13f66fd043534fcb84929c56819eda4143648a9"));
var updateStaffName = createServerFn({ method: "POST" }).middleware([requireSupabaseAuth]).inputValidator((v) => objectType({ name: stringType().trim().min(2).max(120) }).parse(v)).handler(createSsrRpc("2849dba43a111149a2f0a562a39dda5c77bf82e91dda8e1fb7167b34faacc181"));
var identityQuery = () => queryOptions({
	queryKey: ["staff-identity"],
	queryFn: () => staffIdentity(),
	staleTime: 6e4,
	retry: false
});
var trackerListQuery = (page, search, stage) => queryOptions({
	queryKey: [
		"tracker",
		"list",
		page,
		search,
		stage
	],
	queryFn: () => trackerList({ data: {
		page,
		search,
		stage
	} })
});
var trackerOverviewQuery = () => queryOptions({
	queryKey: ["tracker", "overview"],
	queryFn: () => trackerOverview()
});
var trackerDetailQuery = (id) => queryOptions({
	queryKey: [
		"tracker",
		"detail",
		id
	],
	queryFn: () => trackerDetail({ data: { id } })
});
var trackerInboxQuery = (page) => queryOptions({
	queryKey: [
		"tracker",
		"inbox",
		page
	],
	queryFn: () => trackerInbox({ data: { page } })
});
var trackerTeamQuery = () => queryOptions({
	queryKey: ["tracker", "team"],
	queryFn: () => trackerTeam()
});
//#endregion
export { saveTrackerPayment as a, trackerDetailQuery as c, trackerOverviewQuery as d, trackerTeamQuery as f, inviteTrackerStaff as i, trackerInboxQuery as l, convertToProject as n, saveTrackerProject as o, updateStaffName as p, identityQuery as r, saveTrackerService as s, addTrackerEquipment as t, trackerListQuery as u };
