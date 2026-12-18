import { o as __toESM } from "../_runtime.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { c as stringType, l as unknownType, o as objectType, s as recordType } from "../_libs/zod.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DIUea5si.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { t as Input } from "./input-Er213UM9.mjs";
import { m as Send } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-BcfbTSLq.mjs";
import { t as Textarea } from "./textarea-BPF44zQ1.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quote-form-iEp6kssS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var quoteInput = objectType({
	name: stringType().trim().min(2).max(120),
	contact: stringType().trim().min(6).max(160),
	location: stringType().trim().max(160).nullable(),
	project_type: stringType().trim().max(80),
	details: stringType().trim().max(4e3).nullable(),
	sizing: recordType(stringType(), unknownType()).nullable()
});
var submitQuote = createServerFn({ method: "POST" }).inputValidator((input) => quoteInput.parse(input)).handler(createSsrRpc("60062e2e1da715b287ee3b85d90a0b818fbcaf203e1407fd214837f62a1e842b"));
var PROJECT_TYPES = [
	"Product or equipment quote",
	"Home solar system",
	"Commercial or industrial solar",
	"Solar and battery storage",
	"School or institution",
	"Solar water pumping",
	"Solar water heating",
	"Street lighting",
	"Financing enquiry"
];
function QuoteForm({ defaultType = PROJECT_TYPES[0], defaultDetails = "", sizing, compact = false }) {
	const [sending, setSending] = (0, import_react.useState)(false);
	const [sent, setSent] = (0, import_react.useState)(false);
	async function onSubmit(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		const name = String(f.get("name") ?? "").trim();
		const contact = String(f.get("contact") ?? "").trim();
		if (name.length < 2 || contact.length < 6) {
			toast.error("Please add your name and a phone number or email.");
			return;
		}
		setSending(true);
		let error = false;
		try {
			await submitQuote({ data: {
				name: name.slice(0, 120),
				contact: contact.slice(0, 160),
				location: String(f.get("location") ?? "").trim().slice(0, 160) || null,
				project_type: String(f.get("project_type") ?? "").slice(0, 80),
				details: String(f.get("details") ?? "").trim().slice(0, 4e3) || null,
				sizing: sizing ?? null
			} });
		} catch {
			error = true;
		}
		setSending(false);
		if (error) {
			toast.error("We couldn't send your request. Please try WhatsApp or call us.");
			return;
		}
		setSent(true);
		toast.success("Request received — we'll get back to you shortly.");
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-success/30 bg-success-soft p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
			className: "text-lg font-bold text-success",
			children: "Thank you — your request is in."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-sm text-foreground/80",
			children: "A Lomia engineer will contact you within one working day with next steps."
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: compact ? "grid gap-4" : "grid gap-4 sm:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "q-name",
							children: "Your name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "q-name",
							name: "name",
							required: true,
							maxLength: 120,
							autoComplete: "name"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "q-contact",
							children: "Phone or email"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "q-contact",
							name: "contact",
							required: true,
							maxLength: 160,
							autoComplete: "tel"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "q-location",
							children: "Town / county"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "q-location",
							name: "location",
							maxLength: 160,
							placeholder: "e.g. Lodwar, Turkana"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "q-type",
							children: "Project type"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
							id: "q-type",
							name: "project_type",
							defaultValue: defaultType,
							className: "h-9 rounded-md border border-input bg-card px-3 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
							children: PROJECT_TYPES.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: t }, t))
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-1.5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
					htmlFor: "q-details",
					children: "Project details"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					id: "q-details",
					name: "details",
					rows: 4,
					maxLength: 4e3,
					defaultValue: defaultDetails,
					placeholder: "What do you want to power? Attach your recent KPLC bill amount if you have it."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "submit",
				variant: "sun",
				size: "lg",
				disabled: sending,
				className: "justify-self-start",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {}),
					" ",
					sending ? "Sending…" : "Send request"
				]
			})
		]
	});
}
//#endregion
export { QuoteForm as t };
