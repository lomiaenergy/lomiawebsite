import { o as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { t as Input } from "./_ssr/input-CBxsIe_r.mjs";
import { A as MessageCircle, f as Smartphone, ot as CircleCheck, x as RefreshCw } from "./_libs/lucide-react.mjs";
import { t as Label } from "./_ssr/label-DvhvDJn6.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { i as whatsappLink, t as MPESA } from "./_ssr/site-ChaiOfH9.mjs";
import { n as invoiceMpesaSchema, t as invoiceMoney } from "./_ssr/invoice-payments-CjsGb8GE.mjs";
import { a as submitInvoiceMpesa } from "./_ssr/invoices.functions-qDzmiTe7.mjs";
import { i as publicInvoicePaymentQuery } from "./_ssr/invoices.queries-jYleTp36.mjs";
import { t as Route } from "./_token-BM_mSuMi.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_token-Dtk4_VZY.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function PaymentPage() {
	const { token } = Route.useParams();
	const { data } = useSuspenseQuery(publicInvoicePaymentQuery(token));
	const qc = useQueryClient();
	const send = useServerFn(submitInvoiceMpesa);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [success, setSuccess] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	if (!data) return null;
	async function submit(e) {
		e.preventDefault();
		const form = e.currentTarget;
		const f = new FormData(form);
		const parsed = invoiceMpesaSchema.safeParse({
			token,
			amount_kes: Number(f.get("amount")),
			mpesa_code: String(f.get("code")),
			phone: String(f.get("phone"))
		});
		if (!parsed.success) {
			setError(parsed.error.issues[0]?.message ?? "Check your payment details");
			return;
		}
		setBusy(true);
		setError("");
		try {
			await send({ data: parsed.data });
			setSuccess(true);
			form.reset();
			await qc.invalidateQueries({ queryKey: ["invoice-payment", token] });
		} catch (e) {
			setError(e instanceof Error ? e.message : "Could not submit payment");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "container-site py-12",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-3xl",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "font-semibold text-sun",
					children: ["Lomia Energy · ", data.number]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-3xl font-bold text-navy",
					children: "M-Pesa payment request"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: "Payment request only — not a KRA-validated tax invoice."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
					className: "mt-8 grid gap-5 border-y py-5 sm:grid-cols-3",
					children: [
						{
							label: "Request total",
							value: data.total
						},
						{
							label: "Confirmed receipts",
							value: data.received
						},
						{
							label: data.balance < 0 ? "Customer credit" : "Balance",
							value: Math.abs(data.balance)
						}
					].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-sm text-muted-foreground",
						children: s.label
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
						className: "mt-1 text-xl font-bold text-navy",
						children: invoiceMoney(s.value)
					})] }, s.label))
				}),
				data.pending > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-4 text-sm font-semibold text-sun",
					children: [invoiceMoney(data.pending), " awaiting staff verification."]
				}),
				data.balance <= 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex items-center gap-3 text-success",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: "Payment complete"
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "flex items-center gap-2 text-xl font-bold text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "text-mpesa" }), "Pay with M-Pesa"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "list-decimal space-y-3 pl-5 text-sm",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open M-Pesa → Lipa na M-Pesa → Pay Bill." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Business number: ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
										className: "text-lg text-navy",
										children: MPESA.paybillDisplay
									}),
									" (KCB)"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: ["Account number: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
									className: "text-lg text-navy",
									children: MPESA.accountDisplay
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Pay your agreed amount. Partial instalments are accepted." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Submit the SMS confirmation code and amount paid below. Never share your M-Pesa PIN." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							onSubmit: submit,
							className: "space-y-4 border-y py-6",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid gap-4 sm:grid-cols-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "amount",
												children: "Amount paid (whole KES)"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "amount",
												name: "amount",
												type: "number",
												min: "1",
												max: "1000000000",
												step: "1",
												required: true
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "code",
												children: "M-Pesa confirmation code"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "code",
												name: "code",
												maxLength: 10,
												required: true,
												className: "font-mono uppercase"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "grid gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
												htmlFor: "phone",
												children: "Phone that paid"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
												id: "phone",
												name: "phone",
												type: "tel",
												required: true
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									variant: "mpesa",
									disabled: busy,
									children: busy ? "Submitting…" : "Submit confirmation"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "The balance changes only after our team checks the payment."
								}),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "alert",
									className: "text-sm text-destructive",
									children: error
								}),
								success && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									role: "status",
									className: "text-sm font-semibold text-success",
									children: "Confirmation submitted. Lomia will verify your payment."
								})
							]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						onClick: () => {
							qc.invalidateQueries({ queryKey: ["invoice-payment", token] });
							toast.success("Payment status refreshed");
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {}), "Refresh status"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsappLink(`Hello Lomia, about payment request ${data.number}.`),
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), "Contact Lomia"]
						})
					})]
				})
			]
		})
	});
}
//#endregion
export { PaymentPage as component };
