import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as MPESA } from "./site-ChaiOfH9.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Input } from "./input-Er213UM9.mjs";
import { h as Search, u as Smartphone } from "../_libs/lucide-react.mjs";
import { r as productsQuery } from "./shop.queries-CMTRpULn.mjs";
import { n as categoryLabel, t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
import { t as ProductCard } from "./product-card-DggsnoTB.mjs";
import { n as Route, t as FEATURED_BRANDS } from "./shop-DM4SYtV6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-C5xAnpXB.js
var import_jsx_runtime = require_jsx_runtime();
function ShopPage() {
	const { category, brand, q, sort } = Route.useSearch();
	const navigate = useNavigate({ from: "/shop/" });
	const { data: products } = useSuspenseQuery(productsQuery());
	const term = (q ?? "").toLowerCase();
	let list = products.filter((p) => (!category || p.category === category) && (!brand || p.brand === brand) && (!term || `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(term)));
	const quoteLast = (a, b) => Number(a.price_on_request) - Number(b.price_on_request);
	if (sort === "price-asc") list = [...list].sort((a, b) => quoteLast(a, b) || a.price_kes - b.price_kes);
	if (sort === "price-desc") list = [...list].sort((a, b) => quoteLast(a, b) || b.price_kes - a.price_kes);
	const chip = (active) => `whitespace-nowrap rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${active ? "border-navy bg-navy text-navy-foreground" : "bg-card hover:border-sun"}`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "border-b bg-surface",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-site py-10",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Lomia solar shop"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-2 flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "text-3xl font-extrabold text-navy md:text-4xl",
						children: category ? categoryLabel(category) : brand ? `${brand} products` : "All solar products"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 text-sm text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4 text-mpesa" }),
							" Prices include VAT · Pay via M-Pesa Paybill ",
							MPESA.paybillDisplay
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex gap-2 overflow-x-auto pb-1",
					"aria-label": "Product categories",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: {
							brand,
							q,
							sort
						},
						className: chip(!category),
						children: "All"
					}), CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: {
							category: c.id,
							brand,
							q,
							sort
						},
						className: chip(category === c.id),
						children: c.short
					}, c.id))]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 border-t pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
						children: "Shop by brand"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-2 overflow-x-auto pb-1",
						"aria-label": "Featured brands",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							search: {
								category,
								q,
								sort
							},
							className: chip(!brand),
							children: "All brands"
						}), FEATURED_BRANDS.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/shop",
							search: {
								category,
								brand: brand === b.id ? void 0 : b.id,
								q,
								sort
							},
							className: chip(brand === b.id),
							children: b.label
						}, b.id))]
					})]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative w-full sm:max-w-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					type: "search",
					placeholder: "Search e.g. Deye 5kW, Huawei, 585W",
					defaultValue: q ?? "",
					onChange: (e) => navigate({
						search: (prev) => ({
							...prev,
							q: e.target.value || void 0
						}),
						replace: true
					}),
					className: "h-10 bg-card pl-9",
					"aria-label": "Search products"
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-muted-foreground",
					children: [list.length, " products"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
					"aria-label": "Sort products",
					value: sort ?? "featured",
					onChange: (e) => navigate({
						search: (prev) => ({
							...prev,
							sort: e.target.value === "featured" ? void 0 : e.target.value
						}),
						replace: true
					}),
					className: "h-10 rounded-md border border-input bg-card px-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "featured",
							children: "Recommended"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "price-asc",
							children: "Price: low to high"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
							value: "price-desc",
							children: "Price: high to low"
						})
					]
				})]
			})]
		}), list.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-16 rounded-2xl border border-dashed p-12 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-display text-lg font-bold text-navy",
				children: "No products match your search."
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-muted-foreground",
				children: "Try another word, or ask us on WhatsApp — we source on request."
			})]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4",
			children: list.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
		})]
	})] });
}
//#endregion
export { ShopPage as component };
