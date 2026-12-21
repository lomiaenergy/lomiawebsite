import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { PostCard } from "@/components/news/post-card";
import { postsQuery } from "@/lib/news.queries";

/** Home page strip. Renders nothing when there are no posts or news cannot be loaded. */
export function LatestNews() {
  const { data } = useQuery({ ...postsQuery(3), retry: false });
  if (!data || data.length === 0) return null;
  return (
    <section className="container-site py-20">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">News</p>
          <h2 className="mt-2 text-3xl font-extrabold text-navy">Latest from Lomia Energy</h2>
        </div>
        <Link to="/news" search={{}} className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-sun">
          All news <ArrowRight className="size-4" />
        </Link>
      </div>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>
    </section>
  );
}
