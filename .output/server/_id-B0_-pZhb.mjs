import { v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { t as adminHead } from "./_ssr/admin-head-DsyNEl6v.mjs";
import { t as invoiceDetailQuery } from "./_ssr/invoices.queries-DSvuVCQk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-B0_-pZhb.js
var $$splitComponentImporter = () => import("./_id-pqRyHIrU.mjs");
var Route = createFileRoute("/_authenticated/admin/invoices/$id")({
	staticData: { sitemap: false },
	loader: ({ context, params }) => context.queryClient.ensureQueryData(invoiceDetailQuery(params.id)),
	head: () => adminHead("Invoice draft", "Private Lomia Energy invoice details, VAT breakdown and draft PDF export."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
