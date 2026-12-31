import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-zm7RQjT7.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { B as Info, C as Plus, W as House, ht as BatteryCharging, k as Minus, l as SunMedium, p as ShoppingCart, r as Wrench, s as Trash2, t as Zap, tt as Cpu, yt as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DvhvDJn6.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { r as productsQuery } from "./shop.queries-CeK7mjos.mjs";
import { n as formatNumber, t as formatKES } from "./format-BnVjmC44.mjs";
import { n as useCart } from "./cart-By2P-nT6.mjs";
import { t as QuoteForm } from "./quote-form-aQ3_5pkw.mjs";
import { t as PageHero } from "./page-hero-C-hxwzGM.mjs";
import { c as breakdownAsText, d as dailyWhFromAppliances, f as dailyWhFromBill, g as sizeSystem, h as recommendKit, i as BREAKDOWN_GROUPS, l as buildBreakdown, m as peakWFromAppliances, o as REGIONS, p as estimatePeakWFromDaily, t as APPLIANCE_PRESETS, u as dailyProductionKwh } from "./sizing--2TXZjz3.mjs";
import { t as Route } from "./size-my-system-C7GIiuxA.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/size-my-system-DB0vQEL9.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function SizingBreakdown({ items, result, input }) {
	if (items.length === 0) return null;
	const production = dailyProductionKwh(result, input.psh);
	const hasBattery = result.batteryModules > 0 && input.systemType !== "grid-tied";
	const flow = [
		{
			icon: SunMedium,
			label: "Solar panels",
			value: `${result.panels} panels`,
			sub: `${formatNumber(result.pvKwp, 2)} kWp`
		},
		{
			icon: Cpu,
			label: "Inverter",
			value: `${result.inverterKw} kW`,
			sub: "converts DC to AC"
		},
		...hasBattery ? [{
			icon: BatteryCharging,
			label: "Battery",
			value: `${formatNumber(result.batteryKwh, 2)} kWh`,
			sub: `${result.batteryModules} modules`
		}] : [],
		{
			icon: House,
			label: input.systemType === "off-grid" ? "Your loads" : "Your loads + grid",
			value: `${formatNumber(result.dailyKwh)} kWh/day`,
			sub: "what you use"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-16",
		"aria-labelledby": "breakdown-title",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "eyebrow",
				children: "What is in your system"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "breakdown-title",
				className: "mt-2 text-2xl font-extrabold text-navy md:text-3xl",
				children: "How your complete solar system is put together"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 max-w-2xl text-muted-foreground",
				children: "A working solar system is more than panels. Here is every part that is combined to power your site, and how each one was sized."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
				className: "mt-8 grid gap-3 sm:grid-cols-2 lg:flex lg:items-stretch",
				"aria-label": "How energy flows through the system",
				children: flow.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center gap-3 lg:flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex-1 rounded-2xl border bg-card p-4 shadow-soft",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { className: "size-5 text-sun" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground",
								children: f.label
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg font-bold text-navy",
								children: f.value
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: f.sub
							})
						]
					}), i < flow.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
						className: "hidden size-5 shrink-0 text-muted-foreground lg:block",
						"aria-hidden": true
					})]
				}, f.label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm text-muted-foreground",
				children: [
					"On an average day in your region these panels make about ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "text-navy",
						children: [formatNumber(production), " kWh"]
					}),
					", against the",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
						className: "text-navy",
						children: [formatNumber(result.dailyKwh), " kWh"]
					}),
					" you use."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 space-y-6",
				children: BREAKDOWN_GROUPS.map((group) => {
					const rows = items.filter((i) => i.group === group);
					if (rows.length === 0) return null;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border bg-card shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "border-b bg-surface px-5 py-3 text-sm font-bold uppercase tracking-wider text-navy",
							children: group
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "divide-y",
							children: rows.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "grid gap-2 px-5 py-4 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)_minmax(0,1.6fr)] md:gap-6",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-navy",
										children: row.name
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-0.5 text-sm text-muted-foreground",
										children: row.role
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display font-bold",
										children: row.quantity
									}), row.basis === "at_survey" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wrench, { className: "size-3" }), " Exact quantity confirmed at survey"]
									})] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-medium text-foreground/80",
											children: "How it is sized: "
										}), row.how]
									})
								]
							}, row.name))
						})]
					}, group);
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 flex items-start gap-2 text-xs text-muted-foreground",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "mt-0.5 size-3.5 shrink-0" }), "Panels, inverter and battery are sized from your inputs. Cabling, mounting and protection quantities depend on your site and are confirmed during the free survey, so your final quotation lists every item with a price."]
			})
		]
	});
}
var SYSTEM_TYPES = [
	{
		id: "hybrid",
		label: "Hybrid",
		text: "Solar + battery + KPLC. Cuts bills and covers outages."
	},
	{
		id: "off-grid",
		label: "Off-grid",
		text: "No KPLC connection. Battery carries you through the night."
	},
	{
		id: "grid-tied",
		label: "Grid-tied",
		text: "Daytime savings only, no battery."
	}
];
var lineId = 0;
var newLine = (p, qty = 1) => ({
	...p,
	qty,
	id: `l${++lineId}`
});
var STARTER_LINES = [
	newLine(APPLIANCE_PRESETS[0], 8),
	newLine(APPLIANCE_PRESETS[1], 1),
	newLine(APPLIANCE_PRESETS[2], 1),
	newLine(APPLIANCE_PRESETS[4], 1),
	newLine(APPLIANCE_PRESETS[6], 2)
];
function SizingPage() {
	const search = Route.useSearch();
	const { data: products } = useSuspenseQuery(productsQuery());
	const { add } = useCart();
	const [mode, setMode] = (0, import_react.useState)(search.bill ? "bill" : "appliances");
	const [bill, setBill] = (0, import_react.useState)(search.bill ?? 6e3);
	const [lines, setLines] = (0, import_react.useState)(STARTER_LINES);
	const [region, setRegion] = (0, import_react.useState)("north");
	const [systemType, setSystemType] = (0, import_react.useState)("hybrid");
	const [autonomy, setAutonomy] = (0, import_react.useState)(1);
	const psh = REGIONS.find((r) => r.id === region)?.psh ?? 5.5;
	const dailyWh = mode === "bill" ? dailyWhFromBill(bill) : dailyWhFromAppliances(lines);
	const peakW = mode === "bill" ? estimatePeakWFromDaily(dailyWh) : peakWFromAppliances(lines);
	const result = sizeSystem({
		dailyWh,
		peakW,
		psh,
		systemType,
		autonomyDays: autonomy
	});
	const sizingInput = {
		dailyWh,
		peakW,
		psh,
		systemType,
		autonomyDays: autonomy
	};
	const breakdown = (0, import_react.useMemo)(() => buildBreakdown(sizingInput, result), [
		dailyWh,
		peakW,
		psh,
		systemType,
		autonomy
	]);
	const kit = recommendKit(result, systemType);
	const kitProduct = kit ? products.find((p) => p.slug === kit.slug) : void 0;
	const sizingSummary = (0, import_react.useMemo)(() => ({
		mode,
		monthly_bill_kes: mode === "bill" ? bill : void 0,
		appliances: mode === "appliances" ? lines.map(({ name, watts, hours, qty }) => ({
			name,
			watts,
			hours,
			qty
		})) : void 0,
		region,
		system_type: systemType,
		daily_kwh: Number(result.dailyKwh.toFixed(2)),
		pv_kwp: result.pvKwp,
		panels: result.panels,
		inverter_kw: result.inverterKw,
		battery_kwh: Number(result.batteryKwh.toFixed(2)),
		recommended_kit: kit?.slug ?? null,
		breakdown: breakdown.map(({ group, name, quantity, basis }) => ({
			group,
			name,
			quantity,
			basis
		}))
	}), [
		mode,
		bill,
		lines,
		region,
		systemType,
		result,
		kit,
		breakdown
	]);
	const updateLine = (id, patch) => setLines((ls) => ls.map((l) => l.id === id ? {
		...l,
		...patch
	} : l));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Free sizing calculator",
			title: "Size your solar system in two minutes",
			children: "Tell us your monthly KPLC bill or list what you want to power. We'll work out the panels, inverter and battery you need — and match a ready-made kit."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site grid gap-8 py-12 lg:grid-cols-[1.35fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-navy",
						children: "1. Your energy use"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
						value: mode,
						onValueChange: (v) => setMode(v),
						className: "mt-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
								className: "grid w-full grid-cols-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "bill",
									children: "Use my KPLC bill"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
									value: "appliances",
									children: "List my appliances"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "bill",
								className: "pt-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
										htmlFor: "bill",
										children: "Average monthly electricity bill (KSh)"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
										id: "bill",
										type: "number",
										inputMode: "numeric",
										min: 0,
										step: 500,
										value: bill,
										onChange: (e) => setBill(Math.max(0, Number(e.target.value) || 0)),
										className: "mt-1.5 h-12 max-w-xs text-lg font-semibold"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-3 flex flex-wrap gap-2",
										children: [
											2500,
											5e3,
											1e4,
											2e4,
											5e4
										].map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setBill(v),
											className: "rounded-full border px-3 py-1 text-xs font-medium hover:border-sun hover:bg-sun-soft",
											children: formatKES(v)
										}, v))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-3 text-xs text-muted-foreground",
										children: [
											"We assume about KSh 30 per kWh including levies — that's roughly ",
											formatNumber(dailyWh / 1e3),
											" kWh a day."
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
								value: "appliances",
								className: "pt-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hidden grid-cols-[1fr_80px_70px_96px_32px] gap-2 px-1 text-xs font-medium text-muted-foreground sm:grid",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Appliance" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Watts" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Hrs/day" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Qty" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
										className: "mt-2 space-y-2",
										children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
											className: "grid grid-cols-[1fr_auto] gap-2 rounded-xl border p-2 sm:grid-cols-[1fr_80px_70px_96px_32px] sm:items-center sm:border-0 sm:p-0",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													value: l.name,
													"aria-label": "Appliance",
													onChange: (e) => updateLine(l.id, { name: e.target.value }),
													className: "col-span-2 sm:col-span-1"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													min: 0,
													"aria-label": "Watts",
													value: l.watts,
													onChange: (e) => updateLine(l.id, { watts: Math.max(0, Number(e.target.value) || 0) })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
													type: "number",
													min: 0,
													max: 24,
													step: .5,
													"aria-label": "Hours per day",
													value: l.hours,
													onChange: (e) => updateLine(l.id, { hours: Math.min(24, Math.max(0, Number(e.target.value) || 0)) })
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex items-center gap-1",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															type: "button",
															size: "icon",
															variant: "outline",
															className: "size-8",
															"aria-label": "Fewer",
															onClick: () => updateLine(l.id, { qty: Math.max(0, l.qty - 1) }),
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, {})
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
															className: "w-6 text-center text-sm font-semibold",
															children: l.qty
														}),
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
															type: "button",
															size: "icon",
															variant: "outline",
															className: "size-8",
															"aria-label": "More",
															onClick: () => updateLine(l.id, { qty: l.qty + 1 }),
															children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {})
														})
													]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
													type: "button",
													size: "icon",
													variant: "ghost",
													className: "size-8",
													"aria-label": `Remove ${l.name}`,
													onClick: () => setLines((ls) => ls.filter((x) => x.id !== l.id)),
													children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
												})
											]
										}, l.id))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-xs font-medium text-muted-foreground",
											children: "Add an appliance"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-2 flex flex-wrap gap-2",
											children: [APPLIANCE_PRESETS.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => setLines((ls) => [...ls, newLine(p)]),
												className: "rounded-full border px-3 py-1 text-xs font-medium hover:border-sun hover:bg-sun-soft",
												children: ["+ ", p.name]
											}, p.name)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setLines((ls) => [...ls, newLine({
													name: "Other appliance",
													watts: 100,
													hours: 2
												})]),
												className: "rounded-full border border-dashed px-3 py-1 text-xs font-medium hover:border-sun",
												children: "+ Custom"
											})]
										})]
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-navy",
							children: "2. Your site"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 grid gap-4 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "region",
									children: "Where is the system?"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "region",
									value: region,
									onChange: (e) => setRegion(e.target.value),
									className: "h-10 rounded-md border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
									children: REGIONS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: r.id,
										children: [
											r.label,
											" (~",
											r.psh,
											" sun hours)"
										]
									}, r.id))
								})]
							}), systemType === "off-grid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "autonomy",
									children: "Days of backup without sun"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
									id: "autonomy",
									value: autonomy,
									onChange: (e) => setAutonomy(Number(e.target.value)),
									className: "h-10 rounded-md border border-input bg-card px-3 text-sm shadow-sm",
									children: [
										1,
										2,
										3
									].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("option", {
										value: d,
										children: [
											d,
											" day",
											d > 1 ? "s" : ""
										]
									}, d))
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 text-sm font-medium",
							children: "System type"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-2 grid gap-3 sm:grid-cols-3",
							children: SYSTEM_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSystemType(t.id),
								"aria-pressed": systemType === t.id,
								className: `rounded-xl border p-4 text-left transition-colors ${systemType === t.id ? "border-sun bg-sun-soft" : "hover:border-sun/50"}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-display font-bold text-navy",
									children: t.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: t.text
								})]
							}, t.id))
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: "lg:sticky lg:top-32 lg:self-start",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "overflow-hidden rounded-2xl bg-gradient-navy text-navy-foreground shadow-lift",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "eyebrow",
								children: "Your recommended system"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-sm text-navy-foreground/75",
								children: ["Daily energy: ", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
									className: "text-navy-foreground",
									children: [formatNumber(result.dailyKwh), " kWh"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
								className: "mt-5 grid grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										icon: SunMedium,
										label: "Solar",
										value: `${formatNumber(result.pvKwp)} kWp`,
										sub: `${result.panels} × 585W`
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										icon: Cpu,
										label: "Inverter",
										value: `${result.inverterKw} kW`,
										sub: result.inverterKw >= 12 ? "3-phase likely" : "single-phase"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
										icon: BatteryCharging,
										label: "Battery",
										value: `${formatNumber(result.batteryKwh)} kWh`,
										sub: result.batteryKwh ? "lithium" : "none"
									})
								]
							}),
							systemType !== "off-grid" && result.monthlySavingsKes > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-5 flex items-center gap-2 rounded-xl bg-navy-foreground/10 p-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, { className: "size-4 shrink-0 text-sun" }),
									"Could save up to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: formatKES(result.monthlySavingsKes) }),
									" a month on KPLC."
								]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "bg-card p-6 text-card-foreground",
						children: [kitProduct ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: kitProduct.image_url,
								alt: "",
								className: "size-20 shrink-0 rounded-xl object-cover"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs font-semibold text-sun",
										children: "Best matching kit"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/shop/$slug",
										params: { slug: kitProduct.slug },
										className: "font-display font-bold leading-tight text-navy hover:underline",
										children: kitProduct.name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 font-display text-lg font-bold",
										children: formatKES(kitProduct.price_kes)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										size: "sm",
										variant: "sun",
										className: "mt-2",
										onClick: () => {
											add({
												productId: kitProduct.id,
												slug: kitProduct.slug,
												name: kitProduct.name,
												image: kitProduct.image_url,
												priceKes: kitProduct.price_kes
											});
											toast.success("Kit added to cart");
										},
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingCart, {}), " Add kit to cart"]
									})
								]
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: result.dailyKwh > 0 ? "Your needs are bigger than our standard kits — we'll design a custom system. Send your sizing below for a free quote." : "Add your bill or appliances to see a recommendation."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-[11px] text-muted-foreground",
							children: "Estimates only. Final design follows a site survey (roof space, shading, surge loads)."
						})]
					})]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SizingBreakdown, {
			items: breakdown,
			result,
			input: sizingInput
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "container-site",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-8 rounded-3xl border bg-surface p-8 md:grid-cols-[1fr_1.4fr] md:p-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow",
						children: "Free quote"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-2xl font-extrabold text-navy md:text-3xl",
						children: "Send us this sizing"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground",
						children: "We'll check it, confirm prices for installation and mounting, and get back to you within one working day."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteForm, {
					defaultType: systemType === "off-grid" ? "Solar and battery storage" : "Home solar system",
					defaultDetails: `Calculator: ${formatNumber(result.dailyKwh)} kWh/day → ${formatNumber(result.pvKwp)} kWp solar, ${result.inverterKw} kW inverter, ${formatNumber(result.batteryKwh)} kWh battery (${systemType}).${breakdown.length ? `\n\nSystem components:\n${breakdownAsText(breakdown)}` : ""}`,
					sizing: sizingSummary
				})]
			})
		})
	] });
}
function Stat({ icon: Icon, label, value, sub }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl bg-navy-foreground/10 p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-4 text-sun" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
				className: "mt-2 text-[11px] uppercase tracking-wider text-navy-foreground/60",
				children: label
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
				className: "font-display text-lg font-bold leading-tight",
				children: value
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-[11px] text-navy-foreground/60",
				children: sub
			})
		]
	});
}
//#endregion
export { SizingPage as component };
