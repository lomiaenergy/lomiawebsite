// @vitest-environment node
import { describe, expect, it } from "vitest";
import { buildProposalDocx } from "./proposal-docx";
import { proposalSchema, proposalTotals } from "./proposal-schema";

const sample = {
  client_name: "Test School",
  project_title: "60 kWp hybrid solar and 61 kWh battery",
  location: "Baringo",
  executive_summary: "A hybrid solar system that cuts the school's grid bill and keeps lights on during outages.",
  system_overview: ["The system combines panels, a hybrid inverter and lithium batteries."],
  specifications: [{ item: "Solar panels", specification: "103 x 585 W" }],
  scope_of_work: ["Supply and installation", "Commissioning and training"],
  bill_of_quantities: [
    { item: "Solar panels", quantity: 100, unit: "pcs", unit_price_kes: 15000 },
    { item: "Installation", quantity: 1, unit: "lot", unit_price_kes: 250000 },
  ],
  payment_terms: [
    { milestone: "Deposit on order", percent: 60 },
    { milestone: "On delivery", percent: 30 },
    { milestone: "On commissioning", percent: 10 },
  ],
};

describe("proposal", () => {
  it("adds VAT on top of listed prices", () => {
    const p = proposalSchema.parse(sample);
    const t = proposalTotals(p);
    expect(t.subtotal).toBe(1_750_000);
    expect(t.vat).toBe(280_000);
    expect(t.total).toBe(2_030_000);
  });
  it("backs VAT out when prices already include it", () => {
    const t = proposalTotals(proposalSchema.parse({ ...sample, prices_include_vat: true }));
    expect(Math.round(t.total)).toBe(1_750_000);
  });
  it("rejects payment terms that do not add to 100", () => {
    expect(proposalSchema.safeParse({ ...sample, payment_terms: [{ milestone: "x", percent: 50 }] }).success).toBe(false);
  });
  it("builds a valid Word file", async () => {
    const buf = await buildProposalDocx(proposalSchema.parse(sample));
    expect(buf.subarray(0, 2).toString()).toBe("PK");
    expect(buf.length).toBeGreaterThan(5000);
  });
});
