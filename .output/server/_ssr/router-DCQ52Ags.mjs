import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { r as cn, t as Button } from "./button-DmaGYBg4.mjs";
import { C as useRouter, Jt as redirect, _ as Outlet, b as createRootRouteWithContext, f as Scripts, g as createRouter, m as useRouterState, p as HeadContent, v as lazyRouteComponent, x as Link, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as hasTrackerAccess } from "./tracker-CFPVFS8Y.mjs";
import { d as getStartContext } from "./createServerFn-DDDJMFWM.mjs";
import { i as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { f as trackerTeamQuery, r as identityQuery } from "./tracker.queries-ByGWb5hv.mjs";
import { t as adminHead } from "./admin-head-DsyNEl6v.mjs";
import { t as Route$16 } from "../_id-DRjESlnC.mjs";
import { _ as DialogTrigger, d as DialogClose, f as DialogContent, g as DialogTitle, h as DialogPortal, m as DialogOverlay, p as DialogDescription, u as Dialog } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { D as Menu, E as MessageCircle, O as MapPin, b as Phone, c as Sun, d as ShoppingCart, k as Mail, n as X } from "../_libs/lucide-react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { r as adminPostsQuery } from "./news.queries-BStJR2Gl.mjs";
import { t as Route$17 } from "../_id-BjY8BPtI.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
import { t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
import { n as adminProductsQuery } from "./product-admin.queries-BTruz8_V.mjs";
import { t as Route$18 } from "../_id-BsupK2eV.mjs";
import { i as whatsappLink, n as SITE, r as telLink, t as MPESA } from "./site-ChaiOfH9.mjs";
import { r as productsQuery } from "./shop.queries-Cdx4Ozsb.mjs";
import { t as Route$19 } from "../_id-CXiwtg7H.mjs";
import { t as Route$20 } from "../_id-B0_-pZhb.mjs";
import { t as Route$21 } from "../_slug-C9-UQRi8.mjs";
import { n as useCart, t as CartProvider } from "./cart-By2P-nT6.mjs";
import { t as Route$22 } from "../_slug-CjXu9jP1.mjs";
import { t as Route$23 } from "../_token-DCpExTUi.mjs";
import { t as Route$24 } from "./admin-Dbz4XD9q.mjs";
import { n as StaffSessionContext, r as useStaffSession, t as Route$25 } from "./auth-M0YBfMIH.mjs";
import { t as Route$26 } from "./inbox-BwTmaSsf.mjs";
import { t as Route$27 } from "./invoices-Dqmh2OBt.mjs";
import { t as Route$28 } from "./news-BdHV4Fwc.mjs";
import { t as render } from "../_libs/@react-email/render+[...].mjs";
import { t as TEMPLATES } from "./registry-CcF6Lw2P.mjs";
import { t as Route$29 } from "./size-my-system-DTYd-gUb.mjs";
import { n as Route$30 } from "./shop-C7lH7yLK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DCQ52Ags.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var getRouterInstance = () => getStartContext().getRouter();
var styles_default = "/assets/styles-CxsEbZph.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
var Toaster$1 = ({ ...props }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
		className: "toaster group",
		toastOptions: { classNames: {
			toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
			description: "group-[.toast]:text-muted-foreground",
			actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
			cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
		} },
		...props
	});
};
var Sheet = Dialog;
var SheetTrigger = DialogTrigger;
var SheetPortal = DialogPortal;
var SheetOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props,
	ref
}));
SheetOverlay.displayName = DialogOverlay.displayName;
var sheetVariants = cva("fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out data-[state=closed]:duration-300 data-[state=open]:duration-500 data-[state=open]:animate-in data-[state=closed]:animate-out", {
	variants: { side: {
		top: "inset-x-0 top-0 border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top",
		bottom: "inset-x-0 bottom-0 border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom",
		left: "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm",
		right: "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm"
	} },
	defaultVariants: { side: "right" }
});
var SheetContent = import_react.forwardRef(({ side = "right", className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
	ref,
	className: cn(sheetVariants({ side }), className),
	...props,
	children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	}), children]
})] }));
SheetContent.displayName = DialogContent.displayName;
var SheetHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-2 text-center sm:text-left", className),
	...props
});
SheetHeader.displayName = "SheetHeader";
var SheetFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
SheetFooter.displayName = "SheetFooter";
var SheetTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
	ref,
	className: cn("text-lg font-semibold text-foreground", className),
	...props
}));
SheetTitle.displayName = DialogTitle.displayName;
var SheetDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
SheetDescription.displayName = DialogDescription.displayName;
var NAV = [
	{
		to: "/size-my-system",
		label: "Size my system"
	},
	{
		to: "/shop",
		label: "Shop"
	},
	{
		to: "/solutions",
		label: "Solutions"
	},
	{
		to: "/projects",
		label: "Projects"
	},
	{
		to: "/news",
		label: "News"
	},
	{
		to: "/contact",
		label: "Contact"
	}
];
function SiteHeader() {
	const { count, ready } = useCart();
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "bg-navy text-navy-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site flex h-9 items-center justify-between gap-4 text-xs",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden truncate sm:block",
						children: "EPRA-licensed solar contractor (C1 & V1) · Lodwar & Nairobi · Delivery countrywide"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate sm:hidden",
						children: "EPRA-licensed · Delivery countrywide"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: telLink(SITE.phones[0]),
						className: "flex shrink-0 items-center gap-1.5 font-semibold hover:text-sun",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-3.5" }),
							" ",
							SITE.phones[0]
						]
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-b bg-background/90 backdrop-blur-md",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site flex h-[72px] items-center justify-between gap-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "shrink-0",
						"aria-label": "Lomia Energy home",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/lomia-logo.png",
							alt: "Lomia Energy Ltd",
							className: "h-12 w-auto",
							width: 124,
							height: 60
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
						className: "hidden items-center gap-1 lg:flex",
						children: NAV.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: n.to,
							className: "rounded-lg px-3 py-2 text-sm font-medium text-foreground/80 transition-colors hover:bg-muted hover:text-foreground",
							activeProps: { className: "text-navy bg-navy-soft" },
							children: n.label
						}, n.to))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "ghost",
								size: "icon",
								className: "relative",
								"aria-label": "Cart",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/cart",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, { className: "size-5!" }), ready && count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "absolute -right-0.5 -top-0.5 grid min-w-5 place-items-center rounded-full bg-sun px-1 text-[11px] font-bold text-sun-foreground",
										children: count
									})]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "sun",
								className: "hidden sm:inline-flex",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/size-my-system",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, {}), " Size my system"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Sheet, {
								open,
								onOpenChange: setOpen,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTrigger, {
									asChild: true,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										className: "lg:hidden",
										"aria-label": "Open menu",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5!" })
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SheetContent, {
									side: "right",
									className: "w-80",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SheetTitle, {
											className: "sr-only",
											children: "Menu"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: "/images/lomia-logo.png",
											alt: "Lomia Energy Ltd",
											className: "mt-2 h-12 w-auto"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
											className: "mt-8 flex flex-col gap-1",
											children: [{
												to: "/",
												label: "Home"
											}, ...NAV].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: n.to,
												onClick: () => setOpen(false),
												className: "rounded-lg px-3 py-3 text-base font-medium hover:bg-muted",
												activeProps: { className: "bg-navy-soft text-navy" },
												activeOptions: { exact: n.to === "/" },
												children: n.label
											}, n.to))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "sun",
											className: "mt-6 w-full",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: telLink(SITE.phones[0]),
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {}),
													" Call ",
													SITE.phones[0]
												]
											})
										})
									]
								})]
							})
						]
					})
				]
			})
		})]
	});
}
function SiteFooter() {
	const { user } = useStaffSession();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
		className: "mt-24 bg-gradient-navy text-navy-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "inline-block rounded-xl bg-card p-3",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/images/lomia-logo.png",
						alt: "Lomia Energy Ltd",
						className: "h-12 w-auto",
						loading: "lazy"
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 max-w-xs text-sm text-navy-foreground/75",
					children: "EPRA-licensed solar PV contractor (Class C1 & V1) and NCA 5 registered. Designing, supplying and financing solar across Kenya since 2012."
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold uppercase tracking-wider text-sun",
					children: "Shop"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2 text-sm text-navy-foreground/80",
					children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/shop",
						search: { category: c.id },
						className: "hover:text-sun",
						children: c.label
					}) }, c.id))
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "text-sm font-bold uppercase tracking-wider text-sun",
					children: "Company"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
					className: "mt-4 space-y-2 text-sm text-navy-foreground/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/size-my-system",
							className: "hover:text-sun",
							children: "Size my system"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/solutions",
							className: "hover:text-sun",
							children: "Solutions & financing"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/projects",
							className: "hover:text-sun",
							children: "Projects"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/news",
							search: {},
							className: "hover:text-sun",
							children: "News & press"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "hover:text-sun",
							children: "Contact & quotes"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/cart",
							className: "hover:text-sun",
							children: "Your cart"
						}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/admin",
							className: "hover:text-sun",
							children: user ? "Staff account" : "Staff sign in"
						}) })
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4 text-sm text-navy-foreground/80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-bold uppercase tracking-wider text-sun",
							children: "Talk to us"
						}),
						SITE.offices.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-0.5 size-4 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-navy-foreground",
									children: [o.label, ":"]
								}),
								" ",
								o.lines.join(", ")
							] })]
						}, o.label)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mt-0.5 size-4 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex flex-col",
								children: SITE.phones.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: telLink(p),
									className: "hover:text-sun",
									children: p
								}, p))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mt-0.5 size-4 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: `mailto:${SITE.email}`,
								className: "hover:text-sun",
								children: SITE.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-navy-foreground/15 bg-navy-foreground/5 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs uppercase tracking-wider text-navy-foreground/60",
								children: "Pay with M-Pesa"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 font-display text-navy-foreground",
								children: [
									"Paybill ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: MPESA.paybillDisplay }),
									" · Acc ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: MPESA.accountDisplay })
								]
							})]
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-t border-navy-foreground/10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site flex flex-col gap-2 py-6 text-xs text-navy-foreground/60 sm:flex-row sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" Lomia Energy Limited. All rights reserved."
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: SITE.tagline })]
			})
		})]
	});
}
function WhatsAppFab() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href: whatsappLink("Hello Lomia Energy, I'd like help with a solar system."),
		target: "_blank",
		rel: "noreferrer",
		className: "fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-mpesa px-4 py-3 text-sm font-semibold text-mpesa-foreground shadow-lift transition-transform hover:scale-105",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "hidden sm:inline",
			children: "WhatsApp us"
		})]
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	staticData: { sitemap: false },
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Lomia Energy Ltd — Solar systems, shop & financing in Kenya" },
			{
				name: "description",
				content: "EPRA-licensed solar contractor in Lodwar and Nairobi. Size your system, shop solar components and pay with M-Pesa."
			},
			{
				name: "author",
				content: "Lomia Energy Ltd"
			},
			{
				name: "theme-color",
				content: "#1f3b73"
			},
			{
				property: "og:site_name",
				content: "Lomia Energy"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800&family=Figtree:wght@400;500;600;700&display=swap"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en-KE",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	const router = useRouter();
	const pathname = useRouterState({ select: (state) => state.location.pathname });
	const staffPage = pathname === "/auth" || pathname === "/reset-password" || pathname === "/admin" || pathname.startsWith("/admin/");
	const [user, setUser] = (0, import_react.useState)(null);
	const [loading, setLoading] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		let alive = true;
		const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
			if (event === "PASSWORD_RECOVERY") sessionStorage.setItem("lomia-password-recovery", "true");
			if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED" && event !== "PASSWORD_RECOVERY") return;
			setUser(session?.user ?? null);
			setLoading(false);
			queueMicrotask(() => {
				router.invalidate();
				if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
			});
		});
		supabase.auth.getUser().then(({ data }) => {
			if (alive) {
				setUser(data.user);
				setLoading(false);
			}
		});
		return () => {
			alive = false;
			listener.subscription.unsubscribe();
		};
	}, [router, queryClient]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StaffSessionContext.Provider, {
			value: {
				user,
				loading
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CartProvider, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex min-h-screen flex-col",
					children: [
						!staffPage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
							className: "flex-1",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
						}),
						!staffPage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
					]
				}),
				!staffPage && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsAppFab, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster$1, {
					position: "top-center",
					richColors: true
				})
			] })
		})
	});
}
var $$splitComponentImporter$12 = () => import("./routes-CNMU6kyn.mjs");
var Route$14 = createFileRoute("/")({
	staticData: { sitemap: true },
	head: () => ({ meta: [
		{ title: "Lomia Energy — Solar systems, shop & M-Pesa checkout in Kenya" },
		{
			name: "description",
			content: "Size your solar system in minutes, shop panels, inverters, lithium batteries and complete home kits, and pay with M-Pesa. EPRA-licensed since 2012."
		},
		{
			property: "og:title",
			content: "Lomia Energy — Solar sized, supplied and financed"
		},
		{
			property: "og:description",
			content: "Size your system, shop solar components and complete home kits, and pay with M-Pesa."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./route-DAXPpgou.mjs");
var Route$13 = createFileRoute("/_authenticated")({
	ssr: false,
	staticData: { sitemap: false },
	beforeLoad: async () => {
		const { data, error } = await supabase.auth.getUser();
		if (error || !data.user) throw redirect({ to: "/auth" });
	},
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./cart-o4co2fYA.mjs");
var Route$12 = createFileRoute("/cart")({
	staticData: { sitemap: false },
	head: () => ({ meta: [
		{ title: "Your cart | Lomia Energy" },
		{
			name: "description",
			content: "Review the solar products in your cart before checking out with M-Pesa."
		},
		{
			property: "og:title",
			content: "Your cart | Lomia Energy"
		},
		{
			property: "og:description",
			content: "Review your solar order and check out with M-Pesa."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./checkout-BBe0XEJ8.mjs");
var Route$11 = createFileRoute("/checkout")({
	staticData: { sitemap: false },
	head: () => ({ meta: [
		{ title: "Checkout | Lomia Energy" },
		{
			name: "description",
			content: "Enter your delivery details and pay for your solar order with M-Pesa."
		},
		{
			property: "og:title",
			content: "Checkout | Lomia Energy"
		},
		{
			property: "og:description",
			content: "Complete your solar order and pay with M-Pesa."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./contact-Bigy6DY6.mjs");
var Route$10 = createFileRoute("/contact")({
	staticData: { sitemap: true },
	head: () => ({ meta: [
		{ title: "Contact Lomia Energy — get a solar quote" },
		{
			name: "description",
			content: "Get a solar quote from Lomia Energy. Offices in Lodwar and Nairobi. Call +254 707 693 326 or WhatsApp us."
		},
		{
			property: "og:title",
			content: "Get a quote from Lomia Energy"
		},
		{
			property: "og:description",
			content: "Offices in Lodwar and Nairobi. Call, WhatsApp or send the form."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./projects-YBQJeq6s.mjs");
var Route$9 = createFileRoute("/projects")({
	staticData: { sitemap: true },
	head: () => ({ meta: [
		{ title: "Solar projects delivered across Kenya | Lomia Energy" },
		{
			name: "description",
			content: "REREC street lights, Wajir schools, Embu hospital back-up, ABC Place Westlands and more — solar projects delivered by Lomia Energy since 2012."
		},
		{
			property: "og:title",
			content: "Projects delivered by Lomia Energy"
		},
		{
			property: "og:description",
			content: "Public institutions, county governments, NGOs and private clients across Kenya."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./reset-password-DWAu51bF.mjs");
var Route$8 = createFileRoute("/reset-password")({
	staticData: { sitemap: false },
	head: () => ({ meta: [
		{ title: "Reset staff password | Lomia Energy" },
		{
			name: "description",
			content: "Set a new password for your Lomia Energy staff account."
		},
		{
			property: "og:title",
			content: "Reset Lomia Energy staff password"
		},
		{
			property: "og:description",
			content: "Secure staff account recovery."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex,nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
function isSitemapRouteIncluded(route) {
	if (!route || route.isRoot || route.options.staticData?.sitemap !== true) return false;
	for (let ancestor = route.parentRoute; ancestor; ancestor = ancestor.parentRoute) if (ancestor.options.staticData?.sitemap === "exclude-subtree") return false;
	return true;
}
function sitemapStaticPaths(router) {
	const paths = /* @__PURE__ */ new Set();
	for (const route of Object.values(router.routesById)) {
		if (!isSitemapRouteIncluded(route) || /[$*]/.test(route.fullPath)) continue;
		const path = sitemapPathForLocation(router, router.buildLocation({ to: route.fullPath }), route.id);
		if (path !== void 0) paths.add(path);
	}
	return [...paths].sort();
}
function sitemapPathForLocation(router, location, routeId) {
	if (!isSafeSitemapPath(location.pathname) || !isSafeSitemapPath(location.publicHref)) return void 0;
	const result = router.getMatchedRoutes(location.pathname);
	const [params, foundRoute] = Array.isArray(result) ? [result[1], result[2]] : [result.routeParams, result.parseError ? void 0 : result.foundRoute];
	return params["**"] === void 0 && foundRoute?.id === routeId && isSitemapRouteIncluded(foundRoute) ? location.publicHref : void 0;
}
function isSafeSitemapPath(pathname) {
	if (!pathname.startsWith("/") || pathname.startsWith("//") || /[?#\\]/.test(pathname)) return false;
	try {
		return decodeURI(new URL(pathname, "https://sitemap.invalid").pathname) === decodeURI(pathname);
	} catch {
		return false;
	}
}
function sitemapXML(baseURL, entries) {
	const origin = new URL(baseURL);
	if (!/^https?:$/.test(origin.protocol) || origin.username || origin.password || origin.pathname !== "/" || origin.search || origin.hash) throw new Error("The sitemap base URL must be the public site origin");
	const escapes = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		"\"": "&quot;",
		"'": "&apos;"
	};
	const escape = (value) => value.replace(/[&<>"']/g, (character) => escapes[character] ?? character);
	const seen = /* @__PURE__ */ new Set();
	const urls = [];
	for (const entry of entries) {
		if (!isSafeSitemapPath(entry.path)) throw new Error("Invalid sitemap path");
		const url = new URL(entry.path, origin);
		if (seen.has(url.href)) continue;
		seen.add(url.href);
		urls.push(`<url><loc>${escape(url.href)}</loc>${entry.lastmod ? `<lastmod>${escape(entry.lastmod)}</lastmod>` : ""}</url>`);
	}
	return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>`;
}
async function sitemapProductSlugs(client) {
	const slugs = [];
	const pageSize = 1e3;
	for (let offset = 0;;) {
		const { data, error } = await client.from("products").select("slug").eq("is_active", true).order("id").range(offset, offset + pageSize - 1);
		if (error) throw new Error(`Could not load sitemap products: ${error.message}`);
		if (!data) throw new Error("Sitemap products returned no data");
		if (data.length === 0) break;
		slugs.push(...data.map((row) => row.slug));
		offset += data.length;
	}
	return slugs;
}
async function sitemapPostSlugs(client) {
	const { data, error } = await client.from("posts").select("slug").order("published_at", { ascending: false }).limit(1e3);
	if (error) throw new Error(`Could not load sitemap posts: ${error.message}`);
	return (data ?? []).map((row) => row.slug);
}
var BASE_URL = "https://lomiaenergy.com";
var Route$7 = createFileRoute("/sitemap.xml")({
	staticData: { sitemap: false },
	server: { handlers: { GET: async () => {
		try {
			const router = await getRouterInstance();
			const entries = sitemapStaticPaths(router).map((path) => ({ path }));
			const routeId = "/shop/$slug";
			if (isSitemapRouteIncluded(router.routesById[routeId])) {
				const { createClient } = await import("../_libs/supabase__supabase-js.mjs").then((n) => n.n);
				const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
				const url = process.env["SUPABASE_URL"];
				if (!key || !url) throw new Error("Public catalogue configuration is unavailable");
				const client = createClient(url, key, {
					auth: {
						persistSession: false,
						autoRefreshToken: false
					},
					global: { fetch: (input, init) => {
						const headers = new Headers(init?.headers);
						if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
						headers.set("apikey", key);
						return fetch(input, {
							...init,
							headers
						});
					} }
				});
				for (const slug of await sitemapProductSlugs(client)) {
					const path = sitemapPathForLocation(router, router.buildLocation({
						to: "/shop/$slug",
						params: { slug },
						search: () => ({}),
						hash: ""
					}), routeId);
					if (path) entries.push({ path });
				}
				for (const slug of await sitemapPostSlugs(client)) {
					const path = sitemapPathForLocation(router, router.buildLocation({
						to: "/news/$slug",
						params: { slug },
						search: () => ({}),
						hash: ""
					}), routeId);
					if (path) entries.push({ path });
				}
			}
			if (entries.length === 0) return new Response("No pages are included in this sitemap", {
				status: 404,
				headers: { "Cache-Control": "no-store" }
			});
			return new Response(sitemapXML(BASE_URL, entries), { headers: {
				"Content-Type": "application/xml",
				"Cache-Control": "public, max-age=3600"
			} });
		} catch {
			return new Response("Sitemap temporarily unavailable", {
				status: 503,
				headers: { "Cache-Control": "no-store" }
			});
		}
	} } }
});
var $$splitComponentImporter$5 = () => import("./solutions-D2LEBNY4.mjs");
var Route$6 = createFileRoute("/solutions")({
	staticData: { sitemap: true },
	head: () => ({ meta: [
		{ title: "Solar solutions & KCB financing | Lomia Energy" },
		{
			name: "description",
			content: "Commercial and home solar, battery storage, solar water pumping and heating, street lighting and electrical works — with KCB clean energy financing."
		},
		{
			property: "og:title",
			content: "Solar solutions for every site — Lomia Energy"
		},
		{
			property: "og:description",
			content: "EPC solar, storage, pumping, heating, street lighting and KCB financing across Kenya."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./route-CDDW8HB3.mjs");
var Route$5 = createFileRoute("/_authenticated/admin")({
	staticData: { sitemap: false },
	beforeLoad: async ({ context }) => {
		const identity = await context.queryClient.ensureQueryData(identityQuery());
		if (!hasTrackerAccess(identity.roles)) throw redirect({
			to: "/auth",
			search: { denied: true }
		});
	},
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./team-4cun3m9E.mjs");
var Route$4 = createFileRoute("/_authenticated/admin/team")({
	staticData: { sitemap: false },
	loader: ({ context }) => context.queryClient.ensureQueryData(trackerTeamQuery()),
	head: () => adminHead("Staff access", "Manage authorised Lomia Energy staff names and roles."),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./new-CmNX6egb.mjs");
var Route$3 = createFileRoute("/_authenticated/admin/invoices/new")({
	staticData: { sitemap: false },
	head: () => adminHead("New invoice", "Prepare a private Lomia Energy invoice draft with customer PINs, item codes and VAT."),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./news-pULgh6j5.mjs");
var Route$2 = createFileRoute("/_authenticated/admin/news/")({
	staticData: { sitemap: false },
	loader: ({ context }) => context.queryClient.ensureQueryData(adminPostsQuery()),
	head: () => adminHead("News", "Write and publish press releases, project stories and guides."),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./products-2Uwjl63o.mjs");
var Route$1 = createFileRoute("/_authenticated/admin/products/")({
	staticData: { sitemap: false },
	loader: ({ context }) => context.queryClient.ensureQueryData(adminProductsQuery()),
	head: () => adminHead("Products", "Update product details, prices and photos."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var Route = createFileRoute("/lovable/email/transactional/preview")({
	staticData: { sitemap: false },
	server: { handlers: { POST: async ({ request }) => {
		const apiKey = process.env["LOVABLE_API_KEY"];
		if (!apiKey) return Response.json({ error: "Server configuration error" }, { status: 500 });
		if (request.headers.get("Authorization")?.replace(/^Bearer\s+/i, "") !== apiKey) return Response.json({ error: "Unauthorized" }, { status: 401 });
		const results = [];
		for (const [name, entry] of Object.entries(TEMPLATES)) {
			const displayName = entry.displayName || name;
			if (!entry.previewData) {
				results.push({
					templateName: name,
					displayName,
					subject: "",
					html: "",
					status: "preview_data_required"
				});
				continue;
			}
			try {
				const html = await render(import_react.createElement(entry.component, entry.previewData));
				const resolvedSubject = typeof entry.subject === "function" ? entry.subject(entry.previewData) : entry.subject;
				results.push({
					templateName: name,
					displayName,
					subject: resolvedSubject,
					html,
					status: "ready"
				});
			} catch (err) {
				console.error("Failed to render template for preview", {
					template: name,
					error: err
				});
				results.push({
					templateName: name,
					displayName,
					subject: "",
					html: "",
					status: "render_failed",
					errorMessage: err instanceof Error ? err.message : String(err)
				});
			}
		}
		return Response.json({ templates: results });
	} } }
});
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AuthenticatedRouteRoute = Route$13.update({
	id: "/_authenticated",
	getParentRoute: () => Route$15
});
var AuthRoute = Route$25.update({
	id: "/auth",
	path: "/auth",
	getParentRoute: () => Route$15
});
var CartRoute = Route$12.update({
	id: "/cart",
	path: "/cart",
	getParentRoute: () => Route$15
});
var CheckoutRoute = Route$11.update({
	id: "/checkout",
	path: "/checkout",
	getParentRoute: () => Route$15
});
var ContactRoute = Route$10.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$15
});
var ProjectsRoute = Route$9.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => Route$15
});
var ResetPasswordRoute = Route$8.update({
	id: "/reset-password",
	path: "/reset-password",
	getParentRoute: () => Route$15
});
var SitemapDotxmlRoute = Route$7.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$15
});
var SizeMySystemRoute = Route$29.update({
	id: "/size-my-system",
	path: "/size-my-system",
	getParentRoute: () => Route$15
});
var SolutionsRoute = Route$6.update({
	id: "/solutions",
	path: "/solutions",
	getParentRoute: () => Route$15
});
var AuthenticatedAdminRouteRoute = Route$5.update({
	id: "/admin",
	path: "/admin",
	getParentRoute: () => AuthenticatedRouteRoute
});
var InvoicePaymentTokenRoute = Route$23.update({
	id: "/invoice-payment/$token",
	path: "/invoice-payment/$token",
	getParentRoute: () => Route$15
});
var NewsIndexRoute = Route$28.update({
	id: "/news/",
	path: "/news/",
	getParentRoute: () => Route$15
});
var NewsSlugRoute = Route$21.update({
	id: "/news/$slug",
	path: "/news/$slug",
	getParentRoute: () => Route$15
});
var OrderIdRoute = Route$19.update({
	id: "/order/$id",
	path: "/order/$id",
	getParentRoute: () => Route$15
});
var ShopIndexRoute = Route$30.update({
	id: "/shop/",
	path: "/shop/",
	getParentRoute: () => Route$15
});
var ShopSlugRoute = Route$22.update({
	id: "/shop/$slug",
	path: "/shop/$slug",
	getParentRoute: () => Route$15
});
var AuthenticatedAdminIndexRoute = Route$24.update({
	id: "/",
	path: "/",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminInboxRoute = Route$26.update({
	id: "/inbox",
	path: "/inbox",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminTeamRoute = Route$4.update({
	id: "/team",
	path: "/team",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminInvoicesIndexRoute = Route$27.update({
	id: "/invoices/",
	path: "/invoices/",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminInvoicesIdRoute = Route$20.update({
	id: "/invoices/$id",
	path: "/invoices/$id",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminInvoicesNewRoute = Route$3.update({
	id: "/invoices/new",
	path: "/invoices/new",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminNewsIndexRoute = Route$2.update({
	id: "/news/",
	path: "/news/",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminNewsIdRoute = Route$17.update({
	id: "/news/$id",
	path: "/news/$id",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminProductsIndexRoute = Route$1.update({
	id: "/products/",
	path: "/products/",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminProductsIdRoute = Route$18.update({
	id: "/products/$id",
	path: "/products/$id",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var AuthenticatedAdminProjectsIdRoute = Route$16.update({
	id: "/projects/$id",
	path: "/projects/$id",
	getParentRoute: () => AuthenticatedAdminRouteRoute
});
var LovableEmailTransactionalPreviewRoute = Route.update({
	id: "/lovable/email/transactional/preview",
	path: "/lovable/email/transactional/preview",
	getParentRoute: () => Route$15
});
var AuthenticatedAdminRouteRouteChildren = {
	AuthenticatedAdminInboxRoute,
	AuthenticatedAdminTeamRoute,
	AuthenticatedAdminIndexRoute,
	AuthenticatedAdminInvoicesIdRoute,
	AuthenticatedAdminInvoicesNewRoute,
	AuthenticatedAdminNewsIdRoute,
	AuthenticatedAdminProductsIdRoute,
	AuthenticatedAdminProjectsIdRoute,
	AuthenticatedAdminInvoicesIndexRoute,
	AuthenticatedAdminNewsIndexRoute,
	AuthenticatedAdminProductsIndexRoute
};
var AuthenticatedRouteRouteChildren = { AuthenticatedAdminRouteRoute: AuthenticatedAdminRouteRoute._addFileChildren(AuthenticatedAdminRouteRouteChildren) };
var rootRouteChildren = {
	IndexRoute,
	AuthenticatedRouteRoute: AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren),
	AuthRoute,
	CartRoute,
	CheckoutRoute,
	ContactRoute,
	ProjectsRoute,
	ResetPasswordRoute,
	SitemapDotxmlRoute,
	SizeMySystemRoute,
	SolutionsRoute,
	InvoicePaymentTokenRoute,
	NewsSlugRoute,
	OrderIdRoute,
	ShopSlugRoute,
	NewsIndexRoute,
	ShopIndexRoute,
	LovableEmailTransactionalPreviewRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
