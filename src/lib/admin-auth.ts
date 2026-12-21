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
