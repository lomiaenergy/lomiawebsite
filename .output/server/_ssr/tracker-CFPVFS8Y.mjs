import { a as numberType, c as stringType, i as literalType, o as objectType, r as enumType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tracker-CFPVFS8Y.js
var PROJECT_STAGES = [
	"assessment",
	"payment_plan",
	"scheduled",
	"installing",
	"commissioned",
	"cancelled"
];
var STAGE_LABELS = {
	assessment: "Assessment",
	payment_plan: "Payment plan",
	scheduled: "Scheduled",
	installing: "Installing",
	commissioned: "Commissioned",
	cancelled: "Cancelled"
};
var short = stringType().trim().max(160);
var notes = stringType().trim().max(6e3);
var date = stringType().regex(/^\d{4}-\d{2}-\d{2}$/).refine((v) => !Number.isNaN(Date.parse(v)), "Enter a valid date").nullable();
var projectSchema = objectType({
	id: stringType().uuid().optional(),
	customer_name: short.min(2),
	phone: short.min(6),
	email: stringType().trim().email().max(160).or(literalType("")).nullable(),
	site_name: short.min(2),
	location: short.min(2),
	assessment: notes,
	system_summary: notes,
	status: enumType(PROJECT_STAGES),
	agreed_total_kes: numberType().int().min(0).max(1e9),
	payment_plan: notes,
	installation_date: date,
	technician: short,
	commissioning_date: date,
	commissioning_notes: notes
});
var equipmentSchema = objectType({
	project_id: stringType().uuid(),
	equipment_type: short.min(1),
	brand: short,
	model: short,
	serial_number: short,
	quantity: numberType().int().min(1).max(1e4),
	installed_on: date,
	warranty_until: date,
	warranty_notes: notes
});
var paymentSchema = objectType({
	project_id: stringType().uuid(),
	id: stringType().uuid().optional(),
	amount_kes: numberType().int().min(1).max(1e9),
	status: enumType(["planned", "received"]),
	due_on: date,
	received_on: date,
	reference: short,
	notes
}).refine((p) => p.status !== "received" || p.received_on !== null, {
	message: "Record the date payment was received",
	path: ["received_on"]
});
var serviceSchema = objectType({
	project_id: stringType().uuid(),
	id: stringType().uuid().optional(),
	equipment_id: stringType().uuid().nullable(),
	kind: enumType([
		"service",
		"breakdown",
		"follow_up"
	]),
	description: notes.min(2),
	status: enumType([
		"open",
		"scheduled",
		"resolved"
	]),
	scheduled_on: date,
	technician: short,
	resolution: notes,
	resolved_on: date
});
function paymentSummary(total, payments) {
	const received = payments.filter((p) => p.status === "received").reduce((sum, p) => sum + p.amount_kes, 0);
	return {
		received,
		balance: total - received,
		planned: payments.filter((p) => p.status === "planned").reduce((sum, p) => sum + p.amount_kes, 0)
	};
}
function hasTrackerAccess(roles) {
	return roles.includes("admin") || roles.includes("moderator");
}
function displayDate(value) {
	return value ? new Intl.DateTimeFormat("en-KE", {
		dateStyle: "medium",
		timeZone: "UTC"
	}).format(new Date(value)) : "—";
}
//#endregion
export { hasTrackerAccess as a, projectSchema as c, equipmentSchema as i, serviceSchema as l, STAGE_LABELS as n, paymentSchema as o, displayDate as r, paymentSummary as s, PROJECT_STAGES as t };
