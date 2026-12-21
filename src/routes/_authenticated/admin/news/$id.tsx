import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient, useSuspenseQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import { toast } from "sonner";
import { PdfUpload, ImageUpload } from "@/components/admin/image-upload";
import { Markdown } from "@/components/news/markdown";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { adminHead } from "@/lib/admin-head";
import { excerptFromMarkdown, NEWS_CATEGORIES, postInputSchema, slugify, type NewsCategoryId } from "@/lib/news";
import { adminSavePost } from "@/lib/news.functions";
import { adminPostQuery } from "@/lib/news.queries";
import { identityQuery } from "@/lib/tracker.queries";

export const Route = createFileRoute("/_authenticated/admin/news/$id")({
  staticData: { sitemap: false },
  loader: async ({ context, params }) => {
    await context.queryClient.ensureQueryData(identityQuery());
    if (params.id !== "new") await context.queryClient.ensureQueryData(adminPostQuery(params.id));
  },
  head: () => adminHead("Edit article", "Write and publish a news article."),
  component: Editor,
});

/** ISO → value for <input type="datetime-local"> in Nairobi time. */
function toLocalInput(iso: string | null) {
  if (!iso) return "";
  const d = new Date(new Date(iso).getTime() + 3 * 3600_000);
  return d.toISOString().slice(0, 16);
}
function fromLocalInput(value: string) {
  return value ? new Date(`${value}:00+03:00`).toISOString() : null;
}

function Editor() {
  const { id } = Route.useParams();
  return id === "new" ? <EditorForm key="new" /> : <ExistingEditor id={id} />;
}

function ExistingEditor({ id }: { id: string }) {
  const { data } = useSuspenseQuery(adminPostQuery(id));
  if (!data) {
    return (
      <div className="py-16 text-center">
        <p className="font-semibold">Article not found.</p>
        <Button asChild variant="navy" className="mt-4"><Link to="/admin/news">Back to articles</Link></Button>
      </div>
    );
  }
  return <EditorForm key={data.id + data.updated_at} existing={data} />;
}

type Existing = NonNullable<Awaited<ReturnType<typeof import("@/lib/news.functions").adminGetPost>>>;

