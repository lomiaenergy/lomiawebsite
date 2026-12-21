import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireStaff } from "./admin-auth";
import { publicClient } from "./supabase-public";
import { postInputSchema, type AdminPostRow, type Post, type PostSummary } from "./news";

const SUMMARY_COLUMNS = "id, slug, title, excerpt, category, cover_image_url, published_at, author_name";
const POST_COLUMNS = `${SUMMARY_COLUMNS}, body, attachment_url, attachment_name, updated_at`;

/* ---------------------------------------------------------------- public */

export const listPosts = createServerFn({ method: "GET" })
  .inputValidator((v: { limit?: number } | undefined) => z.object({ limit: z.number().int().min(1).max(100).optional() }).parse(v ?? {}))
  .handler(async ({ data }): Promise<PostSummary[]> => {
    // Row Level Security only returns published posts whose publish date has arrived.
    let q = publicClient().from("posts").select(SUMMARY_COLUMNS).order("published_at", { ascending: false });
    if (data.limit) q = q.limit(data.limit);
    const { data: rows, error } = await q;
    if (error) throw new Error("Could not load news right now.");
    return (rows ?? []) as PostSummary[];
  });

export const getPost = createServerFn({ method: "GET" })
  .inputValidator((v: { slug: string }) => z.object({ slug: z.string().min(1).max(160) }).parse(v))
  .handler(async ({ data }): Promise<Post | null> => {
    const { data: row, error } = await publicClient().from("posts").select(POST_COLUMNS).eq("slug", data.slug).maybeSingle();
    if (error) throw new Error("Could not load this article right now.");
    return (row as Post | null) ?? null;
  });

/** Slugs for the sitemap. */
export async function publishedPostSlugs(): Promise<string[]> {
  const { data } = await publicClient().from("posts").select("slug").order("published_at", { ascending: false }).limit(500);
  return (data ?? []).map((r) => r.slug);
}

/* ----------------------------------------------------------------- admin */

export const adminListPosts = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .handler(async (): Promise<AdminPostRow[]> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data, error } = await supabaseAdmin
      .from("posts")
      .select("id, slug, title, category, status, published_at, updated_at, cover_image_url")
      .order("updated_at", { ascending: false })
      .limit(300);
    if (error) throw new Error("Could not load articles.");
    return data ?? [];
  });

export interface AdminPost extends Post {
  status: string;
}

export const adminGetPost = createServerFn({ method: "GET" })
  .middleware([requireStaff])
  .inputValidator((v: { id: string }) => z.object({ id: z.string().uuid() }).parse(v))
  .handler(async ({ data }): Promise<AdminPost | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: row, error } = await supabaseAdmin.from("posts").select(`${POST_COLUMNS}, status`).eq("id", data.id).maybeSingle();
    if (error) throw new Error("Could not load this article.");
    return (row as AdminPost | null) ?? null;
  });

export const adminSavePost = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((v: unknown) => postInputSchema.parse(v))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const publishedAt = data.status === "published" ? data.published_at ?? new Date().toISOString() : data.published_at;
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
      author_name: data.author_name,
    };
    const result = data.id
      ? await supabaseAdmin.from("posts").update(row).eq("id", data.id).select("id, slug").single()
      : await supabaseAdmin.from("posts").insert({ ...row, created_by: context.userId }).select("id, slug").single();
    if (result.error) {
      if (result.error.code === "23505") throw new Error("Another article already uses that web address. Change it and save again.");
      throw new Error("Could not save the article. Please try again.");
    }
    return { id: result.data.id, slug: result.data.slug };
  });

export const adminDeletePost = createServerFn({ method: "POST" })
  .middleware([requireStaff])
  .inputValidator((v: { id: string }) => z.object({ id: z.string().uuid() }).parse(v))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("posts").delete().eq("id", data.id);
    if (error) throw new Error("Could not delete the article.");
    return { ok: true };
  });
