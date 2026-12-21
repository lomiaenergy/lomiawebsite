import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { F as Lamp, P as Landmark, U as Flame, Y as Droplets, ht as ArrowRight, lt as Building2, q as Factory, r as Wrench, st as Check, ut as Battery } from "../_libs/lucide-react.mjs";
import { t as PageHero } from "./page-hero-C-hxwzGM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/solutions-D2LEBNY4.js
var import_jsx_runtime = require_jsx_runtime();
var SOLUTIONS = [
	{
		icon: Factory,
		title: "Commercial & industrial solar",
		text: "Grid-tied, off-grid and hybrid systems for factories, plazas and agro-processing."
	},
	{
		icon: Battery,
		title: "Battery energy storage",
		text: "Lithium storage for backup and off-grid sites, paired with solar PV."
	},
	{
		icon: Building2,
		title: "Schools & institutions",
		text: "Solar plants for schools, TVET colleges, hospitals and government facilities."
	},
	{
		icon: Droplets,
		title: "Solar water pumping",
		text: "Turnkey borehole systems for communities, livestock and irrigation.",
		img: "/images/pump.webp"
	},
	{
		icon: Flame,
		title: "Solar water heating",
		text: "Pressurised systems from 100 L to 300 L and above for homes, guest houses and institutions."
	},
	{
		icon: Lamp,
		title: "Solar street lighting",
		text: "Stand-alone lights for towns, county roads and markets.",
		img: "/images/streetlight.webp"
	},
	{
		icon: Wrench,
		title: "Electrical & civil works",
		text: "Substation civil works, switchgear, transmission lines and generator panel integration."
	}
];
function SolutionsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "What we do",
			title: "Solar solutions for every site",
			children: "Tell us what you want to power — we survey, design, supply, install and help you finance it."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "container-site py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3",
				children: SOLUTIONS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "flex flex-col overflow-hidden rounded-2xl border bg-card shadow-soft",
					children: [s.img && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: s.img,
						alt: "",
						loading: "lazy",
						className: "aspect-[16/9] w-full object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-1 flex-col p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { className: "size-7 text-sun" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-4 text-lg font-bold text-navy",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2 flex-1 text-sm text-muted-foreground",
								children: s.text
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								className: "mt-4 inline-flex items-center gap-1 text-sm font-semibold text-navy hover:text-sun",
								children: ["Ask for a quote ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "size-4" })]
							})
						]
					})]
				}, s.title))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "financing",
			className: "container-site scroll-mt-32",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-10 overflow-hidden rounded-3xl bg-gradient-navy p-8 text-navy-foreground md:grid-cols-2 md:p-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Landmark, { className: "size-9 text-sun" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "eyebrow mt-4",
						children: "Clean energy financing"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl font-extrabold",
						children: "Go solar without paying the full cost upfront"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-navy-foreground/80",
						children: "Our Green Energy Transition partnership with KCB Bank Kenya Limited helps commercial, agricultural and institutional clients finance their systems. Eligibility and terms are set by the bank."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "sun",
						size: "lg",
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							children: "Ask about financing"
						})
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-4 self-center",
					children: [
						"Low-interest clean energy asset financing",
						"Repayments aligned to your utility savings",
						"Site audits, project evaluation and faster approvals",
						"One accountable EPC contractor from survey to commissioning"
					].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-3 rounded-xl bg-navy-foreground/5 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "mt-0.5 size-5 shrink-0 text-sun" }),
							" ",
							t
						]
					}, t))
				})]
			})
		})
	] });
}
//#endregion
export { SolutionsPage as component };
