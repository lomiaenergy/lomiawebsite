import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Newspaper } from "lucide-react";
import { PostCard } from "@/components/news/post-card";
import { PageHero } from "@/components/site/page-hero";
import { Button } from "@/components/ui/button";
import { NEWS_CATEGORIES } from "@/lib/news";
import { postsQuery } from "@/lib/news.queries";

type NewsSearch = { category?: string | undefined };

export const Route = createFileRoute("/news/")({
  staticData: { sitemap: true },
  validateSearch: (s: Record<string, unknown>): NewsSearch => ({
    category: typeof s["category"] === "string" && NEWS_CATEGORIES.some((c) => c.id === s["category"]) ? (s["category"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "News & press releases | Lomia Energy" },
      { name: "description", content: "Press releases, project stories and solar guides from Lomia Energy, Kenya's solar EPC partner." },
      { property: "og:title", content: "Lomia Energy news & press releases" },
      { property: "og:type", content: "website" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery()),
  component: NewsPage,
});

function NewsPage() {
  const { category } = Route.useSearch();
  const { data: posts } = useSuspenseQuery(postsQuery());
  const list = category ? posts.filter((p) => p.category === category) : posts;
  const present = NEWS_CATEGORIES.filter((c) => posts.some((p) => p.category === c.id));

  return (
    <>
      <PageHero eyebrow="News" title="News & press releases">
        Company announcements, project stories and practical solar guides from the Lomia Energy team.
      </PageHero>
      <section className="container-site py-12">
        {posts.length === 0 ? (
          <div className="mx-auto max-w-md rounded-2xl border bg-card p-10 text-center shadow-soft">
            <Newspaper className="mx-auto size-10 text-navy/40" />
            <h2 className="mt-4 text-xl font-bold text-navy">No articles yet</h2>
            <p className="mt-2 text-sm text-muted-foreground">We will post announcements here soon. In the meantime, see our completed projects.</p>
            <Button asChild variant="navy" className="mt-6">
              <Link to="/projects">View projects</Link>
            </Button>
          </div>
        ) : (
          <>
            {present.length > 1 && (
              <div className="mb-8 flex flex-wrap gap-2">
                <Button asChild size="sm" variant={category ? "outline" : "navy"}>
                  <Link to="/news" search={{}}>All</Link>
                </Button>
                {present.map((c) => (
                  <Button key={c.id} asChild size="sm" variant={category === c.id ? "navy" : "outline"}>
                    <Link to="/news" search={{ category: c.id }}>{c.label}</Link>
                  </Button>
                ))}
              </div>
            )}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
