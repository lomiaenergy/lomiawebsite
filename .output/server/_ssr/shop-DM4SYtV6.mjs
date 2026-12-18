import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as productsQuery } from "./shop.queries-CMTRpULn.mjs";
import { t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop-DM4SYtV6.js
var FEATURED_BRANDS = [
	{
		id: "Deye",
		label: "Deye"
	},
	{
		id: "JA Solar",
		label: "JA Solar"
	},
	{
		id: "Huawei",
		label: "Huawei"
	},
	{
		id: "Swatten",
		label: "Swatten"
	},
	{
		id: "Jinko Solar",
		label: "Jinko"
	}
];
var $$splitComponentImporter = () => import("./shop-C5xAnpXB.mjs");
var Route = createFileRoute("/shop/")({
	staticData: { sitemap: true },
	validateSearch: (s) => ({
		category: typeof s["category"] === "string" && CATEGORIES.some((c) => c.id === s["category"]) ? s["category"] : void 0,
		brand: typeof s["brand"] === "string" && FEATURED_BRANDS.some((b) => b.id === s["brand"]) ? s["brand"] : void 0,
		q: typeof s["q"] === "string" && s["q"].trim() ? s["q"].slice(0, 80) : void 0,
		sort: s["sort"] === "price-asc" || s["sort"] === "price-desc" ? s["sort"] : void 0
	}),
	head: () => ({ meta: [
		{ title: "Solar shop — Deye, JA Solar, Huawei, Swatten & Jinko | Lomia Energy" },
		{
			name: "description",
			content: "Shop Deye, JA Solar, Huawei, Swatten and Jinko solar panels, inverters and lithium batteries, plus complete home kits. M-Pesa checkout or request a quote."
		},
		{
			property: "og:title",
			content: "Lomia Energy solar shop"
		},
		{
			property: "og:description",
			content: "Genuine solar components and complete home systems, delivered across Kenya."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	loader: ({ context }) => context.queryClient.ensureQueryData(productsQuery()),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as n, FEATURED_BRANDS as t };
