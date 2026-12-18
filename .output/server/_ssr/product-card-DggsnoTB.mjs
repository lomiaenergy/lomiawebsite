import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { w as MessageCircle, y as Plus } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as formatKES } from "./format-BnVjmC44.mjs";
import { t as Badge } from "./badge-DdL6Fm6i.mjs";
import { n as useCart } from "./cart-By2P-nT6.mjs";
import { n as categoryLabel } from "./categories-CKrrZqyt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-card-DggsnoTB.js
var import_jsx_runtime = require_jsx_runtime();
function canAddToCart(product) {
	return !product.price_on_request && product.price_kes > 0;
}
function productPriceLabel(product) {
	return product.price_on_request ? "Price on request" : formatKES(product.price_kes);
}
function ProductCard({ product }) {
	const { add } = useCart();
	const specs = Object.entries(product.specs).filter(([k]) => k !== "Includes").slice(0, 2);
	const purchasable = canAddToCart(product);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "group flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/shop/$slug",
			params: { slug: product.slug },
			className: "relative block aspect-square overflow-hidden bg-surface",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: product.image_url,
					alt: product.name,
					loading: "lazy",
					className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
				}),
				product.category === "kits" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "sun",
					className: "absolute left-3 top-3",
					children: "Complete system"
				}),
				product.price_on_request && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: "navy",
					className: "absolute left-3 top-3",
					children: "Quote only"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-1 flex-col p-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs font-medium text-muted-foreground",
					children: [
						product.brand,
						" · ",
						categoryLabel(product.category)
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/shop/$slug",
					params: { slug: product.slug },
					className: "mt-1",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "line-clamp-2 text-[0.95rem] font-semibold leading-snug hover:text-navy",
						children: product.name
					})
				}),
				specs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-2 flex flex-wrap gap-1.5",
					children: specs.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground",
						children: v
					}, k))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-auto flex items-end justify-between gap-2 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-lg font-bold text-navy",
						children: productPriceLabel(product)
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: product.price_on_request ? "Stock & delivery confirmed for you" : "Incl. VAT"
					})] }), purchasable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						size: "sm",
						variant: "navy",
						"aria-label": `Add ${product.name} to cart`,
						onClick: () => {
							add({
								productId: product.id,
								slug: product.slug,
								name: product.name,
								image: product.image_url,
								priceKes: product.price_kes
							});
							toast.success("Added to cart", { description: product.name });
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), " Add"]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						size: "sm",
						variant: "outline",
						"aria-label": `Request a quote for ${product.name}`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/shop/$slug",
							params: { slug: product.slug },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Quote"]
						})
					})]
				})
			]
		})]
	});
}
//#endregion
export { canAddToCart as n, productPriceLabel as r, ProductCard as t };
