import { v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as identityQuery } from "./_ssr/tracker.queries-OMQWoRJ1.mjs";
import { n as adminPostQuery } from "./_ssr/news.queries-CrWrJ7H3.mjs";
import { t as adminHead } from "./_ssr/admin-head-DsyNEl6v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-D5GeCf-m.js
var $$splitComponentImporter = () => import("./_id-C2ohm3_S.mjs");
var Route = createFileRoute("/_authenticated/admin/news/$id")({
	staticData: { sitemap: false },
	loader: async ({ context, params }) => {
		await context.queryClient.ensureQueryData(identityQuery());
		if (params.id !== "new") await context.queryClient.ensureQueryData(adminPostQuery(params.id));
	},
	head: () => adminHead("Edit article", "Write and publish a news article."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
