import { c as stringType, o as objectType, r as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-aSPP7p3D.js
var NEWS_CATEGORIES = [
	{
		id: "press-release",
		label: "Press release"
	},
	{
		id: "project-story",
		label: "Project story"
	},
	{
		id: "guide",
		label: "Guide"
	},
	{
		id: "news",
		label: "Company news"
	}
];
var NEWS_CATEGORY_IDS = NEWS_CATEGORIES.map((c) => c.id);
function newsCategoryLabel(id) {
	return NEWS_CATEGORIES.find((c) => c.id === id)?.label ?? "News";
}
/** "Lomia wins KES 25M tender!" → "lomia-wins-kes-25m-tender" */
function slugify(text, max = 80) {
	return text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, max).replace(/-+$/g, "");
}
/** Plain-text summary taken from the start of a markdown body. */
function excerptFromMarkdown(markdown, max = 200) {
	const text = markdown.replace(/```[\s\S]*?```/g, " ").replace(/!\[[^\]]*\]\([^)]*\)/g, " ").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/^#{1,6}\s+/gm, "").replace(/[*_`>~|-]{1,3}/g, " ").replace(/\s+/g, " ").trim();
	if (text.length <= max) return text;
	return `${text.slice(0, max).replace(/\s+\S*$/, "")}…`;
}
function readingMinutes(markdown) {
	const words = markdown.trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.round(words / 200));
}
var optionalUrl = stringType().trim().max(600).transform((v) => v === "" ? null : v).refine((v) => v === null || /^https:\/\//.test(v) || v.startsWith("/images/"), "Use an uploaded file or a secure (https) link").nullable();
var postInputSchema = objectType({
	id: stringType().uuid().optional(),
	title: stringType().trim().min(3, "Add a title of at least 3 characters").max(200),
	slug: stringType().trim().toLowerCase().min(3, "The web address needs at least 3 characters").max(120).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use only letters, numbers and single hyphens in the web address"),
	excerpt: stringType().trim().max(400, "Keep the summary under 400 characters"),
	body: stringType().max(6e4, "The article is too long"),
	category: enumType(NEWS_CATEGORY_IDS),
	cover_image_url: optionalUrl,
	attachment_url: optionalUrl,
	attachment_name: stringType().trim().max(160).nullable(),
	status: enumType(["draft", "published"]),
	published_at: stringType().datetime({ offset: true }).nullable(),
	author_name: stringType().trim().min(1).max(120)
});
var dateFmt = new Intl.DateTimeFormat("en-KE", {
	dateStyle: "long",
	timeZone: "Africa/Nairobi"
});
function formatPostDate(iso) {
	return iso ? dateFmt.format(new Date(iso)) : "";
}
//#endregion
export { postInputSchema as a, newsCategoryLabel as i, excerptFromMarkdown as n, readingMinutes as o, formatPostDate as r, slugify as s, NEWS_CATEGORIES as t };
