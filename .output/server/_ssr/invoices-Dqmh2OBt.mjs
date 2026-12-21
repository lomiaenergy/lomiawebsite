import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as adminHead } from "./admin-head-DsyNEl6v.mjs";
import { n as invoiceListQuery } from "./invoices.queries-DSvuVCQk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices-Dqmh2OBt.js
var $$splitComponentImporter = () => import("./invoices-2jsqgeE1.mjs");
var Route = createFileRoute("/_authenticated/admin/invoices/")({
	staticData: { sitemap: false },
	validateSearch: (s) => ({
		...Number(s["page"]) > 0 ? { page: Math.min(1e5, Math.floor(Number(s["page"]))) } : {},
		...typeof s["q"] === "string" && s["q"] ? { q: s["q"].slice(0, 100) } : {}
	}),
	loaderDeps: ({ search }) => ({
		page: search.page ?? 0,
		q: search.q ?? ""
	}),
	loader: ({ context, deps }) => context.queryClient.ensureQueryData(invoiceListQuery(deps.page, deps.q)),
	head: () => adminHead("Invoices", "Private Lomia Energy invoice draft register and eTIMS preparation."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
