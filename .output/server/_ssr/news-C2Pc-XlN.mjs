import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { w as Newspaper } from "../_libs/lucide-react.mjs";
import { t as NEWS_CATEGORIES } from "./news-aSPP7p3D.mjs";
import { o as postsQuery } from "./news.queries-BStJR2Gl.mjs";
import { t as PostCard } from "./post-card-B9Sa1G4t.mjs";
import { t as PageHero } from "./page-hero-C-hxwzGM.mjs";
import { t as Route } from "./news-BdHV4Fwc.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-C2Pc-XlN.js
var import_jsx_runtime = require_jsx_runtime();
function NewsPage() {
	const { category } = Route.useSearch();
	const { data: posts } = useSuspenseQuery(postsQuery());
	const list = category ? posts.filter((p) => p.category === category) : posts;
	const present = NEWS_CATEGORIES.filter((c) => posts.some((p) => p.category === c.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "News",
		title: "News & press releases",
		children: "Company announcements, project stories and practical solar guides from the Lomia Energy team."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-site py-12",
		children: posts.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-md rounded-2xl border bg-card p-10 text-center shadow-soft",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "mx-auto size-10 text-navy/40" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-bold text-navy",
					children: "No articles yet"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "We will post announcements here soon. In the meantime, see our completed projects."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "navy",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/projects",
						children: "View projects"
					})
				})
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [present.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-8 flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				variant: category ? "outline" : "navy",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/news",
					search: {},
					children: "All"
				})
			}), present.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				size: "sm",
				variant: category === c.id ? "navy" : "outline",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/news",
					search: { category: c.id },
					children: c.label
				})
			}, c.id))]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
		})] })
	})] });
}
//#endregion
export { NewsPage as component };
