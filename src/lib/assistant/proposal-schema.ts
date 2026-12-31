import { z } from "zod";

const text = (max = 2000) => z.string().trim().max(max);

export const proposalSchema = z.object({
  client_name: text(160).min(2),
  client_contact: text(160).optional(),
  project_title: text(200).min(3),
  location: text(160).min(2),
  reference: text(60).optional(),
  executive_summary: text(3000).min(20),
  background: text(3000).optional(),
  system_overview: z.array(text(1500)).min(1).max(12),
  specifications: z.array(z.object({ item: text(120), specification: text(400) })).min(1).max(40),
  scope_of_work: z.array(text(400)).min(1).max(30),
  bill_of_quantities: z
    .array(
      z.object({
        item: text(200),
        description: text(500).optional(),
        quantity: z.number().min(0).max(1_000_000),
        unit: text(20),
        unit_price_kes: z.number().min(0).max(1_000_000_000),
      }),
    )
    .min(1)
    .max(60),
  vat_rate_percent: z.number().min(0).max(30).default(16),
  prices_include_vat: z.boolean().default(false),
  performance: z.array(z.object({ metric: text(120), value: text(200) })).max(20).optional(),
  timeline: z.array(z.object({ phase: text(200), duration: text(80) })).max(20).optional(),
  payment_terms: z
    .array(z.object({ milestone: text(200), percent: z.number().min(0).max(100) }))
    .min(1)
    .max(10)
    .refine((rows) => Math.abs(rows.reduce((s, r) => s + r.percent, 0) - 100) < 0.01, "Payment percentages must add up to 100"),
  warranty: z.array(z.object({ item: text(160), term: text(200) })).max(20).optional(),
  assumptions_exclusions: z.array(text(400)).max(30).optional(),
  financing_note: text(1500).optional(),
  validity_days: z.number().int().min(1).max(365).default(30),
  date: text(40).optional(),
});

export type ProposalData = z.infer<typeof proposalSchema>;

export function proposalTotals(p: ProposalData) {
  const lines = p.bill_of_quantities.map((l) => ({ ...l, amount: Math.round(l.quantity * l.unit_price_kes * 100) / 100 }));
  const listed = lines.reduce((s, l) => s + l.amount, 0);
  const rate = p.vat_rate_percent / 100;
  const subtotal = p.prices_include_vat ? listed / (1 + rate) : listed;
  const vat = subtotal * rate;
  return { lines, subtotal, vat, total: subtotal + vat };
}
