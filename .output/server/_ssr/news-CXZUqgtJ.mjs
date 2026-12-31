import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as NEWS_CATEGORIES } from "./news-aSPP7p3D.mjs";
import { o as postsQuery } from "./news.queries-CrWrJ7H3.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news-CXZUqgtJ.js
var $$splitComponentImporter = () => import("./news-CrmQEOqT.mjs");
var Route = createFileRoute("/news/")({
	staticData: { sitemap: true },
	validateSearch: (s) => ({ category: typeof s["category"] === "string" && NEWS_CATEGORIES.some((c) => c.id === s["category"]) ? s["category"] : void 0 }),
	head: () => ({ meta: [
		{ title: "News & press releases | Lomia Energy" },
		{
			name: "description",
			content: "Press releases, project stories and solar guides from Lomia Energy, Kenya's solar EPC partner."
		},
		{
			property: "og:title",
			content: "Lomia Energy news & press releases"
		},
		{
			property: "og:type",
			content: "website"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(postsQuery()),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
