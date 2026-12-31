import { o as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { s as slugify } from "./_ssr/news-aSPP7p3D.mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { t as Textarea } from "./_ssr/textarea-Daf0moRg.mjs";
import { t as Input } from "./_ssr/input-CBxsIe_r.mjs";
import { C as Plus, L as LoaderCircle, Q as ExternalLink, bt as ArrowLeft, n as X, y as Save } from "./_libs/lucide-react.mjs";
import { t as Label } from "./_ssr/label-DvhvDJn6.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { t as ImageUpload } from "./_ssr/image-upload-C6B2PejS.mjs";
import { t as formatKES } from "./_ssr/format-BnVjmC44.mjs";
import { t as CATEGORIES } from "./_ssr/categories-CKrrZqyt.mjs";
import { n as productInputSchema } from "./_ssr/product-admin-B_YfZ2dR.mjs";
import { r as adminSaveProduct, t as adminProductQuery } from "./_ssr/product-admin.queries-JI-5amAI.mjs";
import { t as Route } from "./_id-D-XvJwEm.mjs";
import { t as Switch } from "./_ssr/switch-eOajaFI9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-DKa3VUwI.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Page() {
	const { id } = Route.useParams();
	return id === "new" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Form, {}, "new") : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Existing, { id });
}
function Existing({ id }) {
	const { data } = useSuspenseQuery(adminProductQuery(id));
	if (!data) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "py-16 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "font-semibold",
			children: "Product not found."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "navy",
			className: "mt-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/admin/products",
				children: "Back to products"
			})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Form, { existing: data }, data.id);
}
function Form({ existing }) {
	const navigate = useNavigate();
	const qc = useQueryClient();
	const save = useServerFn(adminSaveProduct);
	const [name, setName] = (0, import_react.useState)(existing?.name ?? "");
	const [slug, setSlug] = (0, import_react.useState)(existing?.slug ?? "");
	const [slugTouched, setSlugTouched] = (0, import_react.useState)(Boolean(existing));
	const [brand, setBrand] = (0, import_react.useState)(existing?.brand ?? "");
	const [category, setCategory] = (0, import_react.useState)(existing?.category ?? "panels");
	const [description, setDescription] = (0, import_react.useState)(existing?.short_description ?? "");
	const [specs, setSpecs] = (0, import_react.useState)(Object.entries(existing?.specs ?? {}));
	const [image, setImage] = (0, import_react.useState)(existing?.image_url ?? null);
	const [featured, setFeatured] = (0, import_react.useState)(existing?.featured ?? false);
	const [active, setActive] = (0, import_react.useState)(existing?.is_active ?? true);
	const [sort, setSort] = (0, import_react.useState)(String(existing?.sort_order ?? 0));
	const [onRequest, setOnRequest] = (0, import_react.useState)(existing?.price_on_request ?? false);
	const [price, setPrice] = (0, import_react.useState)(String(existing?.price_kes ?? 0));
	const [useCost, setUseCost] = (0, import_react.useState)(existing ? existing.cost !== null : false);
	const [cost, setCost] = (0, import_react.useState)(existing?.cost !== null && existing?.cost !== void 0 ? String(existing.cost) : "");
	const [currency, setCurrency] = (0, import_react.useState)(existing?.currency ?? "USD");
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function submit() {
		const specObject = {};
		for (const [k, v] of specs) if (k.trim()) specObject[k.trim()] = v.trim();
		const parsed = productInputSchema.safeParse({
			...existing ? { id: existing.id } : {},
			name,
			slug: slug || slugify(name, 160),
			brand,
			category,
			short_description: description,
			specs: specObject,
			image_url: image ?? "/images/products/kit.webp",
			featured,
			is_active: active,
			sort_order: Number.parseInt(sort || "0", 10) || 0,
			price_on_request: onRequest,
			price_kes: Math.round(Number(price) || 0),
			cost: useCost && cost.trim() !== "" ? Number(cost) : null,
			currency: useCost ? currency : "KES"
		});
		if (!parsed.success) {
			toast.error(parsed.error.issues[0]?.message ?? "Please check the form.");
			return;
		}
		if (useCost && (cost.trim() === "" || Number.isNaN(Number(cost)))) {
			toast.error("Enter the supplier cost, or switch to a fixed price.");
			return;
		}
		setBusy(true);
		try {
			const saved = await save({ data: parsed.data });
			await qc.invalidateQueries({ queryKey: ["admin"] });
			await qc.invalidateQueries({ queryKey: ["products"] });
			await qc.invalidateQueries({ queryKey: ["product"] });
			toast.success(`Saved. Shop price: ${saved.price_kes > 0 ? formatKES(saved.price_kes) : "not set"}.`);
			if (!existing) await navigate({
				to: "/admin/products/$id",
				params: { id: saved.id },
				replace: true
			});
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not save.");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/admin/products",
			className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), " All products"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-3 flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-bold text-navy",
				children: existing ? "Edit product" : "New product"
			}), existing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "outline",
				size: "sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/shop/$slug",
					params: { slug: existing.slug },
					target: "_blank",
					children: ["View in shop ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-8 lg:grid-cols-[1fr_20rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageUpload, {
						folder: "products",
						name: name || "product",
						value: image,
						onChange: setImage,
						label: "Product photo"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "name",
									children: "Product name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "name",
									value: name,
									maxLength: 200,
									onChange: (e) => {
										setName(e.target.value);
										if (!slugTouched) setSlug(slugify(e.target.value, 160));
									}
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "brand",
								children: "Brand"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "brand",
								value: brand,
								maxLength: 80,
								onChange: (e) => setBrand(e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "cat",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								id: "cat",
								value: category,
								onChange: (e) => setCategory(e.target.value),
								className: "h-10 w-full rounded-md border bg-background px-3 text-sm",
								children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
									value: c.id,
									children: c.label
								}, c.id))
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "desc",
									children: "Short description"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
									id: "desc",
									rows: 3,
									maxLength: 600,
									value: description,
									onChange: (e) => setDescription(e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "slug",
										children: "Web address"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "slug",
										value: slug,
										disabled: Boolean(existing),
										onChange: (e) => {
											setSlugTouched(true);
											setSlug(slugify(e.target.value, 160));
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: existing ? "Fixed after creation so existing links keep working." : `lomiaenergy.com/shop/${slug || "…"}`
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-medium",
							children: "Specifications"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Shown on the product page, for example “Power: 585 W”. Use “Includes” to list what is in a kit."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-3 space-y-2",
							children: [specs.map(([k, v], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: k,
										placeholder: "Name",
										"aria-label": "Specification name",
										className: "w-2/5",
										onChange: (e) => setSpecs(specs.map((s, j) => j === i ? [e.target.value, s[1]] : s))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										value: v,
										placeholder: "Value",
										"aria-label": "Specification value",
										onChange: (e) => setSpecs(specs.map((s, j) => j === i ? [s[0], e.target.value] : s))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										size: "icon",
										"aria-label": "Remove row",
										onClick: () => setSpecs(specs.filter((_, j) => j !== i)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {})
									})
								]
							}, i)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								type: "button",
								variant: "outline",
								size: "sm",
								onClick: () => setSpecs([...specs, ["", ""]]),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add specification"]
							})]
						})
					] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-5 lg:sticky lg:top-6 lg:self-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 rounded-2xl border bg-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-3 text-sm font-medium",
								children: ["Visible in shop", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: active,
									onCheckedChange: setActive
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-3 text-sm font-medium",
								children: ["Featured on home page", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: featured,
									onCheckedChange: setFeatured
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "sort",
									children: "Display order"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "sort",
									type: "number",
									value: sort,
									onChange: (e) => setSort(e.target.value)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: "Lower numbers appear first."
								})
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4 rounded-2xl border bg-card p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold",
								children: "Pricing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-3 text-sm",
								children: ["Quote only (hide price)", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: onRequest,
									onCheckedChange: setOnRequest
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "flex items-center justify-between gap-3 text-sm",
								children: ["Price from supplier cost", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
									checked: useCost,
									onCheckedChange: setUseCost
								})]
							}),
							useCost ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										type: "number",
										min: 0,
										step: "0.01",
										value: cost,
										onChange: (e) => setCost(e.target.value),
										placeholder: "Cost",
										"aria-label": "Supplier cost"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: currency,
										onChange: (e) => setCurrency(e.target.value),
										className: "h-10 rounded-md border bg-background px-2 text-sm",
										"aria-label": "Currency",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "USD" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "EUR" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: "KES" })
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: ["The shop price is worked out automatically from this cost using the current exchange rate, margin and VAT.", existing ? ` Current shop price: ${formatKES(existing.price_kes)}.` : ""]
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "price",
								children: "Shop price (KSh, VAT inclusive)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "price",
								type: "number",
								min: 0,
								value: price,
								onChange: (e) => setPrice(e.target.value)
							})] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "navy",
						className: "w-full",
						disabled: busy,
						onClick: submit,
						children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save product"]
					})
				]
			})]
		})
	] });
}
//#endregion
export { Page as component };
