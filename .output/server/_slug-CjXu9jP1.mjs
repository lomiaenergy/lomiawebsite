import { Zt as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as productQuery, r as productsQuery } from "./_ssr/shop.queries-Cdx4Ozsb.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-CjXu9jP1.js
var $$splitComponentImporter = () => import("./_slug-MQK1562R.mjs");
var $$splitNotFoundComponentImporter = () => import("./_slug-CPOZi0bl.mjs");
var Route = createFileRoute("/shop/$slug")({
	staticData: { sitemap: true },
	loader: async ({ context, params }) => {
		const product = await context.queryClient.ensureQueryData(productQuery(params.slug));
		if (!product) throw notFound();
		await context.queryClient.ensureQueryData(productsQuery());
		return {
			name: product.name,
			description: product.short_description
		};
	},
	head: ({ loaderData }) => ({ meta: loaderData ? [
		{ title: `${loaderData.name} | Lomia Energy shop` },
		{
			name: "description",
			content: loaderData.description
		},
		{
			property: "og:title",
			content: loaderData.name
		},
		{
			property: "og:description",
			content: loaderData.description
		},
		{
			property: "og:type",
			content: "product"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] : [{ title: "Product unavailable | Lomia Energy" }, {
		name: "robots",
		content: "noindex"
	}] }),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
