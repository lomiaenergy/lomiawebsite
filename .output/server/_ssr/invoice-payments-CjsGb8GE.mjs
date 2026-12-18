import { a as numberType, c as stringType, n as booleanType, o as objectType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoice-payments-CjsGb8GE.js
var paymentTokenSchema = objectType({ token: stringType().uuid() });
var invoiceMpesaSchema = paymentTokenSchema.extend({
	amount_kes: numberType().int("Use whole KES").min(1).max(1e9),
	mpesa_code: stringType().trim().toUpperCase().regex(/^[A-Z0-9]{10}$/, "Enter the 10-character M-Pesa confirmation code"),
	phone: stringType().trim().transform((v) => v.replace(/\s/g, "")).refine((v) => /^(\+?254|0)(7|1)\d{8}$/.test(v), "Enter a valid Kenyan phone number")
});
var invoiceReviewSchema = objectType({
	id: stringType().uuid(),
	confirm: booleanType(),
	verified: booleanType(),
	received_on: stringType().regex(/^\d{4}-\d{2}-\d{2}$/).nullable()
}).refine((v) => !v.confirm || v.verified && v.received_on !== null, "Check the actual payment before confirming");
function invoicePaymentSummary(total, submissions) {
	const received = submissions.filter((s) => s.status === "confirmed").reduce((sum, s) => sum + s.amount_kes, 0);
	return {
		received,
		pending: submissions.filter((s) => s.status === "pending").reduce((sum, s) => sum + s.amount_kes, 0),
		balance: Math.round((total - received) * 100) / 100
	};
}
var invoiceMoney = (amount) => new Intl.NumberFormat("en-KE", {
	style: "currency",
	currency: "KES",
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}).format(amount);
//#endregion
export { paymentTokenSchema as a, invoiceReviewSchema as i, invoiceMpesaSchema as n, invoicePaymentSummary as r, invoiceMoney as t };
