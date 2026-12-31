import { readFile } from "node:fs/promises";
import path from "node:path";
import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  ImageRun,
  PageBreak,
  PageNumber,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
  type FileChild,
} from "docx";
import { SITE } from "../site";
import { proposalTotals, type ProposalData } from "./proposal-schema";

const NAVY = "1F3B73";
const SUN = "F28C28";
const GREY = "5F6B7A";
const LIGHT = "EEF2F8";
const FONT = "Calibri";

const kes = (n: number) => `KSh ${new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)}`;
const qty = (n: number) => new Intl.NumberFormat("en-KE", { maximumFractionDigits: 2 }).format(n);

async function loadLogo(): Promise<Buffer | null> {
  const candidates = [
    path.join(process.cwd(), ".output/public/images/lomia-logo.png"),
    path.join(process.cwd(), "public/images/lomia-logo.png"),
    path.join(process.cwd(), "../public/images/lomia-logo.png"),
  ];
  for (const file of candidates) {
    try {
      return await readFile(file);
    } catch {
      /* try next */
    }
  }
  return null;
}

const run = (t: string, o: { bold?: boolean; color?: string; size?: number; italics?: boolean } = {}) =>
  new TextRun({
    text: t,
    font: FONT,
    size: o.size ?? 21,
    ...(o.bold !== undefined ? { bold: o.bold } : {}),
    ...(o.color !== undefined ? { color: o.color } : {}),
    ...(o.italics !== undefined ? { italics: o.italics } : {}),
  });

const para = (t: string, o: { after?: number; align?: (typeof AlignmentType)[keyof typeof AlignmentType]; bold?: boolean; color?: string; size?: number } = {}) =>
  new Paragraph({
    spacing: { after: o.after ?? 120, line: 288 },
    ...(o.align ? { alignment: o.align } : {}),
    children: [run(t, o)],
  });

const bullet = (t: string) => new Paragraph({ bullet: { level: 0 }, spacing: { after: 60, line: 276 }, children: [run(t)] });

function heading(number: number, title: string, newPage = false) {
  return new Paragraph({
    pageBreakBefore: newPage,
    spacing: { before: 360, after: 140 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: SUN, space: 4 } },
    keepNext: true,
    children: [run(`${number}. ${title}`, { bold: true, color: NAVY, size: 28 })],
  });
}

const thin = { style: BorderStyle.SINGLE, size: 4, color: "C9D2E0" } as const;
const borders = { top: thin, bottom: thin, left: thin, right: thin };

function cell(t: string, width: number, o: { head?: boolean; right?: boolean; bold?: boolean; shade?: string | undefined } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.PERCENTAGE },
    borders,
    margins: { top: 70, bottom: 70, left: 100, right: 100 },
    ...(o.head
      ? { shading: { type: ShadingType.CLEAR, color: "auto", fill: NAVY } }
      : o.shade
        ? { shading: { type: ShadingType.CLEAR, color: "auto", fill: o.shade } }
        : {}),
    children: [
      new Paragraph({
        alignment: o.right ? AlignmentType.RIGHT : AlignmentType.LEFT,
        children: [run(t, { bold: Boolean(o.head || o.bold), size: 19, ...(o.head ? { color: "FFFFFF" } : {}) })],
      }),
    ],
  });
}

function table(widths: number[], head: string[], rows: string[][], rightCols: number[] = [], boldLast = false) {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({ tableHeader: true, children: head.map((h, i) => cell(h, widths[i]!, { head: true, right: rightCols.includes(i) })) }),
      ...rows.map(
        (r, ri) =>
          new TableRow({
            cantSplit: true,
            children: r.map((c, i) =>
              cell(c, widths[i]!, { right: rightCols.includes(i), bold: boldLast && ri === rows.length - 1, shade: ri % 2 === 1 ? LIGHT : undefined }),
            ),
          }),
      ),
    ],
  });
}

const spacer = () => new Paragraph({ spacing: { after: 120 }, children: [] });

