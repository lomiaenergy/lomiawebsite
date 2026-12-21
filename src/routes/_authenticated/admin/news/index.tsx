import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ExternalLink, Newspaper, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { adminHead } from "@/lib/admin-head";
import { formatPostDate, newsCategoryLabel } from "@/lib/news";
import { adminDeletePost } from "@/lib/news.functions";
import { adminPostsQuery } from "@/lib/news.queries";

export const Route = createFileRoute("/_authenticated/admin/news/")({
  staticData: { sitemap: false },
  loader: ({ context }) => context.queryClient.ensureQueryData(adminPostsQuery()),
  head: () => adminHead("News", "Write and publish press releases, project stories and guides."),
  component: AdminNews,
});

function AdminNews() {
  const { data: posts } = useSuspenseQuery(adminPostsQuery());
  const qc = useQueryClient();
  const del = useServerFn(adminDeletePost);

  async function remove(id: string) {
    try {
      await del({ data: { id } });
      await qc.invalidateQueries({ queryKey: ["admin", "posts"] });
      await qc.invalidateQueries({ queryKey: ["posts"] });
      toast.success("Article deleted.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not delete.");
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold text-navy">News & press releases</h1>
        <Button asChild variant="navy">
          <Link to="/admin/news/$id" params={{ id: "new" }}>
            <Plus /> New article
          </Link>
        </Button>
      </div>
      {posts.length === 0 ? (
        <div className="mt-8 rounded-2xl border bg-card p-10 text-center">
          <Newspaper className="mx-auto size-10 text-navy/40" />
          <p className="mt-3 font-semibold">No articles yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Write your first press release or project story.</p>
        </div>
      ) : (
        <div className="mt-6 divide-y rounded-2xl border bg-card">
          {posts.map((p) => {
            const scheduled = p.status === "published" && p.published_at && new Date(p.published_at) > new Date();
            return (
              <div key={p.id} className="flex flex-wrap items-center gap-4 p-4">
                <div className="size-16 shrink-0 overflow-hidden rounded-lg border bg-surface">
                  {p.cover_image_url && <img src={p.cover_image_url} alt="" className="size-full object-cover" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold">{p.title}</p>
                  <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                    <Badge variant={p.status === "published" && !scheduled ? "default" : "secondary"}>
                      {scheduled ? "Scheduled" : p.status === "published" ? "Published" : "Draft"}
                    </Badge>
                    <span>{newsCategoryLabel(p.category)}</span>
                    {p.published_at && <span>{formatPostDate(p.published_at)}</span>}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {p.status === "published" && !scheduled && (
                    <Button asChild variant="ghost" size="icon" title="View on website">
                      <Link to="/news/$slug" params={{ slug: p.slug }} target="_blank">
                        <ExternalLink />
                      </Link>
                    </Button>
                  )}
                  <Button asChild variant="outline" size="sm">
                    <Link to="/admin/news/$id" params={{ id: p.id }}>
                      <Pencil /> Edit
                    </Link>
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" size="icon" title="Delete" aria-label={`Delete ${p.title}`}>
                        <Trash2 />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete this article?</AlertDialogTitle>
                        <AlertDialogDescription>“{p.title}” will be removed from the website permanently.</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Keep it</AlertDialogCancel>
                        <AlertDialogAction onClick={() => remove(p.id)}>Delete</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
