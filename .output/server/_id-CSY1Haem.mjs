import { v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as adminHead } from "./_ssr/admin-head-DsyNEl6v.mjs";
import { c as trackerDetailQuery } from "./_ssr/tracker.queries-Bftk5HAO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-CSY1Haem.js
var $$splitComponentImporter = () => import("./_id-gfflScCt.mjs");
var Route = createFileRoute("/_authenticated/admin/projects/$id")({
	staticData: { sitemap: false },
	loader: ({ context, params }) => context.queryClient.ensureQueryData(trackerDetailQuery(params.id)),
	head: () => adminHead("Site & equipment history", "Private customer assessments, project payments, installation handover, equipment warranties and service history."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
