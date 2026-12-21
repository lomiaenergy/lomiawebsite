import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as STAGE_LABELS, r as displayDate, t as PROJECT_STAGES } from "./tracker-CFPVFS8Y.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { d as trackerOverviewQuery, u as trackerListQuery } from "./tracker.queries-ByGWb5hv.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { H as FolderKanban, at as ChevronLeft, ct as CalendarDays, ft as Banknote, h as Search, ht as ArrowRight, it as ChevronRight, r as Wrench, y as Plus } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C47pSKHu.mjs";
import { i as DialogTitle, n as DialogContent, r as DialogDescription, s as ProjectEditor, t as Dialog } from "./record-editor-B4ZmMvTg.mjs";
import { t as Route } from "./admin-Dbz4XD9q.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-DwhgwjXK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectDashboard() {
	const search = Route.useSearch();
	const page = search.page ?? 0;
	const { data } = useSuspenseQuery(trackerListQuery(page, search.q ?? "", search.stage ?? ""));
	const { data: overview } = useSuspenseQuery(trackerOverviewQuery());
	const [creating, setCreating] = (0, import_react.useState)(false);
	const qc = useQueryClient();
	const navigate = useNavigate();
	function find(e) {
		e.preventDefault();
		const q = String(new FormData(e.currentTarget).get("q") ?? "");
		navigate({
			to: "/admin",
			search: {
				q,
				...search.stage ? { stage: search.stage } : {}
			}
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-end justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm font-semibold text-muted-foreground",
				children: "INSTALLATIONS & AFTER-SALES"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "mt-2 text-3xl font-bold text-navy",
				children: "Project register"
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				onClick: () => setCreating(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "New project"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8 grid gap-6 border-y py-6 sm:grid-cols-3",
			children: [
				{
					label: "Active projects",
					value: overview.active,
					icon: FolderKanban
				},
				{
					label: "Open service cases",
					value: overview.openService,
					icon: Wrench
				},
				{
					label: "Overdue instalments",
					value: overview.overduePayments,
					icon: Banknote
				}
			].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(m.icon, { className: "size-6 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-3xl font-bold text-navy",
					children: m.value
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: m.label
				})] })]
			}, m.label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-8 grid gap-8 xl:grid-cols-[minmax(0,1fr)_18rem]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: find,
							className: "flex min-w-0 flex-1 gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								name: "q",
								defaultValue: search.q ?? "",
								"aria-label": "Search projects",
								placeholder: "Customer, site, phone or project number",
								className: "min-w-0"
							}, search.q), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								variant: "outline",
								size: "icon",
								"aria-label": "Search projects",
								title: "Search",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {})
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
							value: search.stage || "all",
							onValueChange: (stage) => {
								navigate({
									to: "/admin",
									search: {
										...search.q ? { q: search.q } : {},
										...stage !== "all" ? { stage } : {}
									}
								});
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
								className: "w-44",
								"aria-label": "Project stage",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: "all",
								children: "All stages"
							}), PROJECT_STAGES.map((stage) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
								value: stage,
								children: STAGE_LABELS[stage]
							}, stage))] })]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "relative mt-5 overflow-x-auto",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
								className: "border-y bg-muted",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3",
										children: "Project / customer"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3",
										children: "Location"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3",
										children: "Stage"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3",
										children: "Installation"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
										className: "p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "sr-only",
											children: "Open"
										})
									})
								] })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: data.projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
								className: "border-b",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", {
										className: "p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/admin/projects/$id",
											params: { id: p.id },
											className: "font-semibold text-navy hover:underline",
											children: p.site_name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-xs text-muted-foreground",
											children: [
												p.project_number,
												" · ",
												p.customer_name
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3",
										children: p.location
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: p.status === "commissioned" ? "text-success" : "text-navy",
											children: STAGE_LABELS[p.status] ?? p.status
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "whitespace-nowrap p-3",
										children: displayDate(p.installation_date)
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
										className: "p-3",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "ghost",
											size: "icon",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/admin/projects/$id",
												params: { id: p.id },
												"aria-label": `Open ${p.site_name}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
											})
										})
									})
								]
							}, p.id)) })]
						})
					}),
					!data.projects.length && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-b py-12 text-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderKanban, { className: "mx-auto mb-3 size-8 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: search.q || search.stage ? "No matching projects" : "No projects yet"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-sm text-muted-foreground",
							children: [
								data.count,
								" projects · Page ",
								page + 1
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								"aria-label": "Previous page",
								disabled: page === 0,
								onClick: () => navigate({
									to: "/admin",
									search: {
										...search,
										page: page - 1
									}
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, {})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								"aria-label": "Next page",
								disabled: (page + 1) * 30 >= data.count,
								onClick: () => navigate({
									to: "/admin",
									search: {
										...search,
										page: page + 1
									}
								}),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})
							})]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "border-t pt-5 xl:border-l xl:border-t-0 xl:pl-6 xl:pt-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 text-base font-bold",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-sun" }), "Installation schedule"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-4 divide-y",
						children: overview.scheduled.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/admin/projects/$id",
							params: { id: p.id },
							className: "block py-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-semibold text-sun",
									children: displayDate(p.installation_date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 font-semibold",
									children: p.site_name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: p.technician || "Team not assigned"
								})
							]
						}, p.id))
					}),
					!overview.scheduled.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-sm text-muted-foreground",
						children: "No installations scheduled."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: creating,
			onOpenChange: setCreating,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[90dvh] max-w-3xl overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: "New installation project" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, { children: "Customer and site record" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectEditor, { onSaved: async (id) => {
						setCreating(false);
						await qc.invalidateQueries({ queryKey: ["tracker"] });
						await navigate({
							to: "/admin/projects/$id",
							params: { id }
						});
					} })
				]
			})
		})
	] });
}
//#endregion
export { ProjectDashboard as component };
