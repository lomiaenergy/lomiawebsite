import { t as createMiddleware } from "./createMiddleware-B_4t7rW1.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DwqC0mpS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-auth-CsRNug4Y.js
/** Any authorised staff member (administrator or moderator). */
var requireStaff = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	const roles = (data ?? []).map((r) => r.role);
	if (error || !(roles.includes("admin") || roles.includes("moderator"))) throw new Error("Staff access has not been authorised for this account.");
	return next({ context: { roles } });
});
/** Administrators only (products, prices and destructive actions). */
var requireAdmin = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	const roles = (data ?? []).map((r) => r.role);
	if (error || !roles.includes("admin")) throw new Error("Administrator access is required for this action.");
	return next({ context: { roles } });
});
//#endregion
export { requireStaff as n, requireAdmin as t };
