import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { w as Newspaper } from "../_libs/lucide-react.mjs";
import { i as newsCategoryLabel, r as formatPostDate } from "./news-aSPP7p3D.mjs";
import { t as Badge } from "./badge-BsEIUqat.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/post-card-B9Sa1G4t.js
var import_jsx_runtime = require_jsx_runtime();
function PostCard({ post }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/news/$slug",
			params: { slug: post.slug },
			className: "relative block aspect-[16/9] overflow-hidden bg-surface",
			children: post.cover_image_url ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: post.cover_image_url,
				alt: "",
				loading: "lazy",
				className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex size-full items-center justify-center text-navy/30",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, { className: "size-10" })
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 text-xs text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "secondary",
						children: newsCategoryLabel(post.category)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
						dateTime: post.published_at ?? void 0,
						children: formatPostDate(post.published_at)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/news/$slug",
					params: { slug: post.slug },
					className: "mt-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-lg font-bold leading-snug text-navy hover:text-sun",
						children: post.title
					})
				}),
				post.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 line-clamp-3 text-sm text-muted-foreground",
					children: post.excerpt
				})
			]
		})]
	});
}
//#endregion
export { PostCard as t };
