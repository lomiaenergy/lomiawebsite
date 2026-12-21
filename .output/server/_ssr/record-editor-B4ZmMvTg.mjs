import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as cn, t as Button } from "./button-DmaGYBg4.mjs";
import { c as projectSchema, i as equipmentSchema, l as serviceSchema, n as STAGE_LABELS, o as paymentSchema, t as PROJECT_STAGES } from "./tracker-CFPVFS8Y.mjs";
import { a as saveTrackerPayment, o as saveTrackerProject, s as saveTrackerService, t as addTrackerEquipment } from "./tracker.queries-ByGWb5hv.mjs";
import { d as DialogClose, f as DialogContent$1, g as DialogTitle$1, h as DialogPortal$1, m as DialogOverlay$1, p as DialogDescription$1, u as Dialog$1 } from "../_libs/@radix-ui/react-alert-dialog+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { g as Save, n as X } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C47pSKHu.mjs";
import { t as Label } from "./label-DvhvDJn6.mjs";
import { t as Textarea } from "./textarea-Daf0moRg.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/record-editor-B4ZmMvTg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
function RecordEditor({ fields, initial, onSave }) {
	const [saving, setSaving] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	async function submit(e) {
		e.preventDefault();
		setSaving(true);
		setError("");
		try {
			await onSave(Object.fromEntries([...new FormData(e.currentTarget)].map(([k, v]) => [k, String(v)])));
			toast.success("Record saved");
		} catch (err) {
			const message = err instanceof Error ? err.message : "Could not save the record";
			setError(message.startsWith("[") ? "Check the required fields, dates and amounts." : message);
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: f.type === "area" ? "sm:col-span-2" : "",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: `field-${f.key}`,
						children: f.label
					}), f.options ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
						name: f.key,
						defaultValue: String(initial[f.key] ?? f.options[0]?.value ?? ""),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
							id: `field-${f.key}`,
							className: "mt-1.5 w-full",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectContent, { children: f.options.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
							value: o.value,
							children: o.label
						}, o.value)) })]
					}) : f.type === "area" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						id: `field-${f.key}`,
						name: f.key,
						defaultValue: String(initial[f.key] ?? ""),
						required: f.required,
						rows: 3,
						className: "mt-1.5",
						maxLength: 6e3
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: `field-${f.key}`,
						name: f.key,
						defaultValue: String(initial[f.key] ?? ""),
						type: f.type ?? "text",
						required: f.required,
						min: f.type === "number" ? 0 : void 0,
						step: f.type === "number" ? 1 : void 0,
						className: "mt-1.5"
					})]
				}, f.key))
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex justify-end border-t pt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "submit",
					disabled: saving,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), saving ? "Saving…" : "Save record"]
				})
			})
		]
	});
}
var projectFields = [
	{
		key: "customer_name",
		label: "Customer name",
		required: true
	},
	{
		key: "phone",
		label: "Phone / contact",
		type: "tel",
		required: true
	},
	{
		key: "email",
		label: "Email",
		type: "email"
	},
	{
		key: "site_name",
		label: "Site name",
		required: true
	},
	{
		key: "location",
		label: "Site location",
		required: true
	},
	{
		key: "status",
		label: "Project stage",
		options: PROJECT_STAGES.map((value) => ({
			value,
			label: STAGE_LABELS[value] ?? value
		}))
	},
	{
		key: "assessment",
		label: "Assessment & energy needs",
		type: "area"
	},
	{
		key: "system_summary",
		label: "Proposed / installed system",
		type: "area"
	},
	{
		key: "agreed_total_kes",
		label: "Agreed project total (KES)",
		type: "number",
		required: true
	},
	{
		key: "technician",
		label: "Assigned technician / team"
	},
	{
		key: "payment_plan",
		label: "Payment plan & financing",
		type: "area"
	},
	{
		key: "installation_date",
		label: "Installation date",
		type: "date"
	},
	{
		key: "commissioning_date",
		label: "Commissioning date",
		type: "date"
	},
	{
		key: "commissioning_notes",
		label: "Commissioning results & handover",
		type: "area"
	}
];
var nullable = (v) => v || null;
function ProjectEditor({ project, onSaved }) {
	const save = useServerFn(saveTrackerProject);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordEditor, {
		fields: projectFields,
		initial: project ?? {
			status: "assessment",
			agreed_total_kes: 0
		},
		onSave: async (v) => {
			const data = projectSchema.parse({
				...v,
				...project ? { id: project.id } : {},
				agreed_total_kes: Number(v["agreed_total_kes"]),
				installation_date: nullable(v["installation_date"]),
				commissioning_date: nullable(v["commissioning_date"]),
				email: nullable(v["email"])
			});
			await onSaved((await save({ data })).id);
		}
	});
}
function EquipmentEditor({ projectId, onSaved }) {
	const save = useServerFn(addTrackerEquipment);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordEditor, {
		fields: [
			{
				key: "equipment_type",
				label: "Equipment type",
				required: true
			},
			{
				key: "brand",
				label: "Brand"
			},
			{
				key: "model",
				label: "Model"
			},
			{
				key: "serial_number",
				label: "Serial number"
			},
			{
				key: "quantity",
				label: "Quantity",
				type: "number",
				required: true
			},
			{
				key: "installed_on",
				label: "Installed on",
				type: "date"
			},
			{
				key: "warranty_until",
				label: "Warranty expiry",
				type: "date"
			},
			{
				key: "warranty_notes",
				label: "Warranty terms / supplier contact",
				type: "area"
			}
		],
		initial: { quantity: 1 },
		onSave: async (v) => {
			await save({ data: equipmentSchema.parse({
				...v,
				project_id: projectId,
				quantity: Number(v["quantity"]),
				installed_on: nullable(v["installed_on"]),
				warranty_until: nullable(v["warranty_until"])
			}) });
			await onSaved();
		}
	});
}
function PaymentEditor({ projectId, payment, onSaved }) {
	const save = useServerFn(saveTrackerPayment);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordEditor, {
		fields: [
			{
				key: "amount_kes",
				label: "Amount (KES)",
				type: "number",
				required: true
			},
			{
				key: "status",
				label: "Payment status",
				options: [{
					value: "planned",
					label: "Planned instalment"
				}, {
					value: "received",
					label: "Received & verified"
				}]
			},
			{
				key: "due_on",
				label: "Due date",
				type: "date"
			},
			{
				key: "received_on",
				label: "Date received",
				type: "date"
			},
			{
				key: "reference",
				label: "M-Pesa / bank reference"
			},
			{
				key: "notes",
				label: "Payment notes",
				type: "area"
			}
		],
		initial: payment ?? { status: "planned" },
		onSave: async (v) => {
			await save({ data: paymentSchema.parse({
				...v,
				...payment ? { id: payment.id } : {},
				project_id: projectId,
				amount_kes: Number(v["amount_kes"]),
				due_on: nullable(v["due_on"]),
				received_on: nullable(v["received_on"])
			}) });
			await onSaved();
		}
	});
}
function ServiceEditor({ projectId, equipment, service, onSaved }) {
	const save = useServerFn(saveTrackerService);
	const fields = [
		{
			key: "kind",
			label: "Record type",
			options: [
				{
					value: "service",
					label: "Service"
				},
				{
					value: "breakdown",
					label: "Breakdown"
				},
				{
					value: "follow_up",
					label: "Follow-up"
				}
			]
		},
		{
			key: "status",
			label: "Status",
			options: [
				{
					value: "open",
					label: "Open"
				},
				{
					value: "scheduled",
					label: "Scheduled"
				},
				{
					value: "resolved",
					label: "Resolved"
				}
			]
		},
		{
			key: "equipment_id",
			label: "Affected equipment",
			options: [{
				value: "site",
				label: "Whole site / not specified"
			}, ...equipment.map((e) => ({
				value: e.id,
				label: [
					e.brand,
					e.model,
					e.serial_number
				].filter(Boolean).join(" · ") || e.equipment_type
			}))]
		},
		{
			key: "technician",
			label: "Assigned technician"
		},
		{
			key: "description",
			label: "Issue / service details",
			type: "area",
			required: true
		},
		{
			key: "scheduled_on",
			label: "Visit / follow-up date",
			type: "date"
		},
		{
			key: "resolved_on",
			label: "Resolved on",
			type: "date"
		},
		{
			key: "resolution",
			label: "Work completed / resolution",
			type: "area"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecordEditor, {
		fields,
		initial: service ? {
			...service,
			equipment_id: service.equipment_id ?? "site"
		} : {
			kind: "service",
			status: "open",
			equipment_id: "site"
		},
		onSave: async (v) => {
			await save({ data: serviceSchema.parse({
				...v,
				...service ? { id: service.id } : {},
				project_id: projectId,
				equipment_id: v["equipment_id"] === "site" ? null : v["equipment_id"],
				scheduled_on: nullable(v["scheduled_on"]),
				resolved_on: nullable(v["resolved_on"])
			}) });
			await onSaved();
		}
	});
}
//#endregion
export { EquipmentEditor as a, ServiceEditor as c, DialogTitle as i, DialogContent as n, PaymentEditor as o, DialogDescription as r, ProjectEditor as s, Dialog as t };
