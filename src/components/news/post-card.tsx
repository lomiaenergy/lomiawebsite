import { Link } from "@tanstack/react-router";
import { Newspaper } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { formatPostDate, newsCategoryLabel, type PostSummary } from "@/lib/news";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift">
      <Link to="/news/$slug" params={{ slug: post.slug }} className="relative block aspect-[16/9] overflow-hidden bg-surface">
        {post.cover_image_url ? (
          <img src={post.cover_image_url} alt="" loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="flex size-full items-center justify-center text-navy/30">
            <Newspaper className="size-10" />
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="secondary">{newsCategoryLabel(post.category)}</Badge>
          <time dateTime={post.published_at ?? undefined}>{formatPostDate(post.published_at)}</time>
        </div>
        <Link to="/news/$slug" params={{ slug: post.slug }} className="mt-3">
          <h3 className="text-lg font-bold leading-snug text-navy hover:text-sun">{post.title}</h3>
        </Link>
        {post.excerpt && <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.excerpt}</p>}
      </div>
    </article>
  );
}
