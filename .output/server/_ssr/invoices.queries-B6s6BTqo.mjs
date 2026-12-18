import { r as __exportAll$1 } from "../_runtime.mjs";
import { n as invoiceList, r as publicInvoicePayment, t as invoiceDetail } from "./invoices.functions-C2sIp0hr.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices.queries-B6s6BTqo.js
var invoices_queries_B6s6BTqo_exports = /* @__PURE__ */ __exportAll$1({
	i: () => publicInvoicePaymentQuery,
	n: () => invoiceListQuery,
	r: () => invoices_queries_exports,
	t: () => invoiceDetailQuery
});
var __defProp = Object.defineProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!no_symbols) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var invoices_queries_exports = /* @__PURE__ */ __exportAll({
	invoiceDetailQuery: () => invoiceDetailQuery,
	invoiceListQuery: () => invoiceListQuery,
	publicInvoicePaymentQuery: () => publicInvoicePaymentQuery
});
var invoiceListQuery = (page, search) => queryOptions({
	queryKey: [
		"invoices",
		"list",
		page,
		search
	],
	queryFn: () => invoiceList({ data: {
		page,
		search
	} })
});
var invoiceDetailQuery = (id) => queryOptions({
	queryKey: [
		"invoices",
		"detail",
		id
	],
	queryFn: () => invoiceDetail({ data: { id } })
});
var publicInvoicePaymentQuery = (token) => queryOptions({
	queryKey: ["invoice-payment", token],
	queryFn: () => publicInvoicePayment({ data: { token } }),
	retry: false,
	staleTime: 0
});
//#endregion
export { publicInvoicePaymentQuery as i, invoiceListQuery as n, invoices_queries_B6s6BTqo_exports as r, invoiceDetailQuery as t };
