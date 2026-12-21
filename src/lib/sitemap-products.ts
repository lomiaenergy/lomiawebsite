import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

export async function sitemapProductSlugs(client: SupabaseClient<Database>): Promise<string[]> {
  const slugs: string[] = [];
  const pageSize = 1000;
  for (let offset = 0; ; ) {
    const { data, error } = await client.from("products").select("slug")
      .eq("is_active", true).order("id").range(offset, offset + pageSize - 1);
    if (error) throw new Error(`Could not load sitemap products: ${error.message}`);
    if (!data) throw new Error("Sitemap products returned no data");
    if (data.length === 0) break;
    slugs.push(...data.map((row) => row.slug));
    offset += data.length;
  }
  return slugs;
}
export async function sitemapPostSlugs(client: SupabaseClient<Database>): Promise<string[]> {
  const { data, error } = await client.from("posts").select("slug").order("published_at", { ascending: false }).limit(1000);
  if (error) throw new Error(`Could not load sitemap posts: ${error.message}`);
  return (data ?? []).map((row) => row.slug);
}
