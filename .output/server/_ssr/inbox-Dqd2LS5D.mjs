import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { r as displayDate } from "./tracker-CFPVFS8Y.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { l as trackerInboxQuery, n as convertToProject } from "./tracker.queries-OMQWoRJ1.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./tabs-zm7RQjT7.mjs";
import { C as Plus, ct as ChevronRight, lt as ChevronLeft, yt as ArrowRight } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as formatKES } from "./format-BnVjmC44.mjs";
import { t as Route } from "./inbox-DdISgEzt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inbox-Dqd2LS5D.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminInbox() {
	const { page = 0 } = Route.useSearch();
	const { data } = useSuspenseQuery(trackerInboxQuery(page));
	const convert = useServerFn(convertToProject);
	const navigate = useNavigate();
	const qc = useQueryClient();
	const [busy, setBusy] = (0, import_react.useState)(null);
	async function create(id, source) {
		setBusy(id);
		try {
			const row = await convert({ data: {
				id,
				source
			} });
			await qc.invalidateQueries({ queryKey: ["tracker"] });
			await navigate({
				to: "/admin/projects/$id",
				params: { id: row.id }
			});
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not create project");
		} finally {
			setBusy(null);
		}
	}
	function projectButton(linked, id, source) {
		return linked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "outline",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/admin/projects/$id",
				params: { id: linked.id },
				children: ["Open project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			disabled: busy !== null,
			onClick: () => create(id, source),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), busy === id ? "Creating…" : "Create project"]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-bold text-navy",
			children: "Quotes & orders"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "quotes",
			className: "mt-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "quotes",
					children: [
						"Quote requests (",
						data.quoteCount,
						")"
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsTrigger, {
					value: "orders",
					children: [
						"Shop orders (",
						data.orderCount,
						")"
					]
				})] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "quotes",
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y border-y",
						children: data.quotes.map((q) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "py-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-start justify-between gap-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
											className: "text-lg font-bold",
											children: q.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: [
												q.contact,
												" · ",
												q.location || "Location not specified",
												" · ",
												displayDate(q.created_at)
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm font-semibold text-sun",
											children: q.project_type || "Solar enquiry"
										})
									] }), projectButton(q.installation_projects, q.id, "quote")]
								}),
								q.details && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 whitespace-pre-wrap text-sm",
									children: q.details
								}),
								q.sizing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
									className: "mt-3 text-sm",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
										className: "cursor-pointer text-navy",
										children: "Customer assessment"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
										className: "mt-2 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-md bg-muted p-4 text-xs",
										children: JSON.stringify(q.sizing, null, 2)
									})]
								})
							]
						}, q.id))
					}), !data.quotes.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-10 text-muted-foreground",
						children: "No quote requests."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "orders",
					className: "mt-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y border-y",
						children: data.orders.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
							className: "py-6",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-start justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-sun",
										children: [
											o.order_number,
											" · ",
											o.status.replaceAll("_", " ")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "mt-2 text-lg font-bold",
										children: o.customer_name
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-sm text-muted-foreground",
										children: [
											o.phone,
											" · ",
											o.town,
											", ",
											o.county
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 font-semibold",
										children: formatKES(o.total_kes)
									}),
									o.mpesa_code && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm",
										children: ["Submitted M-Pesa code: ", o.mpesa_code]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs text-muted-foreground",
										children: [
											o.wants_installation ? "Installation requested" : "Supply order",
											" · ",
											displayDate(o.created_at)
										]
									})
								] }), projectButton(o.installation_projects, o.id, "order")]
							})
						}, o.id))
					}), !data.orders.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-10 text-muted-foreground",
						children: "No shop orders."
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex items-center justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "text-sm text-muted-foreground",
				children: ["Page ", page + 1]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: page === 0,
					"aria-label": "Previous page",
					onClick: () => navigate({
						to: "/admin/inbox",
						search: { page: page - 1 }
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "icon",
					disabled: (page + 1) * 20 >= Math.max(data.quoteCount, data.orderCount),
					"aria-label": "Next page",
					onClick: () => navigate({
						to: "/admin/inbox",
						search: { page: page + 1 }
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
				})]
			})]
		})
	] });
}
//#endregion
export { AdminInbox as component };
