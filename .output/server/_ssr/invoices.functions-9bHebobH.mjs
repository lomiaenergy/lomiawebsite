import { a as numberType, c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createMiddleware } from "./createMiddleware-B_4t7rW1.mjs";
import { i as setResponseHeader } from "./request-response-CTjQf9X-.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DwqC0mpS.mjs";
import { a as hasTrackerAccess } from "./tracker-CFPVFS8Y.mjs";
import { r as invoiceSchema } from "./invoices-6yc8t63y.mjs";
import { a as paymentTokenSchema, i as invoiceReviewSchema, n as invoiceMpesaSchema, r as invoicePaymentSummary } from "./invoice-payments-CjsGb8GE.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices.functions-9bHebobH.js
var requireInvoiceStaff = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	if (error || !hasTrackerAccess((data ?? []).map((r) => r.role))) throw new Error("Staff access required.");
	return next();
});
var invoiceList_createServerFn_handler = createServerRpc({
	id: "6df9def6747482c74c65a38fb2d72c3bb2b2b5934f85852be1633b4cec627aa1",
	name: "invoiceList",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => invoiceList.__executeServer(opts));
var invoiceList = createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => objectType({
	page: numberType().int().min(0).max(1e5),
	search: stringType().trim().max(100)
}).parse(v)).handler(invoiceList_createServerFn_handler, async ({ data, context }) => {
	let q = context.supabase.from("invoice_drafts").select("id,draft_number,customer_name,invoice_date,total_kes,status,project_id", { count: "exact" }).order("created_at", { ascending: false });
	const term = data.search.replace(/[%,()]/g, "");
	if (term) q = q.or(`customer_name.ilike.%${term}%,draft_number.ilike.%${term}%`);
	const { data: rows, error, count } = await q.range(data.page * 20, data.page * 20 + 19);
	if (error) throw new Error("Could not load invoices.");
	return {
		rows: rows ?? [],
		count: count ?? 0
	};
});
var invoiceDetail_createServerFn_handler = createServerRpc({
	id: "e5726774b044d66819e33613dbdf225cb9bf1a634cf8ddf225811912a0b8a962",
	name: "invoiceDetail",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => invoiceDetail.__executeServer(opts));
var invoiceDetail = createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(invoiceDetail_createServerFn_handler, async ({ data, context }) => {
	const { data: row, error } = await context.supabase.from("invoice_drafts").select("*,invoice_draft_items(*)").eq("id", data.id).single();
	if (error || !row) throw new Error("Invoice not found.");
	return {
		draft: invoiceSchema.parse({
			...row,
			items: row.invoice_draft_items.sort((a, b) => a.position - b.position)
		}),
		number: row.draft_number,
		updatedAt: row.updated_at,
		total: row.total_kes
	};
});
var saveInvoice_createServerFn_handler = createServerRpc({
	id: "e28625b650428cfbcc1a9bd19baf523ab5b4e2c9545747d8721cd606982bec40",
	name: "saveInvoice",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => saveInvoice.__executeServer(opts));
var saveInvoice = createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceSchema.parse(v)).handler(saveInvoice_createServerFn_handler, async ({ data, context }) => {
	const { data: id, error } = await context.supabase.rpc("save_invoice_draft", { _draft: JSON.parse(JSON.stringify(data)) });
	if (error || !id) throw new Error(error?.message.includes("Draft changed") ? "Another staff member changed this draft. Reload before saving." : error?.message.includes("Payment request active") ? "This invoice has a payment request. Its total and linked project cannot change. Revoke an unused link first, or create a new draft." : "Could not save the invoice. Check the details and try again.");
	return { id };
});
var invoiceId = objectType({ id: stringType().uuid() });
var invoicePayments_createServerFn_handler = createServerRpc({
	id: "a963220afedd79265d6d48b627f9b1a7acefa242a5dc59aeee5e2f799fd17922",
	name: "invoicePayments",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => invoicePayments.__executeServer(opts));
var invoicePayments = createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(invoicePayments_createServerFn_handler, async ({ data, context }) => {
	setResponseHeader("Cache-Control", "private, no-store");
	const { data: invoice, error } = await context.supabase.from("invoice_drafts").select("payment_token,payment_link_expires_at,total_kes,project_id").eq("id", data.id).single();
	const { data: submissions, error: submissionError } = await context.supabase.from("invoice_mpesa_submissions").select("*").eq("invoice_id", data.id).order("created_at", { ascending: false });
	if (error || submissionError || !invoice) throw new Error("Could not load invoice payments.");
	return {
		invoice,
		submissions: submissions ?? [],
		summary: invoicePaymentSummary(invoice.total_kes, submissions ?? [])
	};
});
var createInvoicePaymentLink_createServerFn_handler = createServerRpc({
	id: "3b0585e1234b93803abe8f2756d1990161c5d9704b02503f7676ef75216f536b",
	name: "createInvoicePaymentLink",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => createInvoicePaymentLink.__executeServer(opts));
var createInvoicePaymentLink = createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(createInvoicePaymentLink_createServerFn_handler, async ({ data, context }) => {
	const { data: token, error } = await context.supabase.rpc("create_invoice_payment_link", { _invoice_id: data.id });
	if (error || !token) throw new Error("Save a positive invoice linked to a project first.");
	return { token };
});
var revokeInvoicePaymentLink_createServerFn_handler = createServerRpc({
	id: "4759880b483800dad9eb6fca3e4933f880ef4bd9255c5696f359804c454193ef",
	name: "revokeInvoicePaymentLink",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => revokeInvoicePaymentLink.__executeServer(opts));
var revokeInvoicePaymentLink = createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(revokeInvoicePaymentLink_createServerFn_handler, async ({ data, context }) => {
	const { error } = await context.supabase.rpc("revoke_invoice_payment_link", { _invoice_id: data.id });
	if (error) throw new Error("Could not revoke payment link.");
	return { ok: true };
});
var reviewInvoiceMpesa_createServerFn_handler = createServerRpc({
	id: "086a2259bec2b5300504533883e9501bdeb09eafa1bd84712c85b69ba5c1e524",
	name: "reviewInvoiceMpesa",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => reviewInvoiceMpesa.__executeServer(opts));
var reviewInvoiceMpesa = createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceReviewSchema.parse(v)).handler(reviewInvoiceMpesa_createServerFn_handler, async ({ data, context }) => {
	const { data: paymentId, error } = await context.supabase.rpc("review_invoice_mpesa", {
		_id: data.id,
		_confirm: data.confirm,
		_received_on: data.received_on ?? ""
	});
	if (error) throw new Error(error.message.includes("already recorded") ? "This M-Pesa code is already recorded. Do not count it twice." : "Could not review payment. Check the receipt date and refresh.");
	return { paymentId };
});
var publicInvoicePayment_createServerFn_handler = createServerRpc({
	id: "4e96b82df887ab12e046b2a6f77cf06f5253b2214d961a37d8d3b1c96bd3f393",
	name: "publicInvoicePayment",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => publicInvoicePayment.__executeServer(opts));
var publicInvoicePayment = createServerFn({ method: "GET" }).inputValidator((v) => paymentTokenSchema.parse(v)).handler(publicInvoicePayment_createServerFn_handler, async ({ data }) => {
	setResponseHeader("Cache-Control", "no-store");
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: invoice, error } = await supabaseAdmin.from("invoice_drafts").select("id,draft_number,total_kes").eq("payment_token", data.token).gt("payment_link_expires_at", (/* @__PURE__ */ new Date()).toISOString()).not("project_id", "is", null).maybeSingle();
	if (error) throw new Error("Payment service unavailable.");
	if (!invoice) return null;
	const { data: submissions, error: submissionError } = await supabaseAdmin.from("invoice_mpesa_submissions").select("status,amount_kes").eq("invoice_id", invoice.id);
	if (submissionError) throw new Error("Payment service unavailable.");
	return {
		number: invoice.draft_number,
		total: invoice.total_kes,
		...invoicePaymentSummary(invoice.total_kes, submissions ?? [])
	};
});
var submitInvoiceMpesa_createServerFn_handler = createServerRpc({
	id: "2770ae4128e41b1877ffc84d384280cf5e832866c0eba3cc513816fb17d3113d",
	name: "submitInvoiceMpesa",
	filename: "src/lib/invoices.functions.ts"
}, (opts) => submitInvoiceMpesa.__executeServer(opts));
var submitInvoiceMpesa = createServerFn({ method: "POST" }).inputValidator((v) => invoiceMpesaSchema.parse(v)).handler(submitInvoiceMpesa_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { error } = await supabaseAdmin.rpc("submit_invoice_mpesa", {
		_token: data.token,
		_amount: data.amount_kes,
		_code: data.mpesa_code,
		_phone: data.phone
	});
	if (error) throw new Error(error.code === "23505" || error.message.includes("already recorded") ? "This M-Pesa code has already been submitted. Contact Lomia if it needs correction." : error.message.includes("Too many") ? "Too many submissions. Contact Lomia for assistance." : "Could not submit payment. Check the link and try again.");
	return { ok: true };
});
//#endregion
export { createInvoicePaymentLink_createServerFn_handler, invoiceDetail_createServerFn_handler, invoiceList_createServerFn_handler, invoicePayments_createServerFn_handler, publicInvoicePayment_createServerFn_handler, reviewInvoiceMpesa_createServerFn_handler, revokeInvoicePaymentLink_createServerFn_handler, saveInvoice_createServerFn_handler, submitInvoiceMpesa_createServerFn_handler };
