import { o as __toESM } from "./_runtime.mjs";
import { x as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as STAGE_LABELS, r as displayDate, s as paymentSummary } from "./_ssr/tracker-QwBmRueL.mjs";
import { u as require_react } from "./_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "./_libs/tanstack__react-query.mjs";
import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-DKiMqxdk.mjs";
import { c as trackerDetailQuery } from "./_ssr/tracker.queries-Bftk5HAO.mjs";
import { E as MapPin, b as Phone, ct as ArrowLeft, et as CalendarDays, p as ShieldCheck, x as Pencil, y as Plus } from "./_libs/lucide-react.mjs";
import { t as formatKES } from "./_ssr/format-BnVjmC44.mjs";
import { t as Route } from "./_id-CSY1Haem.mjs";
import { i as TabsTrigger, n as TabsContent, r as TabsList, t as Tabs } from "./_ssr/tabs-lNmwcOqU.mjs";
import { a as EquipmentEditor, c as ServiceEditor, i as DialogTitle, n as DialogContent, o as PaymentEditor, r as DialogDescription, s as ProjectEditor, t as Dialog } from "./_ssr/record-editor-pZ1AyIea.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_id-gfflScCt.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ProjectDetail() {
	const { id } = Route.useParams();
	const { data: { project: p, history } } = useSuspenseQuery(trackerDetailQuery(id));
	const qc = useQueryClient();
	const [editor, setEditor] = (0, import_react.useState)(null);
	const [payment, setPayment] = (0, import_react.useState)();
	const [service, setService] = (0, import_react.useState)();
	const money = paymentSummary(p.agreed_total_kes, p.project_payments);
	async function saved() {
		setEditor(null);
		setPayment(void 0);
		setService(void 0);
		await qc.invalidateQueries({ queryKey: ["tracker"] });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			asChild: true,
			variant: "ghost",
			className: "mb-5 px-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
				to: "/admin",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, {}), "Project register"]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap justify-between gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-sm font-semibold text-sun",
					children: [
						p.project_number,
						" · ",
						STAGE_LABELS[p.status]
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 break-words text-3xl font-bold text-navy",
					children: p.site_name
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-muted-foreground",
					children: p.customer_name
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				variant: "outline",
				onClick: () => setEditor("project"),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {}), "Edit project"]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 flex flex-wrap gap-x-8 gap-y-3 border-y py-4 text-sm",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "size-4 text-sun" }), p.phone]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "size-4 text-sun" }), p.location]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4 text-sun" }), displayDate(p.installation_date)]
				}),
				p.technician && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["Team: ", p.technician] })
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "my-8 grid gap-6 sm:grid-cols-3",
			children: [
				{
					label: "Agreed total",
					value: p.agreed_total_kes
				},
				{
					label: "Received & verified",
					value: money.received
				},
				{
					label: money.balance < 0 ? "Customer credit" : "Outstanding balance",
					value: Math.abs(money.balance)
				}
			].map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground",
				children: m.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-2xl font-bold text-navy",
				children: formatKES(m.value)
			})] }, m.label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Tabs, {
			defaultValue: "overview",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsList, {
					className: "h-auto max-w-full flex-wrap justify-start",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "overview",
							children: "Assessment & handover"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "payments",
							children: "Payments"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "equipment",
							children: "Equipment & warranty"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "service",
							children: "Service & breakdowns"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TabsTrigger, {
							value: "history",
							children: "Activity"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "overview",
					className: "mt-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-10 lg:grid-cols-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold",
								children: "Customer assessment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-wrap break-words text-sm text-muted-foreground",
								children: p.assessment || "Not recorded"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold",
								children: "System specification"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-wrap text-sm text-muted-foreground",
								children: p.system_summary || "Not recorded"
							})] })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-lg font-bold",
								children: "Payment plan"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 whitespace-pre-wrap text-sm text-muted-foreground",
								children: p.payment_plan || "Not recorded"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
									className: "flex items-center gap-2 text-lg font-bold",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "size-5 text-success" }), "Commissioning & handover"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm",
									children: displayDate(p.commissioning_date)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 whitespace-pre-wrap text-sm text-muted-foreground",
									children: p.commissioning_notes || "Not recorded"
								})
							] })]
						})]
					}), (p.order_id || p.quote_request_id) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-8 border-t pt-4 text-sm text-muted-foreground",
						children: [
							"Source: ",
							p.order_id ? "Website shop order" : "Website quote request",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "link",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/admin/inbox",
									children: "Quotes & orders"
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "payments",
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold",
								children: "Payment records"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => {
									setPayment(void 0);
									setEditor("payment");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add payment / instalment"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 divide-y border-y",
							children: p.project_payments.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3 py-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "font-semibold",
										children: [
											formatKES(item.amount_kes),
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: item.status === "received" ? "ml-3 text-sm text-success" : "ml-3 text-sm text-muted-foreground",
												children: item.status === "received" ? "Received & verified" : "Planned"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: [
											"Due ",
											displayDate(item.due_on),
											" · Received ",
											displayDate(item.received_on),
											" · ",
											item.reference || "No reference"
										]
									}),
									item.notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm",
										children: item.notes
									})
								] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									"aria-label": `Edit payment ${item.amount_kes}`,
									onClick: () => {
										setPayment(item);
										setEditor("payment");
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
								})]
							}, item.id))
						}),
						!p.project_payments.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-8 text-sm text-muted-foreground",
							children: "No payments recorded."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "equipment",
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold",
								children: "Installed equipment"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => setEditor("equipment"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Add equipment"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 grid gap-4 md:grid-cols-2",
							children: p.project_equipment.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "rounded-lg border bg-card p-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-semibold text-sun",
										children: [
											e.equipment_type,
											" · ",
											e.quantity,
											" unit(s)"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 text-lg font-bold",
										children: [e.brand, e.model].filter(Boolean).join(" ") || e.equipment_type
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 break-words text-sm",
										children: ["Serial: ", e.serial_number || "Not recorded"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-4 border-t pt-3 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Installed: ", displayDate(e.installed_on)] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "mt-1",
												children: ["Warranty expiry: ", displayDate(e.warranty_until)]
											}),
											e.warranty_notes && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-3 whitespace-pre-wrap text-muted-foreground",
												children: e.warranty_notes
											})
										]
									})
								]
							}, e.id))
						}),
						!p.project_equipment.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-8 text-sm text-muted-foreground",
							children: "No equipment recorded."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "service",
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap items-center justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "text-xl font-bold",
								children: "Service & breakdown history"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								onClick: () => {
									setService(void 0);
									setEditor("service");
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {}), "Log service case"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-5 divide-y border-y",
							children: p.project_service_events.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "py-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-start justify-between gap-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-xs font-semibold uppercase text-sun",
											children: [
												s.kind.replace("_", " "),
												" · ",
												s.status
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 whitespace-pre-wrap font-semibold",
											children: s.description
										})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "icon",
											"aria-label": "Update service case",
											onClick: () => {
												setService(s);
												setEditor("service");
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {})
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-xs text-muted-foreground",
										children: [
											"Visit: ",
											displayDate(s.scheduled_on),
											" · ",
											s.technician || "Unassigned",
											" · Resolved: ",
											displayDate(s.resolved_on)
										]
									}),
									s.equipment_id && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-2 text-sm",
										children: ["Equipment: ", p.project_equipment.find((e) => e.id === s.equipment_id)?.serial_number || "Linked unit"]
									}),
									s.resolution && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3 whitespace-pre-wrap text-sm",
										children: s.resolution
									})
								]
							}, s.id))
						}),
						!p.project_service_events.length && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-8 text-sm text-muted-foreground",
							children: "No service cases recorded."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(TabsContent, {
					value: "history",
					className: "mt-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "text-xl font-bold",
							children: "Activity history"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-5 divide-y border-y",
							children: history.map((h) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "py-4",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-sm font-semibold",
										children: [
											h.action === "INSERT" ? "Created" : "Updated",
											" ",
											h.entity.replace("installation_projects", "project").replace("project_", "").replaceAll("_", " ")
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "mt-1 text-xs text-muted-foreground",
										children: [
											new Date(h.created_at).toLocaleString("en-KE"),
											" · ",
											h.actor_id ? `Staff ${h.actor_id.slice(0, 8)}` : "System"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
										className: "mt-2 text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("summary", {
											className: "cursor-pointer text-navy",
											children: "Record details"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
											className: "mt-2 max-h-60 overflow-auto whitespace-pre-wrap break-all rounded-md bg-muted p-3",
											children: JSON.stringify({
												before: h.before_data,
												after: h.after_data
											}, null, 2)
										})]
									})
								]
							}, h.id))
						}),
						history.length === 100 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 text-xs text-muted-foreground",
							children: "Showing the latest 100 changes; earlier records remain saved."
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
			open: editor !== null,
			onOpenChange: (open) => {
				if (!open) setEditor(null);
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
				className: "max-h-[90dvh] max-w-3xl overflow-y-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, { children: editor === "project" ? "Edit project" : editor === "equipment" ? "Equipment & warranty" : editor === "payment" ? "Payment record" : "Service case" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
						p.project_number,
						" · ",
						p.site_name
					] }),
					editor === "project" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectEditor, {
						project: p,
						onSaved: saved
					}),
					" ",
					editor === "equipment" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EquipmentEditor, {
						projectId: id,
						onSaved: saved
					}),
					" ",
					editor === "payment" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PaymentEditor, {
						projectId: id,
						...payment ? { payment } : {},
						onSaved: saved
					}),
					" ",
					editor === "service" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceEditor, {
						projectId: id,
						equipment: p.project_equipment,
						...service ? { service } : {},
						onSaved: saved
					})
				]
			})
		})
	] });
}
//#endregion
export { ProjectDetail as component };
