import { z } from "zod";

export const NEWS_CATEGORIES = [
  { id: "press-release", label: "Press release" },
  { id: "project-story", label: "Project story" },
  { id: "guide", label: "Guide" },
  { id: "news", label: "Company news" },
] as const;

export type NewsCategoryId = (typeof NEWS_CATEGORIES)[number]["id"];
export const NEWS_CATEGORY_IDS = NEWS_CATEGORIES.map((c) => c.id) as [NewsCategoryId, ...NewsCategoryId[]];

export function newsCategoryLabel(id: string) {
  return NEWS_CATEGORIES.find((c) => c.id === id)?.label ?? "News";
}

export interface PostSummary {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover_image_url: string | null;
  published_at: string | null;
  author_name: string;
}

export interface Post extends PostSummary {
  body: string;
  attachment_url: string | null;
  attachment_name: string | null;
  updated_at: string;
}

export interface AdminPostRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: string;
  published_at: string | null;
  updated_at: string;
  cover_image_url: string | null;
}

/** "Lomia wins KES 25M tender!" → "lomia-wins-kes-25m-tender" */
export function slugify(text: string, max = 80) {
  return text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, max)
    .replace(/-+$/g, "");
}

/** Plain-text summary taken from the start of a markdown body. */
export function excerptFromMarkdown(markdown: string, max = 200) {
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_`>~|-]{1,3}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}

export function readingMinutes(markdown: string) {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

const optionalUrl = z
  .string()
  .trim()
  .max(600)
  .transform((v) => (v === "" ? null : v))
  .refine((v) => v === null || /^https:\/\//.test(v) || v.startsWith("/images/"), "Use an uploaded file or a secure (https) link")
  .nullable();

export const postInputSchema = z.object({
  id: z.string().uuid().optional(),
  title: z.string().trim().min(3, "Add a title of at least 3 characters").max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .min(3, "The web address needs at least 3 characters")
    .max(120)
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use only letters, numbers and single hyphens in the web address"),
  excerpt: z.string().trim().max(400, "Keep the summary under 400 characters"),
  body: z.string().max(60000, "The article is too long"),
  category: z.enum(NEWS_CATEGORY_IDS),
  cover_image_url: optionalUrl,
  attachment_url: optionalUrl,
  attachment_name: z.string().trim().max(160).nullable(),
  status: z.enum(["draft", "published"]),
  published_at: z.string().datetime({ offset: true }).nullable(),
  author_name: z.string().trim().min(1).max(120),
});

export type PostInput = z.input<typeof postInputSchema>;

const dateFmt = new Intl.DateTimeFormat("en-KE", { dateStyle: "long", timeZone: "Africa/Nairobi" });
export function formatPostDate(iso: string | null) {
  return iso ? dateFmt.format(new Date(iso)) : "";
}
