import type Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { CATEGORIES } from "../categories";
import { REGIONS, buildBreakdown, dailyProductionKwh, sizeSystem } from "../sizing";
import { buildProposalDocx } from "./proposal-docx";
import { proposalSchema, proposalTotals } from "./proposal-schema";

export const TOOLS: Anthropic.Tool[] = [
  {
    name: "size_solar_system",
    description:
      "Preliminary sizing of a solar PV system: number of panels, inverter size, battery modules and an itemised component list, from daily energy use and the highest load at one time.",
    input_schema: {
      type: "object",
      properties: {
        daily_kwh: { type: "number", description: "Average energy use per day in kWh (for example monthly kWh divided by 30)." },
        peak_kw: { type: "number", description: "Highest load running at the same time, in kW." },
        region: { type: "string", enum: REGIONS.map((r) => r.id), description: "Region of Kenya, which sets the sun hours." },
        system_type: { type: "string", enum: ["hybrid", "off-grid", "grid-tied"] },
        autonomy_days: { type: "number", description: "Off-grid only: days of battery backup (default 1)." },
      },
      required: ["daily_kwh", "peak_kw", "region", "system_type"],
    },
  },
  {
    name: "search_catalogue",
    description: "Search the Lomia shop catalogue for products and their current KSh prices (VAT inclusive).",
    input_schema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Words to match in the product name or brand, e.g. 'Huawei inverter'." },
        category: { type: "string", enum: CATEGORIES.map((c) => c.id) },
      },
    },
  },
  {
    name: "generate_proposal_document",
    description:
      "Build the finished Lomia Energy proposal as a Word (.docx) file for the user to download. Supply quantities and unit prices only; totals and VAT are computed for you.",
    input_schema: {
      type: "object",
      properties: {
        client_name: { type: "string" },
        client_contact: { type: "string" },
        project_title: { type: "string", description: "For example '60 kWp hybrid solar system with 61 kWh battery'." },
        location: { type: "string" },
        reference: { type: "string" },
        executive_summary: { type: "string" },
        background: { type: "string", description: "Optional client or project background." },
        system_overview: { type: "array", items: { type: "string" }, description: "Paragraphs describing how the system works." },
        specifications: {
          type: "array",
          items: { type: "object", properties: { item: { type: "string" }, specification: { type: "string" } }, required: ["item", "specification"] },
        },
        scope_of_work: { type: "array", items: { type: "string" } },
        bill_of_quantities: {
          type: "array",
          items: {
            type: "object",
            properties: {
              item: { type: "string" },
              description: { type: "string" },
              quantity: { type: "number" },
              unit: { type: "string" },
              unit_price_kes: { type: "number" },
            },
            required: ["item", "quantity", "unit", "unit_price_kes"],
          },
        },
        vat_rate_percent: { type: "number", description: "Default 16." },
        prices_include_vat: { type: "boolean", description: "True if the unit prices already include VAT. Default false." },
        performance: { type: "array", items: { type: "object", properties: { metric: { type: "string" }, value: { type: "string" } }, required: ["metric", "value"] } },
        timeline: { type: "array", items: { type: "object", properties: { phase: { type: "string" }, duration: { type: "string" } }, required: ["phase", "duration"] } },
        payment_terms: {
          type: "array",
          description: "Milestones whose percentages add up to 100.",
          items: { type: "object", properties: { milestone: { type: "string" }, percent: { type: "number" } }, required: ["milestone", "percent"] },
        },
        warranty: { type: "array", items: { type: "object", properties: { item: { type: "string" }, term: { type: "string" } }, required: ["item", "term"] } },
        assumptions_exclusions: { type: "array", items: { type: "string" } },
        financing_note: { type: "string" },
        validity_days: { type: "number" },
        date: { type: "string", description: "Leave empty to use today's date." },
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
        "payment_terms",
      ],
    },
  },
];

