import { i as whatsappLink, n as SITE, r as telLink } from "./site-ChaiOfH9.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { D as Mail, E as MapPin, b as Phone, w as MessageCircle } from "../_libs/lucide-react.mjs";
import { t as QuoteForm } from "./quote-form-iEp6kssS.mjs";
import { t as PageHero } from "./page-hero-C-hxwzGM.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-Dnzup5lv.js
var import_jsx_runtime = require_jsx_runtime();
var LEADERSHIP = [
	["Abdullahi Hassan Mohamed", "Overall Director"],
	["Yassin Yusuf Ali", "Executive Director"],
	["Ahmed Farah", "Operations Manager & Chief Engineer"],
	["Hansroy Ochieng", "ICT Operations Director"],
	["Sylvester Nyaolo Juma", "Lead Solar PV Technician, EPRA Class T3"]
];
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHero, {
			eyebrow: "Contact",
			title: "Get a quote for your site",
			children: "Message us on WhatsApp or send the form. We reply with the next steps within one working day."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site grid gap-10 py-16 lg:grid-cols-[1fr_1.4fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "mpesa",
						size: "xl",
						className: "w-full sm:w-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsappLink("Hello Lomia Energy, I'd like a solar quote."),
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " Chat on WhatsApp"]
						})
					}),
					SITE.offices.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "mt-1 size-5 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-navy",
							children: o.label
						}), o.lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: l
						}, l))] })]
					}, o.label)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "mt-1 size-5 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-navy",
							children: "Phone"
						}), SITE.phones.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: telLink(p),
							className: "block text-sm text-muted-foreground hover:text-navy",
							children: p
						}, p))] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, { className: "mt-1 size-5 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-navy",
							children: "Email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: `mailto:${SITE.email}`,
							className: "text-sm text-muted-foreground hover:text-navy",
							children: SITE.email
						})] })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl border bg-card p-6 shadow-soft md:p-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-extrabold text-navy",
						children: "Send an enquiry"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: "Send your location, recent electricity bills and what you want to power."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuoteForm, {})
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "container-site",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-2xl font-extrabold text-navy",
				children: "Our leadership"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5",
				children: LEADERSHIP.map(([n, r]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "rounded-2xl border bg-card p-5 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid size-12 place-items-center rounded-full bg-gradient-sun font-display font-bold text-sun-foreground",
							children: n.split(" ").map((w) => w[0]).slice(0, 2).join("")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 font-bold text-navy",
							children: n
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: r
						})
					]
				}, n))
			})]
		})
	] });
}
//#endregion
export { ContactPage as component };
