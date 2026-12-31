import { S as useNavigate, _ as Outlet, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { r as identityQuery } from "./tracker.queries-OMQWoRJ1.mjs";
import { E as Package, K as FolderKanban, O as Newspaper, P as LogOut, S as ReceiptText, V as Inbox, d as Sparkles, i as Users, vt as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/route-CYCOJG99.js
var import_jsx_runtime = require_jsx_runtime();
function AdminShell({ children }) {
	const { data: identity } = useSuspenseQuery(identityQuery());
	const qc = useQueryClient();
	const navigate = useNavigate();
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		await navigate({
			to: "/auth",
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen overflow-x-clip bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
				className: "border-b bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-site flex flex-wrap items-center justify-between gap-3 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/admin",
						className: "flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: "/images/lomia-logo.png",
							alt: "Lomia Energy",
							className: "h-10 w-auto"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden border-l pl-4 text-sm font-semibold text-muted-foreground sm:block",
							children: "Operations"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "max-w-40 truncate text-sm text-muted-foreground",
								children: identity.displayName || "Staff account"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "icon",
								onClick: signOut,
								title: "Sign out",
								"aria-label": "Sign out",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "outline",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/",
									children: ["Website ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "border-b bg-card",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-site flex gap-1 overflow-x-auto py-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin",
								activeOptions: { exact: true },
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderKanban, {}), "Projects"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/inbox",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {}), "Quotes & orders"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/invoices",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ReceiptText, {}), "Invoices"]
							})
						}),
						identity.roles.includes("admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/products",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Package, {}), "Products"]
							})
						}),
						identity.roles.includes("admin") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/assistant",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), "Proposal assistant"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/news",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Newspaper, {}), "News"]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/admin/team",
								activeProps: { className: "bg-navy-soft text-navy" },
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), "Staff"]
							})
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "container-site min-w-0 py-8",
				children
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
//#endregion
export { SplitComponent as component };
