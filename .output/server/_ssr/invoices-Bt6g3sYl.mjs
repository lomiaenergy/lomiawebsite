import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { r as displayDate } from "./tracker-CFPVFS8Y.mjs";
import { n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { Y as FilePlusCorner, ct as ChevronRight, lt as ChevronLeft, v as Search, vt as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as formatKES } from "./format-BnVjmC44.mjs";
import { n as invoiceListQuery } from "./invoices.queries-jYleTp36.mjs";
import { t as Route } from "./invoices-HcPEeSDi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices-Bt6g3sYl.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Invoices() {
	const { page = 0, q = "" } = Route.useSearch();
	const { data } = useSuspenseQuery(invoiceListQuery(page, q));
	const navigate = useNavigate();
	const [search, setSearch] = (0, import_react.useState)(q);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-sun",
				children: "Lomia Energy accounts"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-1 text-3xl font-bold text-navy",
				children: "Invoices"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/admin/invoices/new",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilePlusCorner, {}), "New invoice"]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap items-center justify-between gap-4 border-y py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm text-muted-foreground",
				children: [data.count, " invoice drafts"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "flex w-full gap-2 sm:w-auto",
				onSubmit: (e) => {
					e.preventDefault();
					navigate({
						to: "/admin/invoices",
						search: {
							page: 0,
							q: search
						}
					});
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
					"aria-label": "Search invoices",
					placeholder: "Customer or draft number",
					value: search,
					onChange: (e) => setSearch(e.target.value),
					maxLength: 100
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "outline",
					size: "icon",
					"aria-label": "Search",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative mt-6 overflow-x-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
				className: "w-full min-w-[600px] text-left text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
					className: "border-b text-muted-foreground",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: [
						"Invoice",
						"Customer",
						"Date",
						"Total (KES)",
						"Status",
						""
					].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
						className: "px-3 py-3 font-medium",
						children: h
					}, i)) })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", {
					className: "divide-y",
					children: data.rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-5 font-semibold text-navy",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/invoices/$id",
								params: { id: r.id },
								children: r.draft_number
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-5",
							children: r.customer_name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-5",
							children: displayDate(r.invoice_date)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-5 font-semibold",
							children: formatKES(r.total_kes)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
							className: "px-3 py-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sun",
								children: "Draft · eTIMS pending"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "ghost",
							size: "icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/admin/invoices/$id",
								params: { id: r.id },
								"aria-label": `Open ${r.draft_number}`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
							})
						}) })
					] }, r.id))
				})]
			})
		}),
		!data.rows.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "border-b py-12 text-center text-muted-foreground",
			children: q ? "No matching invoices." : "No invoices yet."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-sm text-muted-foreground",
				children: ["Page ", page + 1]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: !page,
					"aria-label": "Previous page",
					onClick: () => navigate({
						to: "/admin/invoices",
						search: {
							q,
							page: page - 1
						}
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: (page + 1) * 20 >= data.count,
					"aria-label": "Next page",
					onClick: () => navigate({
						to: "/admin/invoices",
						search: {
							q,
							page: page + 1
						}
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
				})]
			})]
		})
	] });
}
//#endregion
export { Invoices as component };