export type ToolEvent = { type: "file"; name: string; base64: string };

const sizeArgs = z.object({
  daily_kwh: z.number().positive().max(100000),
  peak_kw: z.number().positive().max(100000),
  region: z.enum(REGIONS.map((r) => r.id) as [string, ...string[]]),
  system_type: z.enum(["hybrid", "off-grid", "grid-tied"]),
  autonomy_days: z.number().min(1).max(10).optional(),
});

const searchArgs = z.object({ query: z.string().max(80).optional(), category: z.string().max(40).optional() });

function fileName(title: string) {
  const base = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "proposal";
  return `Lomia-proposal-${base}.docx`;
}

/** Runs one tool and returns text for the model, plus an optional file for the user. */
export async function runTool(name: string, input: unknown): Promise<{ text: string; event?: ToolEvent; isError?: boolean }> {
  try {
    if (name === "size_solar_system") {
      const a = sizeArgs.parse(input);
      const region = REGIONS.find((r) => r.id === a.region)!;
      const sizing = {
        dailyWh: a.daily_kwh * 1000,
        peakW: a.peak_kw * 1000,
        psh: region.psh,
        systemType: a.system_type,
        ...(a.autonomy_days ? { autonomyDays: a.autonomy_days } : {}),
      };
      const result = sizeSystem(sizing);
      const items = buildBreakdown(sizing, result);
      return {
        text: JSON.stringify({
          region: region.label,
          sun_hours: region.psh,
          panels: result.panels,
          array_kwp: Number(result.pvKwp.toFixed(2)),
          average_daily_generation_kwh: Number(dailyProductionKwh(result, region.psh).toFixed(1)),
          inverter_kw: result.inverterKw,
          battery_modules: result.batteryModules,
          battery_kwh: Number(result.batteryKwh.toFixed(2)),
          components: items.map((i) => ({ group: i.group, name: i.name, quantity: i.quantity, how: i.how })),
          note: "Preliminary desktop sizing. The site survey confirms final quantities.",
        }),
      };
    }
    if (name === "search_catalogue") {
      const a = searchArgs.parse(input);
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      let q = supabaseAdmin
        .from("products")
        .select("name, brand, category, short_description, specs, price_kes, price_on_request")
        .eq("is_active", true)
        .limit(15);
      if (a.category) q = q.eq("category", a.category);
      if (a.query) {
        const term = a.query.replace(/[%,()]/g, " ").trim();
        if (term) q = q.or(`name.ilike.%${term}%,brand.ilike.%${term}%`);
      }
      const { data, error } = await q;
      if (error) return { text: "The catalogue could not be read right now.", isError: true };
      return {
        text: JSON.stringify(
          (data ?? []).map((p) => ({ ...p, price_kes: p.price_on_request ? "quote only" : p.price_kes })),
        ),
      };
    }
    if (name === "generate_proposal_document") {
      const parsed = proposalSchema.safeParse(input);
      if (!parsed.success) {
        const issues = parsed.error.issues.slice(0, 5).map((i) => `${i.path.join(".")}: ${i.message}`);
        return { text: `The proposal could not be built. Fix these and call the tool again: ${issues.join("; ")}`, isError: true };
      }
      const totals = proposalTotals(parsed.data);
      const buffer = await buildProposalDocx(parsed.data);
      const name_ = fileName(parsed.data.project_title);
      return {
        text: JSON.stringify({
          status: "Word file created and offered to the user for download.",
          file: name_,
          subtotal_kes: Math.round(totals.subtotal),
          vat_kes: Math.round(totals.vat),
          total_kes: Math.round(totals.total),
        }),
        event: { type: "file", name: name_, base64: buffer.toString("base64") },
      };
    }
    return { text: `Unknown tool ${name}`, isError: true };
  } catch (err) {
    console.error("[assistant tool]", name, err);
    return { text: "The tool failed. Check the inputs and try again.", isError: true };
  }
}
