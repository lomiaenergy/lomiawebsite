import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as adminHead } from "./admin-head-DsyNEl6v.mjs";
import { l as trackerInboxQuery } from "./tracker.queries-Bftk5HAO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/inbox-YQSBBhtK.js
var $$splitComponentImporter = () => import("./inbox-acE6CcUT.mjs");
var Route = createFileRoute("/_authenticated/admin/inbox")({
	staticData: { sitemap: false },
	validateSearch: (s) => Number(s["page"]) > 0 ? { page: Math.floor(Number(s["page"])) } : {},
	loaderDeps: ({ search }) => ({ page: search.page ?? 0 }),
	loader: ({ context, deps }) => context.queryClient.ensureQueryData(trackerInboxQuery(deps.page)),
	head: () => adminHead("Quotes & orders", "Private website enquiries and customer orders linked to installation projects."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
