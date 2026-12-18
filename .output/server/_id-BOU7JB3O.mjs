import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as invoiceDetailQuery } from "./_ssr/invoices.queries-B6s6BTqo.mjs";
import { t as Route } from "./_id-BmDpqCTQ.mjs";
import { F as FolderKanban, ct as ArrowLeft } from "./_libs/lucide-react.mjs";
import { t as InvoiceEditor } from "./_ssr/invoice-editor-BhTqLfbl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-BOU7JB3O.js
var import_jsx_runtime = require_jsx_runtime();
function Invoice() {
	const { id } = Route.useParams();
	const { data } = useSuspenseQuery(invoiceDetailQuery(id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-wrap justify-between gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/admin/invoices",
			className: "inline-flex items-center gap-2 text-sm text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "size-4" }), "Invoices"]
		}), data.draft.project_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/admin/projects/$id",
			params: { id: data.draft.project_id },
			className: "inline-flex items-center gap-2 text-sm text-navy",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FolderKanban, { className: "size-4" }), "Linked project"]
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(InvoiceEditor, {
		initial: data.draft,
		number: data.number
	}, id)] });
}
//#endregion
export { Invoice as component };