function EditorForm({ existing }: { existing?: Existing }) {
  const { data: identity } = useSuspenseQuery(identityQuery());
  const navigate = useNavigate();
  const qc = useQueryClient();
  const save = useServerFn(adminSavePost);

  const [title, setTitle] = useState(existing?.title ?? "");
  const [slug, setSlug] = useState(existing?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(Boolean(existing));
  const [category, setCategory] = useState<NewsCategoryId>((existing?.category as NewsCategoryId) ?? "press-release");
  const [excerpt, setExcerpt] = useState(existing?.excerpt ?? "");
  const [body, setBody] = useState(existing?.body ?? "");
  const [cover, setCover] = useState<string | null>(existing?.cover_image_url ?? null);
  const [attUrl, setAttUrl] = useState<string | null>(existing?.attachment_url ?? null);
  const [attName, setAttName] = useState<string | null>(existing?.attachment_name ?? null);
  const [author, setAuthor] = useState(existing?.author_name ?? (identity.displayName || "Lomia Energy"));
  const [publishAt, setPublishAt] = useState(toLocalInput(existing?.published_at ?? null));
  const [busy, setBusy] = useState(false);

  async function submit(status: "draft" | "published") {
    const parsed = postInputSchema.safeParse({
      ...(existing ? { id: existing.id } : {}),
      title,
      slug: slug || slugify(title),
      excerpt: excerpt || excerptFromMarkdown(body),
      body,
      category,
      cover_image_url: cover ?? "",
      attachment_url: attUrl ?? "",
      attachment_name: attUrl ? attName : null,
      status,
      published_at: fromLocalInput(publishAt),
      author_name: author,
    });
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    if (status === "published" && body.trim().length < 20) {
      toast.error("Write the article text before publishing.");
      return;
    }
    setBusy(true);
    try {
      const saved = await save({ data: parsed.data });
      await qc.invalidateQueries({ queryKey: ["admin"] });
      await qc.invalidateQueries({ queryKey: ["posts"] });
      await qc.invalidateQueries({ queryKey: ["post"] });
      toast.success(status === "published" ? "Published." : "Draft saved.");
      if (!existing) await navigate({ to: "/admin/news/$id", params: { id: saved.id }, replace: true });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save.");
    } finally {
      setBusy(false);
    }
  }

  const isLive = existing?.status === "published";

  return (
    <>
      <Link to="/admin/news" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy">
        <ArrowLeft className="size-4" /> All articles
      </Link>
      <h1 className="mt-3 text-3xl font-bold text-navy">{existing ? "Edit article" : "New article"}</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]">
        <div className="space-y-6">
          <div>
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={title}
              maxLength={200}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!slugTouched) setSlug(slugify(e.target.value));
              }}
              placeholder="e.g. Lomia Energy completes 60 kWp solar installation at Fiwagoh Mission"
            />
          </div>
          <Tabs defaultValue="write">
            <TabsList>
              <TabsTrigger value="write">Write</TabsTrigger>
              <TabsTrigger value="preview">Preview</TabsTrigger>
            </TabsList>
            <TabsContent value="write">
              <Textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={20}
                className="font-mono text-sm"
                placeholder={"Write the article here.\n\n## A heading\nA paragraph of text. Use **bold**, *italic*, [links](https://example.com),\n- bullet points\n1. numbered lists"}
              />
              <p className="mt-2 text-xs text-muted-foreground">
                Formatting: <code>## Heading</code>, <code>**bold**</code>, <code>*italic*</code>, <code>- list item</code>, <code>[text](https://link)</code>. Use Preview to check the result.
              </p>
            </TabsContent>
            <TabsContent value="preview">
              <div className="min-h-64 rounded-xl border bg-card p-6">
                {body.trim() ? <Markdown>{body}</Markdown> : <p className="text-sm text-muted-foreground">Nothing to preview yet.</p>}
              </div>
            </TabsContent>
          </Tabs>
          <div>
            <Label htmlFor="excerpt">Short summary (shown on cards and in Google)</Label>
            <Textarea
              id="excerpt"
              value={excerpt}
              maxLength={400}
              rows={3}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder="Leave empty to use the start of the article."
            />
          </div>
          <ImageUpload folder="news" name={title || "news"} value={cover} onChange={setCover} label="Cover image" />
          <PdfUpload name={title || "attachment"} url={attUrl} fileName={attName} onChange={(u, n) => { setAttUrl(u); setAttName(n); }} />
        </div>

        <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
          <div className="space-y-4 rounded-2xl border bg-card p-5">
            <div>
              <Label>Category</Label>
              <Select value={category} onValueChange={(v) => setCategory(v as NewsCategoryId)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {NEWS_CATEGORIES.map((c) => (
                    <SelectItem key={c.id} value={c.id}>{c.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="slug">Web address</Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value, 120));
                }}
                placeholder="auto-from-title"
              />
              <p className="mt-1 break-all text-xs text-muted-foreground">lomiaenergy.com/news/{slug || "…"}</p>
            </div>
            <div>
              <Label htmlFor="author">Author</Label>
              <Input id="author" value={author} maxLength={120} onChange={(e) => setAuthor(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="when">Publish date and time (Nairobi)</Label>
              <Input id="when" type="datetime-local" value={publishAt} onChange={(e) => setPublishAt(e.target.value)} />
              <p className="mt-1 text-xs text-muted-foreground">Leave empty to publish immediately. A future date schedules it.</p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Button variant="navy" disabled={busy} onClick={() => submit("published")}>
              {busy ? <Loader2 className="animate-spin" /> : <Save />}
              {isLive ? "Save changes" : "Publish"}
            </Button>
            <Button variant="outline" disabled={busy} onClick={() => submit("draft")}>
              {isLive ? "Unpublish and save as draft" : "Save draft"}
            </Button>
          </div>
        </aside>
      </div>
    </>
  );
}
