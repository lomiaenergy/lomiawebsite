import { t as MPESA } from "./site-ChaiOfH9.mjs";
import { a as numberType, c as stringType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoices-6yc8t63y.js
var pin = stringType().trim().toUpperCase().refine((v) => !v || /^[A-Z]\d{9}[A-Z]$/.test(v), "Use a valid KRA PIN, for example A123456789B");
var date = stringType().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date").refine((v) => {
	const d = new Date(v);
	return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}, "Choose a valid date");
var invoiceItemSchema = objectType({
	item_code: stringType().trim().max(100),
	description: stringType().trim().min(1, "Enter an item description").max(2e3),
	quantity: numberType().positive().max(1e6).refine((v) => Math.abs(v * 1e3 - Math.round(v * 1e3)) < 1e-5, "Use up to three decimal places"),
	unit_price_kes: numberType().min(0).max(1e8).refine((v) => Math.abs(v * 100 - Math.round(v * 100)) < 1e-5, "Use up to two decimal places"),
	tax_category: enumType([
		"standard",
		"zero_rated",
		"exempt"
	])
});
var sellerSchema = objectType({
	name: stringType().trim().min(1).max(200),
	pin: pin.refine((v) => !!v, "Supplier PIN is required"),
	address: stringType().trim().min(1).max(1e3),
	email: stringType().email(),
	phone: stringType().max(200)
});
var invoiceSchema = objectType({
	id: stringType().uuid().optional(),
	revision: numberType().int().positive().optional(),
	project_id: stringType().uuid().nullable(),
	customer_name: stringType().trim().min(1, "Enter the customer name").max(200),
	customer_pin: pin,
	customer_address: stringType().trim().max(1e3),
	invoice_date: date,
	due_date: date.nullable(),
	notes: stringType().trim().max(3e3),
	seller: sellerSchema,
	payment_details: stringType().trim().min(1).max(2e3),
	items: arrayType(invoiceItemSchema).min(1).max(100)
}).refine((v) => !v.due_date || v.due_date >= v.invoice_date, {
	message: "Due date cannot be before the invoice date",
	path: ["due_date"]
});
var invoiceSeller = {
	name: "LOMIA ENERGY LIMITED",
	pin: "P051392542Y",
	address: "P.O. Box 01472-00100, Nairobi, Kenya\nNairobi Office: Lenwood Building\nLodwar Office: Lomia Plaza Building, Lodwar Municipal Road, 68-30500 Lodwar",
	email: "info@lomiaenergy.com",
	phone: "+254 701 999 966 / +254 707 693 326 / +254 722 666 818"
};
var invoicePaymentDetails = `BANK NAME: EQUITY BANK KENYA\nBRANCH: LODWAR BRANCH\nACCOUNT NUMBER: 0990287125411\nSWIFT CODE: EQBLKENA\nM-PESA: KCB PAYBILL ${MPESA.paybill}, ACCOUNT ${MPESA.account}\nSubmit your M-Pesa confirmation code using the payment link. Subject to staff verification.`;
var emptyInvoiceItem = () => ({
	item_code: "",
	description: "",
	quantity: 1,
	unit_price_kes: 0,
	tax_category: "standard"
});
var round = (v) => Math.round((v + Number.EPSILON) * 100) / 100;
function invoiceTotals(items) {
	const lines = items.map((i) => {
		const gross = round(i.quantity * i.unit_price_kes);
		const net = round(gross / (i.tax_category === "standard" ? 1.16 : 1));
		return {
			net,
			vat: round(gross - net),
			gross
		};
	});
	return {
		lines,
		subtotal: round(lines.reduce((s, l) => s + l.net, 0)),
		vat: round(lines.reduce((s, l) => s + l.vat, 0)),
		total: round(lines.reduce((s, l) => s + l.gross, 0))
	};
}
//#endregion
export { invoiceTotals as a, invoiceSeller as i, invoicePaymentDetails as n, invoiceSchema as r, emptyInvoiceItem as t };
