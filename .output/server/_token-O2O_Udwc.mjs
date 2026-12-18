import { Zt as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { i as publicInvoicePaymentQuery } from "./_ssr/invoices.queries-B6s6BTqo.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_token-O2O_Udwc.js
var $$splitComponentImporter = () => import("./_token-BDqduY7G.mjs");
var $$splitErrorComponentImporter = () => import("./_token-QEJmWmfo.mjs");
var $$splitNotFoundComponentImporter = () => import("./_token-CDr0rms0.mjs");
var Route = createFileRoute("/invoice-payment/$token")({
	staticData: { sitemap: false },
	loader: async ({ context, params }) => {
		if (!/^[0-9a-f-]{36}$/i.test(params.token)) throw notFound();
		if (!await context.queryClient.ensureQueryData(publicInvoicePaymentQuery(params.token))) throw notFound();
	},
	head: () => ({
		meta: [
			{ title: "M-Pesa invoice payment | Lomia Energy" },
			{
				name: "description",
				content: "Submit your M-Pesa confirmation for a Lomia Energy solar payment request."
			},
			{
				property: "og:title",
				content: "Lomia Energy invoice payment"
			},
			{
				property: "og:description",
				content: "Private M-Pesa payment request for your solar project."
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
				content: "noindex,nofollow"
			}
		],
		links: [{
			rel: "stylesheet",
			href: "data:text/css,"
		}]
	}),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	errorComponent: lazyRouteComponent($$splitErrorComponentImporter, "errorComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
