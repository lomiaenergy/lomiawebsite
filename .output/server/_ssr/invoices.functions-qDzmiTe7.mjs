import { a as numberType, c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createMiddleware } from "./createMiddleware-B_4t7rW1.mjs";
import { t as requireSupabaseAuth } from "./auth-middleware-DwqC0mpS.mjs";
import { a as hasTrackerAccess } from "./tracker-CFPVFS8Y.mjs";
import { t as createSsrRpc } from "./createSsrRpc-BWXaMvxS.mjs";
import { r as invoiceSchema } from "./invoices-6yc8t63y.mjs";
import { a as paymentTokenSchema, i as invoiceReviewSchema, n as invoiceMpesaSchema } from "./invoice-payments-CjsGb8GE.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices.functions-qDzmiTe7.js
var requireInvoiceStaff = createMiddleware({ type: "function" }).middleware([requireSupabaseAuth]).server(async ({ context, next }) => {
	const { data, error } = await context.supabase.from("user_roles").select("role").eq("user_id", context.userId);
	if (error || !hasTrackerAccess((data ?? []).map((r) => r.role))) throw new Error("Staff access required.");
	return next();
});
var invoiceList = createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => objectType({
	page: numberType().int().min(0).max(1e5),
	search: stringType().trim().max(100)
}).parse(v)).handler(createSsrRpc("6df9def6747482c74c65a38fb2d72c3bb2b2b5934f85852be1633b4cec627aa1"));
var invoiceDetail = createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("e5726774b044d66819e33613dbdf225cb9bf1a634cf8ddf225811912a0b8a962"));
var saveInvoice = createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceSchema.parse(v)).handler(createSsrRpc("e28625b650428cfbcc1a9bd19baf523ab5b4e2c9545747d8721cd606982bec40"));
var invoiceId = objectType({ id: stringType().uuid() });
createServerFn({ method: "GET" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(createSsrRpc("a963220afedd79265d6d48b627f9b1a7acefa242a5dc59aeee5e2f799fd17922"));
createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(createSsrRpc("3b0585e1234b93803abe8f2756d1990161c5d9704b02503f7676ef75216f536b"));
createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceId.parse(v)).handler(createSsrRpc("4759880b483800dad9eb6fca3e4933f880ef4bd9255c5696f359804c454193ef"));
createServerFn({ method: "POST" }).middleware([requireInvoiceStaff]).inputValidator((v) => invoiceReviewSchema.parse(v)).handler(createSsrRpc("086a2259bec2b5300504533883e9501bdeb09eafa1bd84712c85b69ba5c1e524"));
var publicInvoicePayment = createServerFn({ method: "GET" }).inputValidator((v) => paymentTokenSchema.parse(v)).handler(createSsrRpc("4e96b82df887ab12e046b2a6f77cf06f5253b2214d961a37d8d3b1c96bd3f393"));
var submitInvoiceMpesa = createServerFn({ method: "POST" }).inputValidator((v) => invoiceMpesaSchema.parse(v)).handler(createSsrRpc("2770ae4128e41b1877ffc84d384280cf5e832866c0eba3cc513816fb17d3113d"));
//#endregion
export { submitInvoiceMpesa as a, saveInvoice as i, invoiceList as n, publicInvoicePayment as r, invoiceDetail as t };
