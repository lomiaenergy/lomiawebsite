import { a as numberType, c as stringType, n as booleanType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { n as SITE } from "./site-ChaiOfH9.mjs";
import { t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
import { g as sizeSystem, l as buildBreakdown, o as REGIONS, u as dailyProductionKwh } from "./sizing--2TXZjz3.mjs";
import { a as Header, c as PageBreak, d as ShadingType, f as Table, g as WidthType, h as TextRun, i as Footer, l as PageNumber, m as TableRow, n as BorderStyle, o as ImageRun, p as TableCell, r as File, s as Packer, t as AlignmentType, u as Paragraph } from "../_libs/docx.mjs";
import path from "node:path";
import { readFile } from "node:fs/promises";
//#region node_modules/.nitro/vite/services/ssr/assets/tools-DDwYGst1.js
var text = (max = 2e3) => stringType().trim().max(max);
var proposalSchema = objectType({
	client_name: text(160).min(2),
	client_contact: text(160).optional(),
	project_title: text(200).min(3),
	location: text(160).min(2),
	reference: text(60).optional(),
	executive_summary: text(3e3).min(20),
	background: text(3e3).optional(),
	system_overview: arrayType(text(1500)).min(1).max(12),
	specifications: arrayType(objectType({
		item: text(120),
		specification: text(400)
	})).min(1).max(40),
	scope_of_work: arrayType(text(400)).min(1).max(30),
	bill_of_quantities: arrayType(objectType({
		item: text(200),
		description: text(500).optional(),
		quantity: numberType().min(0).max(1e6),
		unit: text(20),
		unit_price_kes: numberType().min(0).max(1e9)
	})).min(1).max(60),
	vat_rate_percent: numberType().min(0).max(30).default(16),
	prices_include_vat: booleanType().default(false),
	performance: arrayType(objectType({
		metric: text(120),
		value: text(200)
	})).max(20).optional(),
	timeline: arrayType(objectType({
		phase: text(200),
		duration: text(80)
	})).max(20).optional(),
	payment_terms: arrayType(objectType({
		milestone: text(200),
		percent: numberType().min(0).max(100)
	})).min(1).max(10).refine((rows) => Math.abs(rows.reduce((s, r) => s + r.percent, 0) - 100) < .01, "Payment percentages must add up to 100"),
	warranty: arrayType(objectType({
		item: text(160),
		term: text(200)
	})).max(20).optional(),
	assumptions_exclusions: arrayType(text(400)).max(30).optional(),
	financing_note: text(1500).optional(),
	validity_days: numberType().int().min(1).max(365).default(30),
	date: text(40).optional()
});
function proposalTotals(p) {
	const lines = p.bill_of_quantities.map((l) => ({
		...l,
		amount: Math.round(l.quantity * l.unit_price_kes * 100) / 100
	}));
	const listed = lines.reduce((s, l) => s + l.amount, 0);
	const rate = p.vat_rate_percent / 100;
	const subtotal = p.prices_include_vat ? listed / (1 + rate) : listed;
	const vat = subtotal * rate;
	return {
		lines,
		subtotal,
		vat,
		total: subtotal + vat
	};
}
var NAVY = "1F3B73";
var SUN = "F28C28";
var GREY = "5F6B7A";
var LIGHT = "EEF2F8";
var FONT = "Calibri";
var kes = (n) => `KSh ${new Intl.NumberFormat("en-KE", {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2
}).format(n)}`;
var qty = (n) => new Intl.NumberFormat("en-KE", { maximumFractionDigits: 2 }).format(n);
async function loadLogo() {
	const candidates = [
		path.join(process.cwd(), ".output/public/images/lomia-logo.png"),
		path.join(process.cwd(), "public/images/lomia-logo.png"),
		path.join(process.cwd(), "../public/images/lomia-logo.png")
	];
	for (const file of candidates) try {
		return await readFile(file);
	} catch {}
	return null;
}
var run = (t, o = {}) => new TextRun({
	text: t,
	font: FONT,
	size: o.size ?? 21,
	...o.bold !== void 0 ? { bold: o.bold } : {},
	...o.color !== void 0 ? { color: o.color } : {},
	...o.italics !== void 0 ? { italics: o.italics } : {}
});
var para = (t, o = {}) => new Paragraph({
	spacing: {
		after: o.after ?? 120,
		line: 288
	},
	...o.align ? { alignment: o.align } : {},
	children: [run(t, o)]
});
var bullet = (t) => new Paragraph({
	bullet: { level: 0 },
	spacing: {
		after: 60,
		line: 276
	},
	children: [run(t)]
});
function heading(number, title, newPage = false) {
	return new Paragraph({
		pageBreakBefore: newPage,
		spacing: {
			before: 360,
			after: 140
		},
		border: { bottom: {
			style: BorderStyle.SINGLE,
			size: 8,
			color: SUN,
			space: 4
		} },
		keepNext: true,
		children: [run(`${number}. ${title}`, {
			bold: true,
			color: NAVY,
			size: 28
		})]
	});
}
var thin = {
	style: BorderStyle.SINGLE,
	size: 4,
	color: "C9D2E0"
};
var borders = {
	top: thin,
	bottom: thin,
	left: thin,
	right: thin
};
function cell(t, width, o = {}) {
	return new TableCell({
		width: {
			size: width,
			type: WidthType.PERCENTAGE
		},
		borders,
		margins: {
			top: 70,
			bottom: 70,
			left: 100,
			right: 100
		},
		...o.head ? { shading: {
			type: ShadingType.CLEAR,
			color: "auto",
			fill: NAVY
		} } : o.shade ? { shading: {
			type: ShadingType.CLEAR,
			color: "auto",
			fill: o.shade
		} } : {},
		children: [new Paragraph({
			alignment: o.right ? AlignmentType.RIGHT : AlignmentType.LEFT,
			children: [run(t, {
				bold: Boolean(o.head || o.bold),
				size: 19,
				...o.head ? { color: "FFFFFF" } : {}
			})]
		})]
	});
}
function table(widths, head, rows, rightCols = [], boldLast = false) {
	return new Table({
		width: {
			size: 100,
			type: WidthType.PERCENTAGE
		},
		rows: [new TableRow({
			tableHeader: true,
			children: head.map((h, i) => cell(h, widths[i], {
				head: true,
				right: rightCols.includes(i)
			}))
		}), ...rows.map((r, ri) => new TableRow({
			cantSplit: true,
			children: r.map((c, i) => cell(c, widths[i], {
				right: rightCols.includes(i),
				bold: boldLast && ri === rows.length - 1,
				shade: ri % 2 === 1 ? LIGHT : void 0
			}))
		}))]
	});
}
var spacer = () => new Paragraph({
	spacing: { after: 120 },
	children: []
});
async function buildProposalDocx(p) {
	const logo = await loadLogo();
	const totals = proposalTotals(p);
	const date = p.date || new Intl.DateTimeFormat("en-KE", {
		dateStyle: "long",
		timeZone: "Africa/Nairobi"
	}).format(/* @__PURE__ */ new Date());
	const ref = p.reference || `LEL/${(/* @__PURE__ */ new Date()).getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}`;
	const cover = [
		...logo ? [new Paragraph({
			spacing: { after: 600 },
			children: [new ImageRun({
				type: "png",
				data: logo,
				transformation: {
					width: 180,
					height: 87
				}
			})]
		})] : [para(SITE.name, {
			bold: true,
			color: NAVY,
			size: 40,
			after: 600
		})],
		new Paragraph({
			spacing: {
				before: 1200,
				after: 120
			},
			children: [run("TECHNICAL AND FINANCIAL PROPOSAL", {
				bold: true,
				color: SUN,
				size: 24
			})]
		}),
		new Paragraph({
			spacing: { after: 240 },
			children: [run(p.project_title, {
				bold: true,
				color: NAVY,
				size: 56
			})]
		}),
		new Paragraph({
			spacing: { after: 80 },
			children: [run(`Prepared for: ${p.client_name}`, { size: 26 })]
		}),
		...p.client_contact ? [new Paragraph({
			spacing: { after: 80 },
			children: [run(`Attention: ${p.client_contact}`, { size: 24 })]
		})] : [],
		new Paragraph({
			spacing: { after: 80 },
			children: [run(`Project location: ${p.location}`, { size: 24 })]
		}),
		new Paragraph({
			spacing: { after: 80 },
			children: [run(`Date: ${date}`, { size: 24 })]
		}),
		new Paragraph({
			spacing: { after: 600 },
			children: [run(`Reference: ${ref}`, { size: 24 })]
		}),
		para("Prepared by", {
			color: GREY,
			after: 40
		}),
		para(`${SITE.name}`, {
			bold: true,
			color: NAVY,
			size: 26,
			after: 40
		}),
		para(`${SITE.offices[0].lines.join(", ")} | ${SITE.offices[1].lines.join(", ")}`, {
			color: GREY,
			after: 40
		}),
		para(`${SITE.email} | ${SITE.phones[0]}`, { color: GREY }),
		new Paragraph({ children: [new PageBreak()] })
	];
	let n = 0;
	const body = [];
	body.push(heading(++n, "About Lomia Energy"));
	body.push(para(`${SITE.name} is an EPRA-licensed solar PV contractor (Class C1 and V1) and NCA 5 registered firm, designing, supplying, installing and financing solar energy systems across Kenya since 2012. We operate as the engineering, procurement and construction (EPC) contractor, so one accountable team takes your project from design to commissioning and after-sales support.`));
	if (p.background) body.push(para(p.background));
	body.push(heading(++n, "Executive summary"));
	body.push(para(p.executive_summary));
	body.push(para(`Total project investment: ${kes(totals.total)} (including VAT at ${p.vat_rate_percent}%).`, {
		bold: true,
		color: NAVY
	}));
	body.push(heading(++n, "Proposed system"));
	for (const t of p.system_overview) body.push(para(t));
	body.push(para("Technical specifications", {
		bold: true,
		color: NAVY,
		size: 23,
		after: 80
	}));
	body.push(table([32, 68], ["Item", "Specification"], p.specifications.map((s) => [s.item, s.specification])));
	body.push(spacer());
	body.push(para("Scope of work", {
		bold: true,
		color: NAVY,
		size: 23,
		after: 80
	}));
	for (const s of p.scope_of_work) body.push(bullet(s));
	if (p.performance?.length) {
		body.push(heading(++n, "Expected performance"));
		body.push(table([45, 55], ["Metric", "Estimate"], p.performance.map((r) => [r.metric, r.value])));
		body.push(para("Figures are estimates based on typical solar irradiation for the site region and standard system losses. Actual results vary with weather and usage.", {
			color: GREY,
			size: 18,
			after: 60
		}));
	}
	body.push(heading(++n, "Bill of quantities and financial offer"));
	body.push(table([
		6,
		32,
		10,
		8,
		20,
		24
	], [
		"No.",
		"Item and description",
		"Qty",
		"Unit",
		"Unit price (KSh)",
		"Amount (KSh)"
	], totals.lines.map((l, i) => [
		String(i + 1),
		l.description ? `${l.item}: ${l.description}` : l.item,
		qty(l.quantity),
		l.unit,
		qty(l.unit_price_kes),
		new Intl.NumberFormat("en-KE", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(l.amount)
	]), [
		2,
		4,
		5
	]));
	body.push(spacer());
	body.push(table([76, 24], ["Summary", "KSh"], [
		["Sub-total (excluding VAT)", new Intl.NumberFormat("en-KE", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(totals.subtotal)],
		[`VAT at ${p.vat_rate_percent}%`, new Intl.NumberFormat("en-KE", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(totals.vat)],
		["TOTAL (including VAT)", new Intl.NumberFormat("en-KE", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(totals.total)]
	], [1], true));
	if (p.timeline?.length) {
		body.push(heading(++n, "Implementation timeline"));
		body.push(table([68, 32], ["Phase", "Duration"], p.timeline.map((t) => [t.phase, t.duration])));
	}
	body.push(heading(++n, "Payment terms"));
	body.push(table([
		56,
		14,
		30
	], [
		"Milestone",
		"Share",
		"Amount (KSh)"
	], p.payment_terms.map((t) => [
		t.milestone,
		`${qty(t.percent)}%`,
		new Intl.NumberFormat("en-KE", {
			minimumFractionDigits: 2,
			maximumFractionDigits: 2
		}).format(totals.total * t.percent / 100)
	]), [1, 2]));
	if (p.financing_note) {
		body.push(spacer());
		body.push(para(p.financing_note));
	}
	if (p.warranty?.length) {
		body.push(heading(++n, "Warranties and support"));
		body.push(table([45, 55], ["Item", "Warranty"], p.warranty.map((w) => [w.item, w.term])));
	}
	if (p.assumptions_exclusions?.length) {
		body.push(heading(++n, "Assumptions and exclusions"));
		for (const a of p.assumptions_exclusions) body.push(bullet(a));
	}
	body.push(heading(++n, "Validity"));
	body.push(para(`This offer is valid for ${p.validity_days} days from ${date}. Prices are in Kenya Shillings and depend on equipment availability and exchange rates at the time of order confirmation.`));
	body.push(heading(++n, "Offer acceptance", true));
	body.push(para(`By signing below, ${p.client_name} accepts this proposal (reference ${ref}) and the payment terms stated above.`));
	const sig = (label, name) => new TableCell({
		width: {
			size: 50,
			type: WidthType.PERCENTAGE
		},
		borders: {
			top: thin,
			bottom: thin,
			left: thin,
			right: thin
		},
		margins: {
			top: 100,
			bottom: 100,
			left: 140,
			right: 140
		},
		children: [
			para(label, {
				bold: true,
				color: NAVY,
				after: 200
			}),
			para(`Name: ${name}`, { after: 160 }),
			para("Title: ____________________________", { after: 160 }),
			para("Signature: _________________________", { after: 160 }),
			para("Date: _____________________________", { after: 60 })
		]
	});
	body.push(new Table({
		width: {
			size: 100,
			type: WidthType.PERCENTAGE
		},
		rows: [new TableRow({
			cantSplit: true,
			children: [sig(`For ${p.client_name}`, "____________________________"), sig(`For ${SITE.name}`, "Yassin Yusuf Ali, Managing Director")]
		})]
	}));
	const doc = new File({
		creator: SITE.name,
		title: `${p.project_title} proposal`,
		styles: { default: { document: { run: {
			font: FONT,
			size: 21
		} } } },
		sections: [{
			properties: {
				page: { margin: {
					top: 1300,
					bottom: 1100,
					left: 1200,
					right: 1200
				} },
				titlePage: true
			},
			headers: {
				default: new Header({ children: [new Paragraph({
					alignment: AlignmentType.RIGHT,
					children: [run(`${SITE.name} | ${p.project_title}`, {
						color: GREY,
						size: 17
					})]
				})] }),
				first: new Header({ children: [new Paragraph({ children: [] })] })
			},
			footers: {
				default: new Footer({ children: [new Paragraph({
					alignment: AlignmentType.CENTER,
					children: [run(`${SITE.email} | ${SITE.phones[0]} | Page `, {
						color: GREY,
						size: 17
					}), new TextRun({
						children: [PageNumber.CURRENT],
						font: FONT,
						size: 17,
						color: GREY
					})]
				})] }),
				first: new Footer({ children: [new Paragraph({ children: [] })] })
			},
			children: [...cover, ...body]
		}]
	});
	return Packer.toBuffer(doc);
}
var TOOLS = [
	{
		name: "size_solar_system",
		description: "Preliminary sizing of a solar PV system: number of panels, inverter size, battery modules and an itemised component list, from daily energy use and the highest load at one time.",
		input_schema: {
			type: "object",
			properties: {
				daily_kwh: {
					type: "number",
					description: "Average energy use per day in kWh (for example monthly kWh divided by 30)."
				},
				peak_kw: {
					type: "number",
					description: "Highest load running at the same time, in kW."
				},
				region: {
					type: "string",
					enum: REGIONS.map((r) => r.id),
					description: "Region of Kenya, which sets the sun hours."
				},
				system_type: {
					type: "string",
					enum: [
						"hybrid",
						"off-grid",
						"grid-tied"
					]
				},
				autonomy_days: {
					type: "number",
					description: "Off-grid only: days of battery backup (default 1)."
				}
			},
			required: [
				"daily_kwh",
				"peak_kw",
				"region",
				"system_type"
			]
		}
	},
	{
		name: "search_catalogue",
		description: "Search the Lomia shop catalogue for products and their current KSh prices (VAT inclusive).",
		input_schema: {
			type: "object",
			properties: {
				query: {
					type: "string",
					description: "Words to match in the product name or brand, e.g. 'Huawei inverter'."
				},
				category: {
					type: "string",
					enum: CATEGORIES.map((c) => c.id)
				}
			}
		}
	},
	{
		name: "generate_proposal_document",
		description: "Build the finished Lomia Energy proposal as a Word (.docx) file for the user to download. Supply quantities and unit prices only; totals and VAT are computed for you.",
		input_schema: {
			type: "object",
			properties: {
				client_name: { type: "string" },
				client_contact: { type: "string" },
				project_title: {
					type: "string",
					description: "For example '60 kWp hybrid solar system with 61 kWh battery'."
				},
				location: { type: "string" },
				reference: { type: "string" },
				executive_summary: { type: "string" },
				background: {
					type: "string",
					description: "Optional client or project background."
				},
				system_overview: {
					type: "array",
					items: { type: "string" },
					description: "Paragraphs describing how the system works."
				},
				specifications: {
					type: "array",
					items: {
						type: "object",
						properties: {
							item: { type: "string" },
							specification: { type: "string" }
						},
						required: ["item", "specification"]
					}
				},
				scope_of_work: {
					type: "array",
					items: { type: "string" }
				},
				bill_of_quantities: {
					type: "array",
					items: {
						type: "object",
						properties: {
							item: { type: "string" },
							description: { type: "string" },
							quantity: { type: "number" },
							unit: { type: "string" },
							unit_price_kes: { type: "number" }
						},
						required: [
							"item",
							"quantity",
							"unit",
							"unit_price_kes"
						]
					}
				},
				vat_rate_percent: {
					type: "number",
					description: "Default 16."
				},
				prices_include_vat: {
					type: "boolean",
					description: "True if the unit prices already include VAT. Default false."
				},
				performance: {
					type: "array",
					items: {
						type: "object",
						properties: {
							metric: { type: "string" },
							value: { type: "string" }
						},
						required: ["metric", "value"]
					}
				},
				timeline: {
					type: "array",
					items: {
						type: "object",
						properties: {
							phase: { type: "string" },
							duration: { type: "string" }
						},
						required: ["phase", "duration"]
					}
				},
				payment_terms: {
					type: "array",
					description: "Milestones whose percentages add up to 100.",
					items: {
						type: "object",
						properties: {
							milestone: { type: "string" },
							percent: { type: "number" }
						},
						required: ["milestone", "percent"]
					}
				},
				warranty: {
					type: "array",
					items: {
						type: "object",
						properties: {
							item: { type: "string" },
							term: { type: "string" }
						},
						required: ["item", "term"]
					}
				},
				assumptions_exclusions: {
					type: "array",
					items: { type: "string" }
				},
				financing_note: { type: "string" },
				validity_days: { type: "number" },
				date: {
					type: "string",
					description: "Leave empty to use today's date."
				}
			},
			required: [
				"client_name",
				"project_title",
				"location",
				"executive_summary",
				"system_overview",
				"specifications",
				"scope_of_work",
				"bill_of_quantities",
				"payment_terms"
			]
		}
	}
];
var sizeArgs = objectType({
	daily_kwh: numberType().positive().max(1e5),
	peak_kw: numberType().positive().max(1e5),
	region: enumType(REGIONS.map((r) => r.id)),
	system_type: enumType([
		"hybrid",
		"off-grid",
		"grid-tied"
	]),
	autonomy_days: numberType().min(1).max(10).optional()
});
var searchArgs = objectType({
	query: stringType().max(80).optional(),
	category: stringType().max(40).optional()
});
function fileName(title) {
	return `Lomia-proposal-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "proposal"}.docx`;
}
/** Runs one tool and returns text for the model, plus an optional file for the user. */
async function runTool(name, input) {
	try {
		if (name === "size_solar_system") {
			const a = sizeArgs.parse(input);
			const region = REGIONS.find((r) => r.id === a.region);
			const sizing = {
				dailyWh: a.daily_kwh * 1e3,
				peakW: a.peak_kw * 1e3,
				psh: region.psh,
				systemType: a.system_type,
				...a.autonomy_days ? { autonomyDays: a.autonomy_days } : {}
			};
			const result = sizeSystem(sizing);
			const items = buildBreakdown(sizing, result);
			return { text: JSON.stringify({
				region: region.label,
				sun_hours: region.psh,
				panels: result.panels,
				array_kwp: Number(result.pvKwp.toFixed(2)),
				average_daily_generation_kwh: Number(dailyProductionKwh(result, region.psh).toFixed(1)),
				inverter_kw: result.inverterKw,
				battery_modules: result.batteryModules,
				battery_kwh: Number(result.batteryKwh.toFixed(2)),
				components: items.map((i) => ({
					group: i.group,
					name: i.name,
					quantity: i.quantity,
					how: i.how
				})),
				note: "Preliminary desktop sizing. The site survey confirms final quantities."
			}) };
		}
		if (name === "search_catalogue") {
			const a = searchArgs.parse(input);
			const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
			let q = supabaseAdmin.from("products").select("name, brand, category, short_description, specs, price_kes, price_on_request").eq("is_active", true).limit(15);
			if (a.category) q = q.eq("category", a.category);
			if (a.query) {
				const term = a.query.replace(/[%,()]/g, " ").trim();
				if (term) q = q.or(`name.ilike.%${term}%,brand.ilike.%${term}%`);
			}
			const { data, error } = await q;
			if (error) return {
				text: "The catalogue could not be read right now.",
				isError: true
			};
			return { text: JSON.stringify((data ?? []).map((p) => ({
				...p,
				price_kes: p.price_on_request ? "quote only" : p.price_kes
			}))) };
		}
		if (name === "generate_proposal_document") {
			const parsed = proposalSchema.safeParse(input);
			if (!parsed.success) return {
				text: `The proposal could not be built. Fix these and call the tool again: ${parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`,
				isError: true
			};
			const totals = proposalTotals(parsed.data);
			const buffer = await buildProposalDocx(parsed.data);
			const name_ = fileName(parsed.data.project_title);
			return {
				text: JSON.stringify({
					status: "Word file created and offered to the user for download.",
					file: name_,
					subtotal_kes: Math.round(totals.subtotal),
					vat_kes: Math.round(totals.vat),
					total_kes: Math.round(totals.total)
				}),
				event: {
					type: "file",
					name: name_,
					base64: buffer.toString("base64")
				}
			};
		}
		return {
			text: `Unknown tool ${name}`,
			isError: true
		};
	} catch (err) {
		console.error("[assistant tool]", name, err);
		return {
			text: "The tool failed. Check the inputs and try again.",
			isError: true
		};
	}
}
//#endregion
export { TOOLS, runTool };
