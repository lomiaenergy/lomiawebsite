import { o as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { a as postInputSchema, n as excerptFromMarkdown, s as slugify, t as NEWS_CATEGORIES } from "./_ssr/news-aSPP7p3D.mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { r as identityQuery } from "./_ssr/tracker.queries-OMQWoRJ1.mjs";
import { i as adminSavePost, n as adminPostQuery } from "./_ssr/news.queries-CrWrJ7H3.mjs";
import { t as Route } from "./_id-D5GeCf-m.mjs";
import { t as Markdown } from "./_ssr/markdown-GJbIWhxe.mjs";
import { t as Textarea } from "./_ssr/textarea-Daf0moRg.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-zm7RQjT7.mjs";
import { t as Input } from "./_ssr/input-CBxsIe_r.mjs";
import { L as LoaderCircle, bt as ArrowLeft, y as Save } from "./_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./_ssr/select-C47pSKHu.mjs";
import { t as Label } from "./_ssr/label-DvhvDJn6.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { n as PdfUpload, t as ImageUpload } from "./_ssr/image-upload-C6B2PejS.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-C2ohm3_S.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** ISO → value for <input type="datetime-local"> in Nairobi time. */
function toLocalInput(iso) {
	if (!iso) return "";
	return new Date(new Date(iso).getTime() + 108e5).toISOString().slice(0, 16);
}
function fromLocalInput(value) {
	return value ? (/* @__PURE__ */ new Date(`${value}:00+03:00`)).toISOString() : null;
}
function Editor() {
	const { id } = Route.useParams();
	return id === "new" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorForm, {}, "new") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExistingEditor, { id });
}
function ExistingEditor({ id }) {
	const { data } = useSuspenseQuery(adminPostQuery(id));
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: "Article not found."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "navy",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin/news",
				children: "Back to articles"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorForm, { existing: data }, data.id + data.updated_at);
}
function EditorForm({ existing }) {
	const { data: identity } = useSuspenseQuery(identityQuery());
	const navigate = useNavigate();
	const qc = useQueryClient();
	const save = useServerFn(adminSavePost);
	const [title, setTitle] = (0, import_react.useState)(existing?.title ?? "");
	const [slug, setSlug] = (0, import_react.useState)(existing?.slug ?? "");
	const [slugTouched, setSlugTouched] = (0, import_react.useState)(Boolean(existing));
	const [category, setCategory] = (0, import_react.useState)(existing?.category ?? "press-release");
	const [excerpt, setExcerpt] = (0, import_react.useState)(existing?.excerpt ?? "");
	const [body, setBody] = (0, import_react.useState)(existing?.body ?? "");
	const [cover, setCover] = (0, import_react.useState)(existing?.cover_image_url ?? null);
	const [attUrl, setAttUrl] = (0, import_react.useState)(existing?.attachment_url ?? null);
	const [attName, setAttName] = (0, import_react.useState)(existing?.attachment_name ?? null);
	const [author, setAuthor] = (0, import_react.useState)(existing?.author_name ?? (identity.displayName || "Lomia Energy"));
	const [publishAt, setPublishAt] = (0, import_react.useState)(toLocalInput(existing?.published_at ?? null));
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit(status) {
		const parsed = postInputSchema.safeParse({
			...existing ? { id: existing.id } : {},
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
			author_name: author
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
			if (!existing) await navigate({
				to: "/admin/news/$id",
				params: { id: saved.id },
				replace: true
			});
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not save.");
		} finally {
			setBusy(false);
		}
	}
	const isLive = existing?.status === "published";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/admin/news",
			className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All articles"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "mt-3 text-3xl font-bold text-navy",
			children: existing ? "Edit article" : "New article"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "title",
						children: "Title"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "title",
						value: title,
						maxLength: 200,
						onChange: (e) => {
							setTitle(e.target.value);
							if (!slugTouched) setSlug(slugify(e.target.value));
						},
						placeholder: "e.g. Lomia Energy completes 60 kWp solar installation at Fiwagoh Mission"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						defaultValue: "write",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "write",
								children: "Write"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
								value: "preview",
								children: "Preview"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "write",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									value: body,
									onChange: (e) => setBody(e.target.value),
									rows: 20,
									className: "font-mono text-sm",
									placeholder: "Write the article here.\n\n## A heading\nA paragraph of text. Use **bold**, *italic*, [links](https://example.com),\n- bullet points\n1. numbered lists"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 text-xs text-muted-foreground",
									children: [
										"Formatting: ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "## Heading" }),
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "**bold**" }),
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "*italic*" }),
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "- list item" }),
										", ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", { children: "[text](https://link)" }),
										". Use Preview to check the result."
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsContent, {
								value: "preview",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "min-h-64 rounded-xl border bg-card p-6",
									children: body.trim() ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { children: body }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Nothing to preview yet."
									})
								})
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "excerpt",
						children: "Short summary (shown on cards and in Google)"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: "excerpt",
						value: excerpt,
						maxLength: 400,
						rows: 3,
						onChange: (e) => setExcerpt(e.target.value),
						placeholder: "Leave empty to use the start of the article."
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
						folder: "news",
						name: title || "news",
						value: cover,
						onChange: setCover,
						label: "Cover image"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PdfUpload, {
						name: title || "attachment",
						url: attUrl,
						fileName: attName,
						onChange: (u, n) => {
							setAttUrl(u);
							setAttName(n);
						}
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-5 lg:sticky lg:top-6 lg:self-start",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 rounded-2xl border bg-card p-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: category,
							onValueChange: (v) => setCategory(v),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: NEWS_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: c.id,
								children: c.label
							}, c.id)) })]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "slug",
								children: "Web address"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "slug",
								value: slug,
								onChange: (e) => {
									setSlugTouched(true);
									setSlug(slugify(e.target.value, 120));
								},
								placeholder: "auto-from-title"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 break-all text-xs text-muted-foreground",
								children: ["lomiaenergy.com/news/", slug || "…"]
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "author",
							children: "Author"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "author",
							value: author,
							maxLength: 120,
							onChange: (e) => setAuthor(e.target.value)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "when",
								children: "Publish date and time (Nairobi)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "when",
								type: "datetime-local",
								value: publishAt,
								onChange: (e) => setPublishAt(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: "Leave empty to publish immediately. A future date schedules it."
							})
						] })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "navy",
						disabled: busy,
						onClick: () => submit("published"),
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), isLive ? "Save changes" : "Publish"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						disabled: busy,
						onClick: () => submit("draft"),
						children: isLive ? "Unpublish and save as draft" : "Save draft"
					})]
				})]
			})]
		})
	] });
}
//#endregion
export { Editor as component };
