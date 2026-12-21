import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { r as cn, t as Button } from "./button-DmaGYBg4.mjs";
import { S as useNavigate, x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as CheckboxIndicator, t as Checkbox$1 } from "../_libs/@radix-ui/react-checkbox+[...].mjs";
import { n as RadioGroupIndicator, r as RadioGroupItem$1, t as RadioGroup$1 } from "../_libs/@radix-ui/react-radio-group+[...].mjs";
import { t as formatKES } from "./format-BnVjmC44.mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { j as Lock, st as Check, tt as Circle, u as Smartphone } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-DvhvDJn6.mjs";
import { t as Textarea } from "./textarea-Daf0moRg.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as MPESA } from "./site-ChaiOfH9.mjs";
import { t as createOrder } from "./shop.functions-BdLAUeLk.mjs";
import { n as useCart } from "./cart-By2P-nT6.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/checkout-BBe0XEJ8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Checkbox = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox$1, {
	ref,
	className: cn("grid place-content-center peer h-4 w-4 shrink-0 rounded-sm border border-primary shadow cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground", className),
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckboxIndicator, {
		className: cn("grid place-content-center text-current"),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" })
	})
}));
Checkbox.displayName = Checkbox$1.displayName;
var RadioGroup = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup$1, {
		className: cn("grid gap-2", className),
		...props,
		ref
	});
});
RadioGroup.displayName = RadioGroup$1.displayName;
var RadioGroupItem = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem$1, {
		ref,
		className: cn("aspect-square h-4 w-4 rounded-full border border-primary text-primary shadow cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50", className),
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupIndicator, {
			className: "flex items-center justify-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Circle, { className: "h-3.5 w-3.5 fill-primary" })
		})
	});
});
RadioGroupItem.displayName = RadioGroupItem$1.displayName;
var FULFILMENT = [
	{
		id: "delivery",
		label: "Deliver to me",
		text: "Delivery cost confirmed by phone"
	},
	{
		id: "pickup_lodwar",
		label: "Pick up in Lodwar",
		text: "Lomia Plaza, Lodwar Municipal Rd"
	},
	{
		id: "pickup_nairobi",
		label: "Pick up in Nairobi",
		text: "Lenwood Building, Nairobi"
	}
];
function CheckoutPage() {
	const { lines, subtotal, clear, ready } = useCart();
	const navigate = useNavigate();
	const placeOrder = useServerFn(createOrder);
	const [fulfilment, setFulfilment] = (0, import_react.useState)("delivery");
	const [install, setInstall] = (0, import_react.useState)(true);
	const [submitting, setSubmitting] = (0, import_react.useState)(false);
	if (ready && lines.length === 0) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "container-site py-24 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-extrabold text-navy",
			children: "Nothing to check out yet"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "sun",
			className: "mt-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/shop",
				children: "Go to the shop"
			})
		})]
	});
	async function onSubmit(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		const get = (k) => String(f.get(k) ?? "").trim();
		setSubmitting(true);
		try {
			const res = await placeOrder({ data: {
				items: lines.map((l) => ({
					productId: l.productId,
					quantity: l.quantity
				})),
				customer: {
					name: get("name"),
					phone: get("phone"),
					email: get("email"),
					county: get("county"),
					town: get("town"),
					address: get("address"),
					fulfilment,
					wantsInstallation: install,
					notes: get("notes")
				}
			} });
			clear();
			navigate({
				to: "/order/$id",
				params: { id: res.id }
			});
		} catch (err) {
			const msg = err instanceof Error ? err.message : "Something went wrong";
			toast.error("We couldn't place your order", { description: msg.includes("[") ? "Please check your details — phone must be a Kenyan number." : msg });
			setSubmitting(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "container-site py-12",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-extrabold text-navy md:text-4xl",
			children: "Checkout"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			onSubmit,
			className: "mt-8 grid gap-8 lg:grid-cols-[1fr_380px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "space-y-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
						className: "px-1 font-display text-lg font-bold text-navy",
						children: "Your details"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-2 grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "name",
								label: "Full name",
								required: true,
								autoComplete: "name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "phone",
								label: "Phone (M-Pesa)",
								required: true,
								type: "tel",
								placeholder: "07XX XXX XXX",
								autoComplete: "tel"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "email",
								label: "Email (optional)",
								type: "email",
								autoComplete: "email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "county",
								label: "County",
								required: true,
								placeholder: "e.g. Turkana"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "town",
								label: "Town",
								required: true,
								placeholder: "e.g. Lodwar"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								id: "address",
								label: "Estate / street / landmark"
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("fieldset", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("legend", {
							className: "px-1 font-display text-lg font-bold text-navy",
							children: "Delivery"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroup, {
							value: fulfilment,
							onValueChange: (v) => setFulfilment(v),
							className: "mt-2 grid gap-3 sm:grid-cols-3",
							children: FULFILMENT.map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: `f-${o.id}`,
								className: `flex cursor-pointer gap-3 rounded-xl border p-4 font-normal ${fulfilment === o.id ? "border-sun bg-sun-soft" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RadioGroupItem, {
									id: `f-${o.id}`,
									value: o.id,
									className: "mt-0.5"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block font-semibold",
									children: o.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: o.text
								})] })]
							}, o.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
							htmlFor: "install",
							className: "mt-5 flex cursor-pointer items-start gap-3 font-normal",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Checkbox, {
								id: "install",
								checked: install,
								onCheckedChange: (v) => setInstall(v === true),
								className: "mt-0.5"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: "I'd like Lomia to install it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs text-muted-foreground",
								children: "We'll call to book a site check and quote installation separately."
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 grid gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "notes",
								children: "Notes (optional)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "notes",
								name: "notes",
								rows: 3,
								maxLength: 1e3,
								placeholder: "Anything we should know about your site or delivery?"
							})]
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "h-fit space-y-4 lg:sticky lg:top-32",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border bg-card p-6 shadow-soft",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-lg font-bold text-navy",
							children: "Order summary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-4 space-y-3 text-sm",
							children: lines.map((l) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-semibold",
											children: [l.quantity, " ×"]
										}),
										" ",
										l.name
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "shrink-0 font-medium",
									children: formatKES(l.priceKes * l.quantity)
								})]
							}, l.productId))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex justify-between border-t pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold",
								children: "Total (incl. VAT)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-display text-2xl font-extrabold text-navy",
								children: formatKES(subtotal)
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							variant: "sun",
							size: "lg",
							className: "mt-6 w-full",
							disabled: submitting || !ready,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, {}),
								" ",
								submitting ? "Placing order…" : "Place order"
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-2xl border border-mpesa/30 bg-success-soft p-5 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-2 font-semibold text-success",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, { className: "size-4" }), " Next: pay with M-Pesa"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-foreground/80",
						children: [
							"After placing your order, pay to KCB Paybill ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: MPESA.paybillDisplay }),
							", Account",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: MPESA.accountDisplay }),
							", then enter your M-Pesa code."
						]
					})]
				})]
			})]
		})]
	});
}
function Field({ id, label, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-1.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
			id,
			name: id,
			maxLength: 160,
			...props
		})]
	});
}
//#endregion
export { CheckoutPage as component };
