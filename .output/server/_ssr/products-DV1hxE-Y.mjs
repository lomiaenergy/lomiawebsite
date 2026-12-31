import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { C as Plus, T as Pencil, U as ImageOff, v as Search } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as formatKES } from "./format-BnVjmC44.mjs";
import { t as Badge } from "./badge-BsEIUqat.mjs";
import { n as categoryLabel, t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
import { t as hasPlaceholderImage } from "./product-admin-B_YfZ2dR.mjs";
import { i as adminSetProductActive, n as adminProductsQuery } from "./product-admin.queries-JI-5amAI.mjs";
import { t as Switch } from "./switch-eOajaFI9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/products-DV1hxE-Y.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminProducts() {
	const { data: products } = useSuspenseQuery(adminProductsQuery());
	const qc = useQueryClient();
	const setActive = useServerFn(adminSetProductActive);
	const [term, setTerm] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("");
	const [onlyNoPhoto, setOnlyNoPhoto] = (0, import_react.useState)(false);
	const list = (0, import_react.useMemo)(() => {
		const t = term.trim().toLowerCase();
		return products.filter((p) => (!category || p.category === category) && (!onlyNoPhoto || hasPlaceholderImage(p.image_url)) && (!t || `${p.name} ${p.brand}`.toLowerCase().includes(t)));
	}, [
		products,
		term,
		category,
		onlyNoPhoto
	]);
	const noPhoto = products.filter((p) => hasPlaceholderImage(p.image_url)).length;
	async function toggle(id, value) {
		try {
			await setActive({ data: {
				id,
				is_active: value
			} });
			await qc.invalidateQueries({ queryKey: ["admin", "products"] });
			await qc.invalidateQueries({ queryKey: ["products"] });
			await qc.invalidateQueries({ queryKey: ["product"] });
			toast.success(value ? "Product is visible in the shop." : "Product hidden from the shop.");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not update.");
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-bold text-navy",
				children: "Products"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: [
					products.length,
					" products · ",
					noPhoto,
					" still use a generic photo"
				]
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "navy",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/admin/products/$id",
					params: { id: "new" },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " New product"]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap items-center gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative min-w-56 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						value: term,
						onChange: (e) => setTerm(e.target.value),
						placeholder: "Search by name or brand",
						className: "pl-9"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					value: category,
					onChange: (e) => setCategory(e.target.value),
					className: "h-10 rounded-md border bg-background px-3 text-sm",
					"aria-label": "Filter by category",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: "",
						children: "All categories"
					}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: c.id,
						children: c.label
					}, c.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: onlyNoPhoto ? "navy" : "outline",
					onClick: () => setOnlyNoPhoto((v) => !v),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImageOff, {}), " Needs a photo"]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 divide-y rounded-2xl border bg-card",
			children: [list.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "p-8 text-center text-sm text-muted-foreground",
				children: "No products match."
			}), list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-4 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "size-16 shrink-0 overflow-hidden rounded-lg border bg-surface",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image_url,
							alt: "",
							loading: "lazy",
							className: "size-full object-cover"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate font-semibold",
							children: p.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-1 flex flex-wrap items-center gap-2 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.brand }),
								"·",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: categoryLabel(p.category) }),
								"·",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: p.price_on_request ? "Quote only" : formatKES(p.price_kes) }),
								hasPlaceholderImage(p.image_url) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "secondary",
									children: "Generic photo"
								}),
								p.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									variant: "sun",
									children: "Featured"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex items-center gap-2 text-xs text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Switch, {
							checked: p.is_active,
							onCheckedChange: (v) => toggle(p.id, v),
							"aria-label": `Show ${p.name} in shop`
						}), p.is_active ? "Visible" : "Hidden"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin/products/$id",
							params: { id: p.id },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), " Edit"]
						})
					})
				]
			}, p.id))]
		})
	] });
}
//#endregion
export { AdminProducts as component };
