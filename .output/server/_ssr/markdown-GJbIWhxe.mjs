import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Markdown$1 } from "../_libs/react-markdown+[...].mjs";
import { t as remarkGfm } from "../_libs/remark-gfm.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/markdown-GJbIWhxe.js
var import_jsx_runtime = require_jsx_runtime();
/** Safe markdown renderer: raw HTML is not rendered, links open safely. */
function Markdown({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "news-prose",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown$1, {
			remarkPlugins: [remarkGfm],
			components: {
				h1: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-10 text-2xl font-extrabold text-navy",
					children
				}),
				h2: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-10 text-2xl font-extrabold text-navy",
					children
				}),
				h3: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-8 text-xl font-bold text-navy",
					children
				}),
				p: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 leading-relaxed text-foreground/90",
					children
				}),
				ul: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 list-disc space-y-1.5 pl-6 text-foreground/90",
					children
				}),
				ol: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "mt-4 list-decimal space-y-1.5 pl-6 text-foreground/90",
					children
				}),
				blockquote: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", {
					className: "mt-6 border-l-4 border-sun pl-4 italic text-muted-foreground",
					children
				}),
				a: ({ href, children }) => {
					const external = typeof href === "string" && /^https?:\/\//.test(href);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href,
						className: "font-medium text-navy underline underline-offset-2 hover:text-sun",
						...external ? {
							target: "_blank",
							rel: "noopener noreferrer"
						} : {},
						children
					});
				},
				img: ({ src, alt }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: typeof src === "string" ? src : void 0,
					alt: alt ?? "",
					loading: "lazy",
					className: "mt-6 w-full rounded-xl border"
				}),
				table: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6 overflow-x-auto rounded-xl border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("table", {
						className: "w-full text-sm",
						children
					})
				}),
				th: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					className: "bg-surface px-3 py-2 text-left font-semibold",
					children
				}),
				td: ({ children }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: "border-t px-3 py-2",
					children
				}),
				hr: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("hr", { className: "my-8" })
			},
			children
		})
	});
}
//#endregion
export { Markdown as t };
