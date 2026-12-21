import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { sitemapPostSlugs, sitemapProductSlugs } from "@/lib/sitemap-products";
import type { Database } from "@/integrations/supabase/types";

const BASE_URL = "https://lomiaenergy.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        try {
          const router = await getRouterInstance();
          const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
          const routeId = "/shop/$slug";
          if (isSitemapRouteIncluded(router.routesById[routeId])) {
            const { createClient } = await import("@supabase/supabase-js");
            const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
            const url = process.env["SUPABASE_URL"];
            if (!key || !url) throw new Error("Public catalogue configuration is unavailable");
            const client = createClient<Database>(url, key, {
              auth: { persistSession: false, autoRefreshToken: false },
              global: { fetch: (input, init) => {
                const headers = new Headers(init?.headers);
                if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
                headers.set("apikey", key);
                return fetch(input, { ...init, headers });
              } },
            });
            for (const slug of await sitemapProductSlugs(client)) {
              const location = router.buildLocation({ to: "/shop/$slug", params: { slug }, search: () => ({}), hash: "" });
              const path = sitemapPathForLocation(router, location, routeId);
              if (path) entries.push({ path });
            }
            for (const slug of await sitemapPostSlugs(client)) {
              const location = router.buildLocation({ to: "/news/$slug", params: { slug }, search: () => ({}), hash: "" });
              const path = sitemapPathForLocation(router, location, routeId);
              if (path) entries.push({ path });
            }
          }
          if (entries.length === 0) return new Response("No pages are included in this sitemap", { status: 404, headers: { "Cache-Control": "no-store" } });
          return new Response(sitemapXML(BASE_URL, entries), {
            headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
          });
        } catch {
          // Never serve partial XML when any catalogue page cannot be read.
          return new Response("Sitemap temporarily unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
        }
      },
    },
  },
});