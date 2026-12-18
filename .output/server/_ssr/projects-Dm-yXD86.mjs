import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { t as PageHero } from "./page-hero-C-hxwzGM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/projects-Dm-yXD86.js
var import_jsx_runtime = require_jsx_runtime();
var MAJOR = [
	[
		"KES 25.4M",
		"REREC / REA street lights",
		"2026 · 146 lights in Kwale, Turkana and Vihiga"
	],
	[
		"KES 13.6M",
		"National Irrigation Authority",
		"2016–17 · Solar street lighting"
	],
	[
		"22 schools",
		"REREC / REA, Wajir County",
		"2015 · Solar PV systems commissioned"
	],
	[
		"KES 5.2M",
		"World Vision, Kisaku Dispensary",
		"2019–20 · Homa Bay County"
	],
	[
		"KES 3.4M",
		"Embu County Referral Hospital",
		"2020 · 10 kVA solar back-up"
	],
	[
		"KES 63M+",
		"Kenya Power substation civil works",
		"Migori, Ikonge, Muhoroni, Westlands"
	]
];
var INSTALLS = [
	[
		"ABC Place",
		"Westlands, Nairobi",
		"Grid-tie",
		"30.00 kWp",
		"Dec 2024"
	],
	[
		"Zahid A.",
		"Muthaiga, Nairobi",
		"Off-grid",
		"26.04 kWp",
		"Dec 2024"
	],
	[
		"A. Sagar",
		"Bamburi, Mombasa",
		"Solar hybrid",
		"12.30 kWp",
		"Mar 2025"
	],
	[
		"Nexus Business Centre",
		"Kamakis, Ruiru",
		"Off-grid",
		"11.20 kWp",
		"Feb 2025"
	],
	[
		"Pembe Flour Mills",
		"South B, Nairobi",
		"Borehole solar",
		"10.20 kWp",
		"Oct 2022"
	],
	[
		"Kevinsons Poultry",
		"Rongai, Kajiado",
		"Off-grid",
		"10.00 kWp",
		"Sep 2024"
	],
	[
		"Wicks Mwethi",
		"Muthaiga, Nairobi",
		"Solar hybrid",
		"7.50 kWp",
		"Jun 2025"
	],
	[
		"Amref Sacco",
		"Kasarani, Nairobi",
		"Borehole solar",
		"6.96 kWp",
		"Oct 2024"
	],
	[
		"Jamia Mosque",
		"Lodwar",
		"Solar hybrid",
		"6.20 kWp",
		"Jan 2025"
	]
];
var CLIENTS = [
	"REREC / REA",
	"Kenya Power",
	"National Irrigation Authority",
	"World Vision",
	"County Governments",
	"KCB Bank"
];
function ProjectsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
		eyebrow: "Track record",
		title: "Projects we have delivered",
		children: "Public institutions, county governments, NGOs and private clients across Kenya."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: MAJOR.map(([v, t, s]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-3xl font-extrabold text-sun",
							children: v
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-3 font-bold text-navy",
							children: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: s
						})
					]
				}, t))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-20 text-2xl font-extrabold text-navy md:text-3xl",
				children: "Commercial and private installations"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 overflow-x-auto rounded-2xl border bg-card shadow-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full min-w-[640px] text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "bg-muted text-xs uppercase tracking-wider text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
							"Client",
							"Location",
							"System",
							"Capacity",
							"Date"
						].map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
							className: "px-5 py-3 font-semibold",
							children: h
						}, h)) })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
						className: "divide-y",
						children: INSTALLS.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
							className: "hover:bg-surface",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-3 font-semibold text-navy",
									children: r[0]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-3",
									children: r[1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-3",
									children: r[2]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-3 font-display font-bold",
									children: r[3]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
									className: "px-5 py-3 text-muted-foreground",
									children: r[4]
								})
							]
						}, r[0]))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 flex flex-wrap justify-center gap-3",
				children: CLIENTS.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-full border bg-card px-5 py-2 font-display text-sm font-bold text-navy/70",
					children: c
				}, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-16 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					asChild: true,
					variant: "sun",
					size: "lg",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						children: "Start your project"
					})
				})
			})
		]
	})] });
}
//#endregion
export { ProjectsPage as component };
