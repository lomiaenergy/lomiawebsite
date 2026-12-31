import { v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as adminHead } from "./_ssr/admin-head-DsyNEl6v.mjs";
import { t as adminProductQuery } from "./_ssr/product-admin.queries-JI-5amAI.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-D-XvJwEm.js
var $$splitComponentImporter = () => import("./_id-DKa3VUwI.mjs");
var Route = createFileRoute("/_authenticated/admin/products/$id")({
	staticData: { sitemap: false },
	loader: async ({ context, params }) => {
		if (params.id !== "new") await context.queryClient.ensureQueryData(adminProductQuery(params.id));
	},
	head: () => adminHead("Edit product", "Update product details, price and photo."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
