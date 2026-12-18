import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { r as productsQuery } from "./shop.queries-CMTRpULn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/size-my-system-BIZ9bcqr.js
var $$splitComponentImporter = () => import("./size-my-system-BtovxKPw.mjs");
var Route = createFileRoute("/size-my-system")({
	staticData: { sitemap: true },
	validateSearch: (search) => {
		const n = Number(search["bill"]);
		return Number.isFinite(n) && n > 0 ? { bill: Math.min(n, 5e6) } : {};
	},
	head: () => ({ meta: [
		{ title: "Size my solar system — Lomia Energy calculator" },
		{
			name: "description",
			content: "Free solar sizing calculator for Kenya. Enter your KPLC bill or appliances to get the panels, inverter and battery you need — and a matching kit."
		},
		{
			property: "og:title",
			content: "Size your solar system in 2 minutes — Lomia Energy"
		},
		{
			property: "og:description",
			content: "Enter your KPLC bill or appliances and get a recommended solar system and kit."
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
export { Route as t };
