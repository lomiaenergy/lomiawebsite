import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as AccordionTrigger$1, b as require_jsx_runtime, i as AccordionItem$1, n as AccordionContent$1, r as AccordionHeader, t as Accordion$1 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as cn, t as Button } from "./button-DmaGYBg4.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as useSuspenseQuery, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { n as formatNumber, t as formatKES } from "./format-BnVjmC44.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { C as PackageCheck, O as MapPin, P as Landmark, V as HardHat, et as ClipboardList, ft as Banknote, ht as ArrowRight, lt as Building2, ot as ChevronDown, p as ShieldCheck, pt as BadgeCheck, t as Zap, u as Smartphone } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DvhvDJn6.mjs";
import { o as postsQuery } from "./news.queries-BStJR2Gl.mjs";
import { t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
import { t as MPESA } from "./site-ChaiOfH9.mjs";
import { r as productsQuery } from "./shop.queries-Cdx4Ozsb.mjs";
import { t as PostCard } from "./post-card-B9Sa1G4t.mjs";
import { t as ProductCard } from "./product-card-DRpEjAui.mjs";
import { c as dailyWhFromBill, f as sizeSystem, l as estimatePeakWFromDaily } from "./sizing-BqA_cW2V.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CNMU6kyn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Accordion = Accordion$1;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionItem$1, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionHeader, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionTrigger$1, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = AccordionTrigger$1.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent$1, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = AccordionContent$1.displayName;
/** Home page strip. Renders nothing when there are no posts or news cannot be loaded. */
function LatestNews() {
	const { data } = useQuery({
		...postsQuery(3),
		retry: false
	});
	if (!data || data.length === 0) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-20",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "News"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-2 text-3xl font-extrabold text-navy",
				children: "Latest from Lomia Energy"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/news",
				search: {},
				className: "inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-sun",
				children: ["All news ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3",
			children: data.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PostCard, { post: p }, p.id))
		})]
	});
}
function QuickEstimate() {
	const [bill, setBill] = (0, import_react.useState)(6e3);
	const daily = dailyWhFromBill(bill);
	const r = sizeSystem({
		dailyWh: daily,
		peakW: estimatePeakWFromDaily(daily),
		psh: 5.5,
		systemType: "hybrid"
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border bg-card p-6 text-card-foreground shadow-lift",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid size-8 place-items-center rounded-lg bg-gradient-sun text-sun-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4" })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display font-bold text-navy",
					children: "Quick estimate"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
				htmlFor: "qe-bill",
				className: "mt-5 block text-sm text-muted-foreground",
				children: "Your monthly KPLC bill (KSh)"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
				id: "qe-bill",
				type: "number",
				inputMode: "numeric",
				min: 0,
				step: 500,
				value: bill,
				onChange: (e) => setBill(Math.max(0, Number(e.target.value) || 0)),
				className: "mt-1.5 h-12 text-lg font-semibold"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-5 grid grid-cols-3 gap-3 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-muted p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] text-muted-foreground",
							children: "Solar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-display text-lg font-bold text-navy",
							children: [formatNumber(r.pvKwp), " kWp"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-muted p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] text-muted-foreground",
							children: "Inverter"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-display text-lg font-bold text-navy",
							children: [r.inverterKw, " kW"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-muted p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
							className: "text-[11px] text-muted-foreground",
							children: "Battery"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
							className: "font-display text-lg font-bold text-navy",
							children: [formatNumber(r.batteryKwh), " kWh"]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: [
					"Could save up to ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
						className: "text-foreground",
						children: formatKES(r.monthlySavingsKes)
					}),
					" a month."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				variant: "navy",
				className: "mt-4 w-full",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/size-my-system",
					search: { bill },
					children: ["Get my full sizing ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				})
			})
		]
	});
}
var CATEGORY_IMAGES = {
	kits: "/images/products/kit.webp",
	panels: "/images/products/panel.webp",
	inverters: "/images/products/inverter.webp",
	"lithium-batteries": "/images/products/battery.webp",
	batteries: "/images/products/leadacid.webp",
	"charge-controllers": "/images/products/controller.webp",
	"water-heating": "/images/products/water-heater.webp",
	"heat-pumps": "/images/products/heatpump.webp"
};
var TRUST = [
	{
		icon: ShieldCheck,
		title: "EPRA licensed",
		text: "Solar PV contractor C1 & V1"
	},
	{
		icon: BadgeCheck,
		title: "NCA 5",
		text: "Electrical & water works"
	},
	{
		icon: Building2,
		title: "Since 2012",
		text: "Registered Kenyan company"
	},
	{
		icon: Landmark,
		title: "KCB financing",
		text: "Green Energy Transition MOU"
	},
	{
		icon: MapPin,
		title: "Kenya-wide",
		text: "Lodwar & Nairobi offices"
	}
];
var STEPS = [
	{
		icon: ClipboardList,
		title: "Size & design",
		text: "Use our calculator or book a site survey. We do the load analysis and bill of quantities."
	},
	{
		icon: PackageCheck,
		title: "Supply",
		text: "Genuine Deye, Victron, Jinko and Chloride Exide equipment, delivered countrywide."
	},
	{
		icon: HardHat,
		title: "Install & commission",
		text: "Licensed technicians install, test and hand over — including remote sites."
	},
	{
		icon: Banknote,
		title: "Pay or finance",
		text: "Pay via M-Pesa Paybill or spread the cost with KCB clean energy financing."
	}
];
var FAQS = [
	{
		q: "How do I pay for an order?",
		a: `Place your order online, then pay with M-Pesa to KCB Paybill ${MPESA.paybillDisplay}, Account ${MPESA.accountDisplay}. Enter your M-Pesa confirmation code on the order page and we confirm within working hours.`
	},
	{
		q: "Do you deliver and install outside Nairobi?",
		a: "Yes. Our head office is in Lodwar with an office in Nairobi, and we have delivered projects in Turkana, Wajir, Homa Bay, Embu, Mombasa and more — including off-grid sites."
	},
	{
		q: "Are installation and mounting included in kit prices?",
		a: "Kit prices cover panels, inverter and battery. Mounting, cabling and installation depend on your roof and distance, so we quote them after a quick site check."
	},
	{
		q: "Can I finance my system?",
		a: "We have a Green Energy Transition MOU with KCB Bank Kenya. Eligibility and terms are set by the bank; we help with site audits and project evaluation."
	},
	{
		q: "Are you licensed?",
		a: "Yes. Lomia Energy holds EPRA solar PV contractor licences (Class C1 and V1) and NCA 5 registrations for electrical engineering and water works."
	}
];
function Home() {
	const { data: products } = useSuspenseQuery(productsQuery());
	const kits = products.filter((p) => p.category === "kits").slice(0, 4);
	const popular = products.filter((p) => p.featured && p.category !== "kits").slice(0, 8);
	const counts = products.reduce((acc, p) => ({
		...acc,
		[p.category]: (acc[p.category] ?? 0) + 1
	}), {});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden bg-navy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/hero.webp",
					alt: "Lomia technicians installing solar panels on a Nairobi rooftop",
					className: "absolute inset-0 -z-20 size-full object-cover",
					fetchPriority: "high"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-hero-fade" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-site grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_1fr]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "animate-rise text-navy-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Solar · Storage · Financing"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-4 text-4xl font-extrabold leading-[1.05] md:text-6xl",
								children: ["Solar power, sized for you. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sun",
									children: "Built to last."
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl text-lg text-navy-foreground/85",
								children: "Work out the right system for your home or business in two minutes, order genuine equipment online and pay with M-Pesa. Installed by EPRA-licensed engineers anywhere in Kenya."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "sun",
									size: "xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/size-my-system",
										children: ["Size my system ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline-light",
									size: "xl",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/shop",
										children: "Shop solar"
									})
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-6 flex items-center gap-2 text-sm text-navy-foreground/75",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4 text-sun" }),
									" Pay with M-Pesa · KCB Paybill ",
									MPESA.paybillDisplay
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "animate-rise [animation-delay:150ms]",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuickEstimate, {})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "border-b bg-card",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-site grid grid-cols-2 gap-6 py-8 md:grid-cols-5",
				children: TRUST.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(t.icon, { className: "mt-0.5 size-5 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-display text-sm font-bold text-navy",
						children: t.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: t.text
					})] })]
				}, t.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site py-20",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-end justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Shop"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-extrabold text-navy md:text-4xl",
					children: "Everything for your solar system"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "outline",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/shop",
						children: [
							"View all ",
							products.length,
							" products ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						]
					})
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 grid grid-cols-2 gap-4 md:grid-cols-4",
				children: CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/shop",
					search: { category: c.id },
					className: "group relative overflow-hidden rounded-2xl border bg-card shadow-soft transition-shadow hover:shadow-lift",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[4/3] overflow-hidden bg-surface",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: CATEGORY_IMAGES[c.id],
							alt: "",
							loading: "lazy",
							className: "size-full object-cover transition-transform duration-500 group-hover:scale-105"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-navy",
							children: c.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [counts[c.id] ?? 0, " products"]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4 text-sun transition-transform group-hover:translate-x-1" })]
					})]
				}, c.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-surface py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "max-w-2xl",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "eyebrow",
							children: "Complete home systems"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-3xl font-extrabold text-navy md:text-4xl",
							children: "Matched kits, ready to install"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-muted-foreground",
							children: "Panels, inverter and lithium battery chosen to work together. Not sure which one? Our calculator picks it for you."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4",
					children: kits.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site py-20",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Popular components"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-extrabold text-navy md:text-4xl",
					children: "Genuine brands, fair prices"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4",
					children: popular.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductCard, { product: p }, p.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-gradient-navy py-20 text-navy-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-site",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "How we work"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 max-w-2xl text-3xl font-extrabold md:text-4xl",
						children: "One accountable team from first visit to handover"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-12 grid gap-6 md:grid-cols-4",
						children: STEPS.map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-navy-foreground/10 bg-navy-foreground/5 p-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-7 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "font-display text-3xl font-extrabold text-navy-foreground/15",
										children: ["0", i + 1]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-5 text-lg font-bold",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm text-navy-foreground/75",
									children: s.text
								})
							]
						}, s.title))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site grid gap-10 py-20 lg:grid-cols-2 lg:items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "Track record"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-extrabold text-navy md:text-4xl",
					children: "Trusted by government, NGOs and homeowners"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 text-muted-foreground",
					children: "From 146 solar street lights for REREC across three counties to hospital back-up in Embu and grid-tied plazas in Westlands."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "navy",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/projects",
						children: ["See our projects ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
				className: "grid grid-cols-2 gap-4",
				children: [
					["KES 25.4M", "REREC street lights, 2026"],
					["22 schools", "Solar PV, Wajir County"],
					["KES 63M+", "Kenya Power substation works"],
					["30 kWp", "ABC Place, Westlands"]
				].map(([v, l]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "font-display text-3xl font-extrabold text-sun",
						children: v
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-sm text-muted-foreground",
						children: l
					})]
				}, l))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "container-site",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid overflow-hidden rounded-3xl border bg-card shadow-soft md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "p-8 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-2 rounded-full bg-success-soft px-3 py-1 text-xs font-semibold text-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-3.5" }), " M-Pesa"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-2xl font-extrabold text-navy",
							children: "Pay with M-Pesa, the simple way"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: "Order online, then pay from your phone:"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "mt-4 space-y-1.5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "1. Lipa na M-Pesa → Pay Bill" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"2. Business no. ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "font-display text-navy",
										children: MPESA.paybillDisplay
									}),
									" (KCB)"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["3. Account no. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "font-display text-navy",
									children: MPESA.accountDisplay
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "4. Enter your confirmation code on the order page" })
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative bg-sun-soft p-8 md:p-10",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "size-8 text-sun" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-2xl font-extrabold text-navy",
							children: "Or spread the cost with KCB"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-foreground/80",
							children: "Low-interest clean energy asset financing, with repayments aligned to your electricity savings."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "navy",
							className: "mt-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/solutions",
								hash: "financing",
								children: "Ask about financing"
							})
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LatestNews, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site grid gap-10 py-20 lg:grid-cols-[1fr_1.5fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "eyebrow",
					children: "FAQ"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-2 text-3xl font-extrabold text-navy md:text-4xl",
					children: "Questions before you start"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted-foreground",
					children: "Still unsure? Our engineers are a WhatsApp message away."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "sun",
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						children: "Get a quote"
					})
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
				type: "single",
				collapsible: true,
				className: "rounded-2xl border bg-card px-6 shadow-soft",
				children: FAQS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
					value: f.q,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
						className: "text-left font-semibold",
						children: f.q
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
						className: "text-muted-foreground",
						children: f.a
					})]
				}, f.q))
			})]
		})
	] });
}
//#endregion
export { Home as component };
