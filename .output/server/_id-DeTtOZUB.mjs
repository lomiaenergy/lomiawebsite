import { Zt as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as orderQuery } from "./_ssr/shop.queries-CeK7mjos.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-DeTtOZUB.js
var $$splitComponentImporter = () => import("./_id-CElGByEZ.mjs");
var $$splitNotFoundComponentImporter = () => import("./_id-Ck667-l22.mjs");
var Route = createFileRoute("/order/$id")({
	staticData: { sitemap: false },
	loader: async ({ context, params }) => {
		if (!/^[0-9a-f-]{36}$/i.test(params.id)) throw notFound();
		if (!await context.queryClient.ensureQueryData(orderQuery(params.id))) throw notFound();
	},
	head: () => ({ meta: [
		{ title: "Your order | Lomia Energy" },
		{
			name: "description",
			content: "Pay for your Lomia Energy order with M-Pesa and track its status."
		},
		{
			property: "og:title",
			content: "Your Lomia Energy order"
		},
		{
			property: "og:description",
			content: "Pay with M-Pesa and track your solar order."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex"
		}
	] }),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
