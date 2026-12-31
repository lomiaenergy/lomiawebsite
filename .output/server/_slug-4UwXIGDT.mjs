import { o as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { A as MessageCircle, C as Plus, bt as ArrowLeft, dt as Check, h as ShieldCheck, k as Minus, o as Truck, p as ShoppingCart, r as Wrench } from "./_libs/lucide-react.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { i as whatsappLink, t as MPESA } from "./_ssr/site-ChaiOfH9.mjs";
import { n as productQuery, r as productsQuery } from "./_ssr/shop.queries-CeK7mjos.mjs";
import { t as Badge } from "./_ssr/badge-BsEIUqat.mjs";
import { n as categoryLabel } from "./_ssr/categories-CKrrZqyt.mjs";
import { n as useCart } from "./_ssr/cart-By2P-nT6.mjs";
import { t as Route } from "./_slug-t_J471Jg.mjs";
import { t as QuoteForm } from "./_ssr/quote-form-aQ3_5pkw.mjs";
import { n as canAddToCart, r as productPriceLabel, t as ProductCard } from "./_ssr/product-card-DRpEjAui.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-4UwXIGDT.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProductPage() {
	const { slug } = Route.useParams();
	const { data: product } = useSuspenseQuery(productQuery(slug));
	const { data: all } = useSuspenseQuery(productsQuery());
	const { add } = useCart();
	const [qty, setQty] = (0, import_react.useState)(1);
	if (!product) return null;
	const related = all.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
	const specs = Object.entries(product.specs);
	const isKit = product.category === "kits";
	const purchasable = canAddToCart(product);
	const whatsappMessage = product.price_on_request ? `Hello Lomia, please send me a quote for: ${product.name}.` : `Hello Lomia, I'm interested in: ${product.name} (${productPriceLabel(product)}).`;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site py-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/shop",
				search: { category: product.category },
				className: "inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-navy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }),
					" ",
					categoryLabel(product.category)
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 grid gap-10 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-3xl border bg-surface",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: product.image_url,
						alt: product.name,
						className: "aspect-square size-full object-cover"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "navy",
								children: product.brand
							}),
							isKit && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
								variant: "sun",
								children: "Complete system"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
								variant: "success",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mr-1 size-3" }),
									" ",
									purchasable ? "Available to order" : "Available to quote"
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-4 text-3xl font-extrabold leading-tight text-navy md:text-4xl",
						children: product.name
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-lg text-muted-foreground",
						children: product.short_description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-4xl font-extrabold text-navy",
							children: productPriceLabel(product)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: product.price_on_request ? "Tell us the quantity and location for a current price." : "Including 16% VAT"
						})]
					}),
					purchasable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center rounded-xl border bg-card",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": "Decrease quantity",
										onClick: () => setQty((q) => Math.max(1, q - 1)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "w-10 text-center font-semibold",
										"aria-live": "polite",
										children: qty
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										"aria-label": "Increase quantity",
										onClick: () => setQty((q) => Math.min(500, q + 1)),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "sun",
								size: "lg",
								onClick: () => {
									add({
										productId: product.id,
										slug: product.slug,
										name: product.name,
										image: product.image_url,
										priceKes: product.price_kes
									}, qty);
									toast.success("Added to cart", {
										description: `${qty} × ${product.name}`,
										action: {
											label: "View cart",
											onClick: () => window.location.href = "/cart"
										}
									});
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {}), " Add to cart"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: whatsappLink(whatsappMessage),
									target: "_blank",
									rel: "noreferrer",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Ask on WhatsApp"]
								})
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "sun",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#product-quote",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Request a quote"]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: whatsappLink(whatsappMessage),
								target: "_blank",
								rel: "noreferrer",
								children: "Ask on WhatsApp"
							})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
						className: "mt-8 grid gap-3 text-sm sm:grid-cols-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2 rounded-xl bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "size-4 shrink-0 text-sun" }), " Delivery countrywide or pickup in Lodwar / Nairobi"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2 rounded-xl bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-4 shrink-0 text-sun" }), " Installation by EPRA-licensed technicians"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-start gap-2 rounded-xl bg-muted p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-4 shrink-0 text-sun" }), " Genuine equipment with manufacturer warranty"]
							})
						]
					}),
					specs.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-navy",
							children: isKit ? "What's in the kit" : "Specifications"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
							className: "mt-3 divide-y rounded-2xl border bg-card",
							children: specs.map(([k, v]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-[140px_1fr] gap-4 px-4 py-3 text-sm",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
									className: "text-muted-foreground",
									children: k
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
									className: "font-medium",
									children: v
								})]
							}, k))
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm text-muted-foreground",
						children: product.price_on_request ? "We'll confirm current stock, pricing, delivery and installation in your written quote." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							"Pay with M-Pesa to KCB Paybill ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: MPESA.paybillDisplay
							}),
							", Account",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
								className: "text-foreground",
								children: MPESA.accountDisplay
							}),
							" after placing your order."
						] })
					})
				] })]
			})]
		}),
		product.price_on_request && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "product-quote",
			className: "scroll-mt-24 border-y bg-surface py-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site grid gap-8 lg:grid-cols-[0.8fr_1.2fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Product enquiry"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-2xl font-extrabold text-navy",
						children: "Request a current price"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "Send your details and a Lomia engineer will confirm availability, delivered pricing and compatible system components."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteForm, {
					defaultType: "Product or equipment quote",
					defaultDetails: `Please quote for ${product.name}. Quantity: 1. Delivery location: `,
					compact: true
				})]
			})
		}),
		related.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site py-12",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold text-navy",
				children: "You may also need"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
				children: related.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
			})]
		})
	] });
}
//#endregion
export { ProductPage as component };