export async function buildProposalDocx(p: ProposalData): Promise<Buffer> {
  const logo = await loadLogo();
  const totals = proposalTotals(p);
  const date = p.date || new Intl.DateTimeFormat("en-KE", { dateStyle: "long", timeZone: "Africa/Nairobi" }).format(new Date());
  const ref = p.reference || `LEL/${new Date().getFullYear()}/${String(Math.floor(Math.random() * 900) + 100)}`;

  const cover: FileChild[] = [
    ...(logo
      ? [new Paragraph({ spacing: { after: 600 }, children: [new ImageRun({ type: "png", data: logo, transformation: { width: 180, height: 87 } })] })]
      : [para(SITE.name, { bold: true, color: NAVY, size: 40, after: 600 })]),
    new Paragraph({ spacing: { before: 1200, after: 120 }, children: [run("TECHNICAL AND FINANCIAL PROPOSAL", { bold: true, color: SUN, size: 24 })] }),
    new Paragraph({ spacing: { after: 240 }, children: [run(p.project_title, { bold: true, color: NAVY, size: 56 })] }),
    new Paragraph({ spacing: { after: 80 }, children: [run(`Prepared for: ${p.client_name}`, { size: 26 })] }),
    ...(p.client_contact ? [new Paragraph({ spacing: { after: 80 }, children: [run(`Attention: ${p.client_contact}`, { size: 24 })] })] : []),
    new Paragraph({ spacing: { after: 80 }, children: [run(`Project location: ${p.location}`, { size: 24 })] }),
    new Paragraph({ spacing: { after: 80 }, children: [run(`Date: ${date}`, { size: 24 })] }),
    new Paragraph({ spacing: { after: 600 }, children: [run(`Reference: ${ref}`, { size: 24 })] }),
    para("Prepared by", { color: GREY, after: 40 }),
    para(`${SITE.name}`, { bold: true, color: NAVY, size: 26, after: 40 }),
    para(`${SITE.offices[0].lines.join(", ")} | ${SITE.offices[1].lines.join(", ")}`, { color: GREY, after: 40 }),
    para(`${SITE.email} | ${SITE.phones[0]}`, { color: GREY }),
    new Paragraph({ children: [new PageBreak()] }),
  ];

  let n = 0;
  const body: FileChild[] = [];

  body.push(heading(++n, "About Lomia Energy"));
  body.push(
    para(
      `${SITE.name} is an EPRA-licensed solar PV contractor (Class C1 and V1) and NCA 5 registered firm, designing, supplying, installing and financing solar energy systems across Kenya since 2012. We operate as the engineering, procurement and construction (EPC) contractor, so one accountable team takes your project from design to commissioning and after-sales support.`,
    ),
  );
  if (p.background) body.push(para(p.background));

  body.push(heading(++n, "Executive summary"));
  body.push(para(p.executive_summary));
  body.push(para(`Total project investment: ${kes(totals.total)} (including VAT at ${p.vat_rate_percent}%).`, { bold: true, color: NAVY }));

  body.push(heading(++n, "Proposed system"));
  for (const t of p.system_overview) body.push(para(t));
  body.push(para("Technical specifications", { bold: true, color: NAVY, size: 23, after: 80 }));
  body.push(table([32, 68], ["Item", "Specification"], p.specifications.map((s) => [s.item, s.specification])));
  body.push(spacer());
  body.push(para("Scope of work", { bold: true, color: NAVY, size: 23, after: 80 }));
  for (const s of p.scope_of_work) body.push(bullet(s));

  if (p.performance?.length) {
    body.push(heading(++n, "Expected performance"));
    body.push(table([45, 55], ["Metric", "Estimate"], p.performance.map((r) => [r.metric, r.value])));
    body.push(para("Figures are estimates based on typical solar irradiation for the site region and standard system losses. Actual results vary with weather and usage.", { color: GREY, size: 18, after: 60 }));
  }

  body.push(heading(++n, "Bill of quantities and financial offer"));
  body.push(
    table(
      [6, 32, 10, 8, 20, 24],
      ["No.", "Item and description", "Qty", "Unit", "Unit price (KSh)", "Amount (KSh)"],
      totals.lines.map((l, i) => [
        String(i + 1),
        l.description ? `${l.item}: ${l.description}` : l.item,
        qty(l.quantity),
        l.unit,
        qty(l.unit_price_kes),
        new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(l.amount),
      ]),
      [2, 4, 5],
    ),
  );
  body.push(spacer());
  body.push(
    table(
      [76, 24],
      ["Summary", "KSh"],
      [
        ["Sub-total (excluding VAT)", new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(totals.subtotal)],
        [`VAT at ${p.vat_rate_percent}%`, new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(totals.vat)],
        ["TOTAL (including VAT)", new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(totals.total)],
      ],
      [1],
      true,
    ),
  );

  if (p.timeline?.length) {
    body.push(heading(++n, "Implementation timeline"));
    body.push(table([68, 32], ["Phase", "Duration"], p.timeline.map((t) => [t.phase, t.duration])));
  }

  body.push(heading(++n, "Payment terms"));
  body.push(
    table(
      [56, 14, 30],
      ["Milestone", "Share", "Amount (KSh)"],
      p.payment_terms.map((t) => [t.milestone, `${qty(t.percent)}%`, new Intl.NumberFormat("en-KE", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((totals.total * t.percent) / 100)]),
      [1, 2],
    ),
  );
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
  const sig = (label: string, name: string) =>
    new TableCell({
      width: { size: 50, type: WidthType.PERCENTAGE },
      borders: { top: thin, bottom: thin, left: thin, right: thin },
      margins: { top: 100, bottom: 100, left: 140, right: 140 },
      children: [
        para(label, { bold: true, color: NAVY, after: 200 }),
        para(`Name: ${name}`, { after: 160 }),
        para("Title: ____________________________", { after: 160 }),
        para("Signature: _________________________", { after: 160 }),
        para("Date: _____________________________", { after: 60 }),
      ],
    });
  body.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [new TableRow({ cantSplit: true, children: [sig(`For ${p.client_name}`, "____________________________"), sig(`For ${SITE.name}`, "Yassin Yusuf Ali, Managing Director")] })],
    }),
  );

  const doc = new Document({
    creator: SITE.name,
    title: `${p.project_title} proposal`,
    styles: { default: { document: { run: { font: FONT, size: 21 } } } },
    sections: [
      {
        properties: { page: { margin: { top: 1300, bottom: 1100, left: 1200, right: 1200 } }, titlePage: true },
        headers: {
          default: new Header({
            children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [run(`${SITE.name} | ${p.project_title}`, { color: GREY, size: 17 })] })],
          }),
          first: new Header({ children: [new Paragraph({ children: [] })] }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  run(`${SITE.email} | ${SITE.phones[0]} | Page `, { color: GREY, size: 17 }),
                  new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 17, color: GREY }),
                ],
              }),
            ],
          }),
          first: new Footer({ children: [new Paragraph({ children: [] })] }),
        },
        children: [...cover, ...body],
      },
    ],
  });
  return Packer.toBuffer(doc);
}
