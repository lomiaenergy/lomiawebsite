import { o as __toESM } from "./_runtime.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./_ssr/useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./_ssr/button-DmaGYBg4.mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { t as Input } from "./_ssr/input-CBxsIe_r.mjs";
import { A as MessageCircle, f as Smartphone, nt as Copy, ot as CircleCheck, rt as Clock } from "./_libs/lucide-react.mjs";
import { t as Label } from "./_ssr/label-DvhvDJn6.mjs";
import { n as toast } from "./_libs/sonner.mjs";
import { i as whatsappLink, t as MPESA } from "./_ssr/site-ChaiOfH9.mjs";
import { a as submitPayment } from "./_ssr/shop.functions-DOQ8I2UC.mjs";
import { t as orderQuery } from "./_ssr/shop.queries-CeK7mjos.mjs";
import { t as Route } from "./_id-DeTtOZUB.mjs";
import { t as formatKES } from "./_ssr/format-BnVjmC44.mjs";
import { t as Badge } from "./_ssr/badge-BsEIUqat.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-CElGByEZ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STATUS = {
	awaiting_payment: {
		label: "Awaiting payment",
		variant: "sun"
	},
	payment_submitted: {
		label: "Payment being confirmed",
		variant: "navy"
	},
	paid: {
		label: "Paid",
		variant: "success"
	},
	processing: {
		label: "Being prepared",
		variant: "navy"
	},
	completed: {
		label: "Completed",
		variant: "success"
	},
	cancelled: {
		label: "Cancelled",
		variant: "destructive"
	}
};
function copy(text) {
	navigator.clipboard?.writeText(text);
	toast.success("Copied", { description: text });
}
function OrderPage() {
	const { id } = Route.useParams();
	const { data: order } = useSuspenseQuery(orderQuery(id));
	const qc = useQueryClient();
	const pay = useServerFn(submitPayment);
	const [saving, setSaving] = (0, import_react.useState)(false);
	if (!order) return null;
	const status = STATUS[order.status] ?? {
		label: order.status,
		variant: "navy"
	};
	const awaiting = order.status === "awaiting_payment";
	async function onPay(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		setSaving(true);
		try {
			await pay({ data: {
				orderId: id,
				mpesaCode: String(f.get("code") ?? ""),
				mpesaPhone: String(f.get("phone") ?? "")
			} });
			await qc.invalidateQueries({ queryKey: ["order", id] });
			toast.success("Thank you! We're confirming your payment.");
		} catch (err) {
			const msg = err instanceof Error ? err.message : "";
			toast.error("Couldn't save your payment", { description: msg.startsWith("[") ? "Check the M-Pesa code (10 characters) and your phone number." : msg });
		} finally {
			setSaving(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-12",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-3xl font-extrabold text-navy md:text-4xl",
					children: ["Order ", order.orderNumber]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					variant: status.variant,
					children: status.label
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-2 text-muted-foreground",
				children: [
					"Thanks ",
					order.customerName,
					"! We've saved your order and will call ",
					order.phoneMasked,
					" to confirm delivery",
					order.wantsInstallation ? " and installation" : "",
					"."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-6",
					children: [awaiting ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-2xl border-2 border-mpesa/40 bg-card shadow-soft",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 bg-mpesa px-6 py-3 text-mpesa-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "font-display font-bold",
								children: [
									"Pay ",
									formatKES(order.totalKes),
									" with M-Pesa"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "p-6",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
								className: "space-y-3 text-sm",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
										"1. Open ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "M-Pesa" }),
										" → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Lipa na M-Pesa" }),
										" → ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Pay Bill" })
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex flex-wrap items-center gap-2",
										children: [
											"2. Business number:",
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
												type: "button",
												onClick: () => copy(MPESA.paybill),
												className: "inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft",
												children: [
													MPESA.paybillDisplay,
													" ",
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-muted-foreground",
												children: "(KCB)"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex flex-wrap items-center gap-2",
										children: ["3. Account number:", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => copy(MPESA.account),
											className: "inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft",
											children: [
												MPESA.accountDisplay,
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
										className: "flex flex-wrap items-center gap-2",
										children: ["4. Amount:", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => copy(String(order.totalKes)),
											className: "inline-flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1 font-display text-lg font-bold text-navy hover:bg-sun-soft",
											children: [
												formatKES(order.totalKes),
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "size-3.5" })
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "5. Enter your PIN, then type the confirmation code from your SMS below." })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								onSubmit: onPay,
								className: "mt-6 grid gap-4 rounded-xl bg-muted p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "code",
											children: "M-Pesa code"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "code",
											name: "code",
											required: true,
											maxLength: 10,
											placeholder: "e.g. TKL4ABC123",
											className: "bg-card font-mono uppercase"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "grid gap-1.5",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
											htmlFor: "pphone",
											children: "Phone that paid"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											id: "pphone",
											name: "phone",
											required: true,
											type: "tel",
											placeholder: "07XX XXX XXX",
											className: "bg-card"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "submit",
										variant: "mpesa",
										disabled: saving,
										children: saving ? "Saving…" : "I've paid"
									})
								]
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "rounded-2xl border bg-card p-6 shadow-soft",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-3",
							children: [order.status === "payment_submitted" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Clock, { className: "size-6 text-sun" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-6 text-success" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-lg font-bold text-navy",
								children: status.label
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: order.status === "payment_submitted" ? `We received M-Pesa code ${order.mpesaCode}. Our team confirms payments during working hours and will call you.` : "Our team will keep you updated by phone."
							})] })]
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "outline",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: whatsappLink(`Hello Lomia, about my order ${order.orderNumber} (${formatKES(order.totalKes)}).`),
							target: "_blank",
							rel: "noreferrer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageCircle, {}), " WhatsApp us about this order"]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "h-fit rounded-2xl border bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-navy",
							children: "Items"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3 text-sm",
							children: order.items.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [i.quantity, " ×"] }),
									" ",
									i.name
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0",
									children: formatKES(i.lineTotalKes)
								})]
							}, i.name))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex justify-between border-t pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: "Total (incl. VAT)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-xl font-extrabold text-navy",
								children: formatKES(order.totalKes)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-4 text-xs text-muted-foreground",
							children: [order.fulfilment === "delivery" ? `Delivery to ${order.town}, ${order.county}` : order.fulfilment === "pickup_lodwar" ? "Pickup: Lodwar office" : "Pickup: Nairobi office", order.wantsInstallation ? " · Installation requested" : ""]
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { OrderPage as component };
