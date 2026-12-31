import { createMiddleware } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/** Any authorised staff member (administrator or moderator). */
export const requireStaff = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ context, next }) => {
    const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
    const roles = (data ?? []).map((r) => r.role as string);
    if (error || !(roles.includes("admin") || roles.includes("moderator"))) {
      throw new Error("Staff access has not been authorised for this account.");
    }
    return next({ context: { roles } });
  });

/** Administrators only (products, prices and destructive actions). */
export const requireAdmin = createMiddleware({ type: "function" })
  .middleware([requireSupabaseAuth])
  .server(async ({ context, next }) => {
    const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
    const roles = (data ?? []).map((r) => r.role as string);
    if (error || !roles.includes("admin")) throw new Error("Administrator access is required for this action.");
    return next({ context: { roles } });
  });

/**
 * For plain API routes (not server functions): checks the Bearer token and that the user is an administrator.
 * Returns the user id, or a Response to send back.
 */
export async function authenticateAdminRequest(request: Request): Promise<{ userId: string } | Response> {
  const fail = (status: number, message: string) =>
    new Response(JSON.stringify({ error: message }), { status, headers: { "content-type": "application/json" } });
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return fail(500, "The server is missing its Supabase settings.");
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (token.split(".").length !== 3) return fail(401, "Please sign in again.");
  const { createClient } = await import("@supabase/supabase-js");
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      headers: { Authorization: `Bearer ${token}` },
      fetch: (input, init) => {
        const h = new Headers(init?.headers);
        if (key.startsWith("sb_") && h.get("Authorization") === `Bearer ${key}`) h.delete("Authorization");
        h.set("apikey", key);
        return fetch(input, { ...init, headers: h });
      },
    },
  });
  const { data: claims, error } = await client.auth.getClaims(token);
  const userId = claims?.claims?.sub;
  if (error || !userId) return fail(401, "Please sign in again.");
  const { data: roles, error: roleError } = await client.from("user_roles").select("role").eq("user_id", userId);
  if (roleError || !(roles ?? []).some((r) => r.role === "admin")) return fail(403, "Only administrators can use the proposal assistant.");
  return { userId };
}
