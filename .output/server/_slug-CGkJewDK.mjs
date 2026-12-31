import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { i as newsCategoryLabel, o as readingMinutes, r as formatPostDate } from "./_ssr/news-aSPP7p3D.mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { a as postQuery, o as postsQuery } from "./_ssr/news.queries-CrWrJ7H3.mjs";
import { t as Markdown } from "./_ssr/markdown-GJbIWhxe.mjs";
import { A as MessageCircle, bt as ArrowLeft, et as Download } from "./_libs/lucide-react.mjs";
import { i as whatsappLink, n as SITE } from "./_ssr/site-ChaiOfH9.mjs";
import { t as Badge } from "./_ssr/badge-BsEIUqat.mjs";
import { t as Route } from "./_slug-DuQCr7Gu.mjs";
import { t as PostCard } from "./_ssr/post-card-B9Sa1G4t.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CGkJewDK.js
var import_jsx_runtime = require_jsx_runtime();
function ArticlePage() {
	const { slug } = Route.useParams();
	const { data: post } = useSuspenseQuery(postQuery(slug));
	const { data: all } = useSuspenseQuery(postsQuery());
	if (!post) return null;
	const related = all.filter((p) => p.slug !== post.slug).slice(0, 3);
	const shareUrl = `${SITE.url}/news/${post.slug}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "container-site max-w-3xl py-10 md:py-14",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/news",
				search: {},
				className: "inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-navy",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All news"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
						variant: "secondary",
						children: newsCategoryLabel(post.category)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
						dateTime: post.published_at ?? void 0,
						children: formatPostDate(post.published_at)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
						"· ",
						readingMinutes(post.body),
						" min read"
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-3 text-3xl font-extrabold leading-tight text-navy md:text-4xl",
				children: post.title
			}),
			post.excerpt && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-muted-foreground",
				children: post.excerpt
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: ["By ", post.author_name]
			}),
			post.cover_image_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: post.cover_image_url,
				alt: "",
				className: "mt-8 w-full rounded-2xl border object-cover"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { children: post.body })
			}),
			post.attachment_url && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				className: "mt-8",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: post.attachment_url,
					target: "_blank",
					rel: "noopener noreferrer",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}),
						" ",
						post.attachment_name || "Download attachment"
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 flex flex-wrap items-center gap-3 rounded-2xl border bg-surface p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "flex-1 text-sm font-medium text-navy",
						children: "Thinking about solar for your home, school or business?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "navy",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/size-my-system",
							children: "Size my system"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsappLink(`Hello Lomia Energy, I read "${post.title}" (${shareUrl}) and would like to talk about solar.`),
							target: "_blank",
							rel: "noopener noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " WhatsApp"]
						})
					})
				]
			})
		]
	}), related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-t bg-surface py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-site",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-extrabold text-navy",
				children: "More from Lomia Energy"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
				children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
			})]
		})
	})] });
}
//#endregion
export { ArticlePage as component };
