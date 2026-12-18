import { v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as invoiceDetailQuery } from "./_ssr/invoices.queries-B6s6BTqo.mjs";
import { t as adminHead } from "./_ssr/admin-head-DsyNEl6v.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-BmDpqCTQ.js
var $$splitComponentImporter = () => import("./_id-BOU7JB3O.mjs");
var Route = createFileRoute("/_authenticated/admin/invoices/$id")({
	staticData: { sitemap: false },
	loader: ({ context, params }) => context.queryClient.ensureQueryData(invoiceDetailQuery(params.id)),
	head: () => adminHead("Invoice draft", "Private Lomia Energy invoice details, VAT breakdown and draft PDF export."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
