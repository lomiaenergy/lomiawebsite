import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { ArrowLeft, Download, MessageCircle } from "lucide-react";
import { Markdown } from "@/components/news/markdown";
import { PostCard } from "@/components/news/post-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPostDate, newsCategoryLabel, readingMinutes } from "@/lib/news";
import { postQuery, postsQuery } from "@/lib/news.queries";
import { SITE, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/news/$slug")({
  staticData: { sitemap: true },
  loader: async ({ context, params }) => {
    const post = await context.queryClient.ensureQueryData(postQuery(params.slug));
    if (!post) throw notFound();
    await context.queryClient.ensureQueryData(postsQuery());
    return { title: post.title, excerpt: post.excerpt, image: post.cover_image_url, slug: post.slug, published: post.published_at };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Lomia Energy` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          ...(loaderData.published ? [{ property: "article:published_time", content: loaderData.published }] : []),
          ...(loaderData.image ? [{ property: "og:image", content: loaderData.image }] : []),
          { name: "twitter:card", content: loaderData.image ? "summary_large_image" : "summary" },
        ]
      : [{ title: "Article not found | Lomia Energy" }, { name: "robots", content: "noindex" }],
    links: loaderData ? [{ rel: "canonical", href: `${SITE.url}/news/${loaderData.slug}` }] : [],
  }),
  notFoundComponent: () => (
    <div className="container-site py-24 text-center">
      <h1 className="text-3xl font-extrabold text-navy">Article not found</h1>
      <p className="mt-2 text-muted-foreground">It may have been moved or is not published yet.</p>
      <Button asChild variant="navy" className="mt-6">
        <Link to="/news">Back to news</Link>
      </Button>
    </div>
  ),
  component: ArticlePage,
});

function ArticlePage() {
  const { slug } = Route.useParams();
  const { data: post } = useSuspenseQuery(postQuery(slug));
  const { data: all } = useSuspenseQuery(postsQuery());
  if (!post) return null;
  const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);
  const shareUrl = `${SITE.url}/news/${post.slug}`;

  return (
    <>
      <article className="container-site max-w-3xl py-10 md:py-14">
        <Link to="/news" search={{}} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-navy">
          <ArrowLeft className="size-4" /> All news
        </Link>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <Badge variant="secondary">{newsCategoryLabel(post.category)}</Badge>
          <time dateTime={post.published_at ?? undefined}>{formatPostDate(post.published_at)}</time>
          <span>· {readingMinutes(post.body)} min read</span>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold leading-tight text-navy md:text-4xl">{post.title}</h1>
        {post.excerpt && <p className="mt-4 text-lg text-muted-foreground">{post.excerpt}</p>}
        <p className="mt-3 text-sm text-muted-foreground">By {post.author_name}</p>
        {post.cover_image_url && (
          <img src={post.cover_image_url} alt="" className="mt-8 w-full rounded-2xl border object-cover" />
        )}
        <div className="mt-8">
          <Markdown>{post.body}</Markdown>
        </div>
        {post.attachment_url && (
          <Button asChild variant="outline" className="mt-8">
            <a href={post.attachment_url} target="_blank" rel="noopener noreferrer">
              <Download /> {post.attachment_name || "Download attachment"}
            </a>
          </Button>
        )}
        <div className="mt-10 flex flex-wrap items-center gap-3 rounded-2xl border bg-surface p-5">
          <p className="flex-1 text-sm font-medium text-navy">Thinking about solar for your home, school or business?</p>
          <Button asChild variant="navy" size="sm">
            <Link to="/size-my-system">Size my system</Link>
          </Button>
          <Button asChild variant="outline" size="sm">
            <a href={whatsappLink(`Hello Lomia Energy, I read "${post.title}" (${shareUrl}) and would like to talk about solar.`)} target="_blank" rel="noopener noreferrer">
              <MessageCircle /> WhatsApp
            </a>
          </Button>
        </div>
      </article>
      {related.length > 0 && (
        <section className="border-t bg-surface py-12">
          <div className="container-site">
            <h2 className="text-xl font-extrabold text-navy">More from Lomia Energy</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.id} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
