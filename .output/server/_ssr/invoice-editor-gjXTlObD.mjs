import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { a as useQueryClient, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { u as trackerListQuery } from "./tracker.queries-OMQWoRJ1.mjs";
import { t as Textarea } from "./textarea-Daf0moRg.mjs";
import { t as Input } from "./input-CBxsIe_r.mjs";
import { C as Plus, Q as ExternalLink, X as FileClock, et as Download, s as Trash2, y as Save } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-C47pSKHu.mjs";
import { t as Label } from "./label-DvhvDJn6.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { a as invoiceTotals, i as invoiceSeller, n as invoicePaymentDetails, r as invoiceSchema, t as emptyInvoiceItem } from "./invoices-6yc8t63y.mjs";
import { i as saveInvoice } from "./invoices.functions-qDzmiTe7.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoice-editor-gjXTlObD.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var formatKES = (amount) => new Intl.NumberFormat("en-KE", {
	style: "currency",
	currency: "KES",
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}).format(amount);
function Field({ label, children }) {
	const id = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-2 text-sm font-medium",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
			htmlFor: id,
			children: label
		}), (0, import_react.cloneElement)(children, { id })]
	});
}
function InvoiceEditor({ initial, number = "New draft" }) {
	const [draft, setDraft] = (0, import_react.useState)(initial ?? {
		project_id: null,
		customer_name: "",
		customer_pin: "",
		customer_address: "",
		invoice_date: (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
		due_date: null,
		notes: "",
		seller: invoiceSeller,
		payment_details: invoicePaymentDetails,
		items: [emptyInvoiceItem()]
	});
	const [projectSearch, setProjectSearch] = (0, import_react.useState)("");
	const projects = useQuery({
		...trackerListQuery(0, projectSearch, ""),
		enabled: projectSearch.trim().length > 1
	});
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [dirty, setDirty] = (0, import_react.useState)(!initial);
	const save = useServerFn(saveInvoice);
	const navigate = useNavigate();
	const qc = useQueryClient();
	const totals = invoiceTotals(draft.items);
	function update(values) {
		setDraft((d) => ({
			...d,
			...values
		}));
		setDirty(true);
	}
	function item(index, values) {
		update({ items: draft.items.map((i, ix) => ix === index ? {
			...i,
			...values
		} : i) });
	}
	async function submit(e) {
		e.preventDefault();
		const parsed = invoiceSchema.safeParse(draft);
		if (!parsed.success) {
			toast.error(parsed.error.issues[0]?.message ?? "Check the invoice details");
			return;
		}
		setBusy(true);
		try {
			const result = await save({ data: parsed.data });
			await qc.invalidateQueries({ queryKey: ["invoices"] });
			toast.success("Invoice draft saved");
			if (initial) {
				const refreshed = await import("./invoices.queries-jYleTp36.mjs").then((n) => n.r).then((n) => n.r);
				const latest = await qc.fetchQuery(refreshed.invoiceDetailQuery(result.id));
				setDraft(latest.draft);
				setDirty(false);
			} else await navigate({
				to: "/admin/invoices/$id",
				params: { id: result.id }
			});
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not save invoice");
		} finally {
			setBusy(false);
		}
	}
	async function download() {
		setBusy(true);
		try {
			const { downloadInvoicePdf } = await import("./invoice-pdf-DJM7j8gi.mjs");
			await downloadInvoicePdf(draft, number);
		} catch (e) {
			toast.error(e instanceof Error ? e.message : "Could not export PDF");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		className: "space-y-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold text-sun",
					children: number
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-1 text-3xl font-bold text-navy",
					children: "Invoice draft"
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "button",
						variant: "outline",
						disabled: busy || dirty,
						onClick: download,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {}), "Download PDF"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						type: "submit",
						disabled: busy,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), busy ? "Working…" : "Save draft"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "border-y border-sun bg-sun-soft px-4 py-4 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-start justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileClock, { className: "mt-0.5 size-5 shrink-0 text-sun" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold",
								children: "Direct KRA OSCU — not connected"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: "Draft only — not a KRA-validated tax invoice."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1",
								children: "Keep issuing official invoices through the KRA portal / desktop until direct access is approved."
							})
						] })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						type: "button",
						variant: "outline",
						size: "sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "https://etims.kra.go.ke",
							target: "_blank",
							rel: "noopener noreferrer",
							children: ["KRA eTIMS ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {})]
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
					className: "mt-4 border-t border-sun/40 pt-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
							className: "cursor-pointer font-semibold text-navy",
							children: "How to enable direct KRA issuance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "mt-3 list-decimal space-y-2 pl-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Open the official KRA sandbox and sign up with Lomia’s company PIN. Use the phone registered with KRA for the one-time password." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Choose ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Service Request → eTIMS → Online Sales Control Unit (OSCU)" }),
									"."
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Complete KRA’s testing and approval process. OSCU is the direct option for an always-online invoicing system." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: "Once KRA approves the connection, return for secure setup. Never enter your KRA password or one-time password here." })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								type: "button",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://etims-sbx.kra.go.ke",
									target: "_blank",
									rel: "noopener noreferrer",
									children: ["Open KRA sandbox ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								type: "button",
								variant: "outline",
								size: "sm",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://www.kra.go.ke/images/publications/OSCU_VSCU_Step-by-Step_Guide-on-how-to-sign-up.pdf",
									target: "_blank",
									rel: "noopener noreferrer",
									children: ["Official setup guide ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {})]
								})
							})]
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mb-4 text-lg font-bold text-navy",
				children: "Customer & dates"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-4 md:grid-cols-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Customer name",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft.customer_name,
							onChange: (e) => update({ customer_name: e.target.value }),
							required: true,
							maxLength: 200
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Customer KRA PIN (optional)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							value: draft.customer_pin,
							onChange: (e) => update({ customer_pin: e.target.value.toUpperCase() }),
							maxLength: 11
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Invoice date",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							value: draft.invoice_date,
							onChange: (e) => update({ invoice_date: e.target.value }),
							required: true
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Due date (optional)",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "date",
							min: draft.invoice_date,
							value: draft.due_date ?? "",
							onChange: (e) => update({ due_date: e.target.value || null })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
						label: "Customer address",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: draft.customer_address,
							onChange: (e) => update({ customer_address: e.target.value })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "project-search",
								children: "Linked installation project (optional)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "project-search",
								placeholder: "Search customer or site",
								value: projectSearch,
								onChange: (e) => setProjectSearch(e.target.value)
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								value: draft.project_id ?? "none",
								onValueChange: (id) => {
									const p = projects.data?.projects.find((p) => p.id === id);
									update({
										project_id: id === "none" ? null : id,
										...p ? {
											customer_name: p.customer_name,
											customer_address: p.location
										} : {}
									});
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									"aria-label": "Linked project",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: "none",
										children: "No linked project"
									}),
									draft.project_id && !projects.data?.projects.some((p) => p.id === draft.project_id) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
										value: draft.project_id,
										children: "Current linked project"
									}),
									projects.data?.projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectItem, {
										value: p.id,
										children: [
											p.project_number,
											" · ",
											p.customer_name
										]
									}, p.id))
								] })]
							}),
							projectSearch.length > 1 && !projects.isFetching && !projects.data?.projects.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "No matching projects."
							})
						]
					})
				]
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "border-t pt-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-4 flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-lg font-bold text-navy",
							children: "Goods / services"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							disabled: draft.items.length >= 100,
							onClick: () => update({ items: [...draft.items, emptyInvoiceItem()] }),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add item"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "divide-y border-y",
						children: draft.items.map((i, ix) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-3 py-5 md:grid-cols-12",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-2",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Item code",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											value: i.item_code,
											onChange: (e) => item(ix, { item_code: e.target.value })
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Description",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
											value: i.description,
											onChange: (e) => item(ix, { description: e.target.value }),
											required: true
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid grid-cols-2 gap-3 md:col-span-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Quantity",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: "0.001",
											max: "1000000",
											step: "0.001",
											value: i.quantity,
											onChange: (e) => item(ix, { quantity: e.target.valueAsNumber || 0 }),
											required: true
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
										label: "Unit price incl. VAT (KES)",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
											type: "number",
											min: "0",
											max: "100000000",
											step: "0.01",
											value: i.unit_price_kes,
											onChange: (e) => item(ix, { unit_price_kes: e.target.valueAsNumber || 0 }),
											required: true
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "md:col-span-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, { children: "VAT category" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
											value: i.tax_category,
											onValueChange: (v) => item(ix, { tax_category: v }),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
												className: "mt-2",
												"aria-label": `VAT category item ${ix + 1}`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "standard",
													children: "16% standard"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "zero_rated",
													children: "0% zero-rated"
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
													value: "exempt",
													children: "Exempt"
												})
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-3 text-sm font-semibold",
											children: formatKES(totals.lines[ix]?.gross ?? 0)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:col-span-1 md:pt-7",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: "ghost",
										size: "icon",
										disabled: draft.items.length === 1,
										onClick: () => update({ items: draft.items.filter((_, n) => n !== ix) }),
										"aria-label": `Remove item ${ix + 1}`,
										title: "Remove item",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {})
									})
								})
							]
						}, ix))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "ml-auto mt-5 max-w-md space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Amount excluding VAT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatKES(totals.subtotal) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "VAT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatKES(totals.vat) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between gap-4 border-y bg-navy-soft p-3 text-base font-bold text-navy",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: "Total incl. VAT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: formatKES(totals.total) })]
							})
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "grid gap-5 border-t pt-6 md:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Payment details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						rows: 5,
						value: draft.payment_details,
						onChange: (e) => update({ payment_details: e.target.value }),
						required: true
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
					label: "Notes / payment terms",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
						rows: 5,
						value: draft.notes,
						onChange: (e) => update({ notes: e.target.value })
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
				className: "border-y py-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
					className: "cursor-pointer font-semibold text-navy",
					children: ["Invoice from — ", draft.seller.name]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 grid gap-4 md:grid-cols-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Supplier name",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: draft.seller.name,
								onChange: (e) => update({ seller: {
									...draft.seller,
									name: e.target.value
								} })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Supplier KRA PIN",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								value: draft.seller.pin,
								onChange: (e) => update({ seller: {
									...draft.seller,
									pin: e.target.value.toUpperCase()
								} })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Supplier address",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								rows: 4,
								value: draft.seller.address,
								onChange: (e) => update({ seller: {
									...draft.seller,
									address: e.target.value
								} })
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Supplier email",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									type: "email",
									value: draft.seller.email,
									onChange: (e) => update({ seller: {
										...draft.seller,
										email: e.target.value
									} })
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Supplier phone",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									value: draft.seller.phone,
									onChange: (e) => update({ seller: {
										...draft.seller,
										phone: e.target.value
									} })
								})
							})]
						})
					]
				})]
			})
		]
	});
}
//#endregion
export { InvoiceEditor as t };
