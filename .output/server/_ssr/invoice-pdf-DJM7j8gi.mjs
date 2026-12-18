import { a as invoiceTotals } from "./invoices-6yc8t63y.mjs";
import { t as require_jspdf_node_min } from "../_libs/jspdf.mjs";
import { t as autoTable } from "../_libs/jspdf-autotable.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/invoice-pdf-DJM7j8gi.js
var import_jspdf_node_min = require_jspdf_node_min();
function token(name) {
	const canvas = document.createElement("canvas");
	canvas.width = 1;
	canvas.height = 1;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("PDF colour rendering unavailable");
	ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
	ctx.fillRect(0, 0, 1, 1);
	const p = ctx.getImageData(0, 0, 1, 1).data;
	return [
		p[0] ?? 0,
		p[1] ?? 0,
		p[2] ?? 0
	];
}
async function downloadInvoicePdf(draft, number) {
	const doc = new import_jspdf_node_min.jsPDF();
	const navy = token("--navy"), sun = token("--sun"), ink = token("--foreground"), paper = token("--card"), soft = token("--navy-soft");
	const money = (n) => n.toLocaleString("en-KE", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	});
	const totals = invoiceTotals(draft.items);
	doc.setProperties({
		title: `${number} - Lomia Energy draft invoice`,
		subject: "Draft only - not an eTIMS tax invoice",
		author: draft.seller.name
	});
	const logo = await fetch("/images/lomia-logo.png");
	if (!logo.ok) throw new Error("Could not load the invoice logo.");
	doc.addImage(new Uint8Array(await logo.arrayBuffer()), "PNG", 14, 15, 53, 22);
	autoTable(doc, {
		startY: 12,
		margin: {
			left: 77,
			right: 14
		},
		body: [
			[draft.seller.name],
			[draft.seller.address],
			[`${draft.seller.email} | www.lomiaenergy.com`],
			[draft.seller.phone]
		],
		theme: "plain",
		styles: {
			fontSize: 8,
			cellPadding: 1,
			textColor: ink
		},
		rowPageBreak: "avoid"
	});
	doc.setDrawColor(...sun);
	doc.line(14, 57, 196, 57);
	doc.setFont("helvetica", "bold");
	doc.setFontSize(21);
	doc.setTextColor(...navy);
	doc.text("DRAFT INVOICE", 14, 70);
	doc.setFontSize(11);
	doc.text(number, 196, 69, { align: "right" });
	doc.setFont("helvetica", "normal");
	doc.setFontSize(9);
	doc.text(`Date: ${draft.invoice_date}`, 196, 76, { align: "right" });
	if (draft.due_date) doc.text(`Due: ${draft.due_date}`, 196, 82, { align: "right" });
	doc.setFontSize(9);
	doc.setTextColor(...ink);
	doc.text("NOT AN eTIMS TAX INVOICE", 14, 81);
	const from = `${draft.seller.name}\nPIN: ${draft.seller.pin}\n${draft.seller.address}\n${draft.seller.email}\n${draft.seller.phone}`;
	const to = `${draft.customer_name}\nPIN: ${draft.customer_pin || "Not provided"}\n${draft.customer_address}`;
	autoTable(doc, {
		startY: 90,
		head: [["INVOICE FROM", "INVOICE TO"]],
		body: [[from, to]],
		margin: 14,
		theme: "grid",
		headStyles: {
			fillColor: soft,
			textColor: navy
		},
		styles: {
			fontSize: 9,
			cellPadding: 3,
			textColor: ink,
			lineColor: soft
		},
		columnStyles: {
			0: { cellWidth: 91 },
			1: { cellWidth: 91 }
		}
	});
	let y = doc.lastAutoTable?.finalY ?? 145;
	autoTable(doc, {
		startY: y + 9,
		margin: {
			top: 18,
			left: 14,
			right: 14,
			bottom: 18
		},
		head: [[
			"ITEM CODE",
			"DESCRIPTION",
			"QTY",
			"VAT",
			"AMOUNT INCL. VAT (KES)"
		]],
		body: draft.items.map((i, ix) => [
			i.item_code,
			i.description,
			String(i.quantity),
			i.tax_category === "standard" ? "16%" : i.tax_category === "exempt" ? "Exempt" : "0%",
			money(totals.lines[ix]?.gross ?? 0)
		]),
		theme: "grid",
		headStyles: {
			fillColor: navy,
			textColor: paper,
			fontSize: 8
		},
		styles: {
			fontSize: 9,
			cellPadding: 3,
			textColor: ink,
			lineColor: soft,
			overflow: "linebreak"
		},
		columnStyles: {
			0: {
				cellWidth: 34,
				fontSize: 7.5
			},
			1: { cellWidth: 73 },
			2: { cellWidth: 14 },
			3: { cellWidth: 19 },
			4: {
				cellWidth: 42,
				halign: "right"
			}
		}
	});
	y = doc.lastAutoTable?.finalY ?? 200;
	autoTable(doc, {
		startY: y + 7,
		margin: 14,
		body: [
			["Amount excluding VAT", `KES ${money(totals.subtotal)}`],
			["VAT", `KES ${money(totals.vat)}`],
			["TOTAL AMOUNT", `KES ${money(totals.total)}`]
		],
		theme: "plain",
		styles: {
			fontSize: 10,
			textColor: ink,
			cellPadding: 3
		},
		columnStyles: { 1: { halign: "right" } },
		didParseCell: (cell) => {
			if (cell.row.index === 2) {
				cell.cell.styles.fillColor = soft;
				cell.cell.styles.fontStyle = "bold";
			}
		}
	});
	y = doc.lastAutoTable?.finalY ?? 230;
	autoTable(doc, {
		startY: y + 6,
		margin: {
			top: 18,
			left: 14,
			right: 14,
			bottom: 18
		},
		body: [
			["PAYMENT DETAILS", draft.payment_details],
			...draft.notes ? [["NOTES", draft.notes]] : [],
			["eTIMS STATUS", "Pending official issuance. No KRA invoice number, receipt signature or verification QR code has been assigned."]
		],
		theme: "plain",
		styles: {
			fontSize: 9,
			textColor: ink,
			cellPadding: 3
		},
		columnStyles: { 0: {
			cellWidth: 40,
			fontStyle: "bold",
			textColor: navy
		} },
		rowPageBreak: "avoid"
	});
	for (let p = 1; p <= doc.getNumberOfPages(); p++) {
		doc.setPage(p);
		doc.setDrawColor(...sun);
		doc.line(14, 280, 196, 280);
		doc.setFontSize(8);
		doc.setFont("helvetica", "normal");
		doc.setTextColor(...ink);
		doc.text("LOMIA ENERGY LIMITED | YOUR PARTNER IN RENEWABLE ENERGY", 14, 286);
		doc.text(`${p} / ${doc.getNumberOfPages()}`, 196, 286, { align: "right" });
	}
	doc.save(`${number}.pdf`);
}
//#endregion
export { downloadInvoicePdf };
