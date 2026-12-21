import { describe, expect, it } from "vitest";
import {
  breakdownAsText,
  buildBreakdown,
  dailyWhFromAppliances,
  dailyWhFromBill,
  pickInverterKw,
  recommendKit,
  sizeSystem,
} from "./sizing";

describe("solar sizing rules", () => {
  it("adds up daily energy as watts × hours × quantity", () => {
    const wh = dailyWhFromAppliances([
      { id: "a", name: "Fridge", watts: 150, hours: 8, qty: 1 },
      { id: "b", name: "LED bulb", watts: 10, hours: 5, qty: 5 },
    ]);
    expect(wh).toBe(1450);
  });

  it("converts a KES 2,700 monthly KPLC bill to 3 kWh a day at KES 30/kWh", () => {
    expect(dailyWhFromBill(2700)).toBeCloseTo(3000, 5);
  });

  it("sizes solar for 4.5 kWh/day at 5 sun hours as 1.2 kWp → 3 × 585W panels", () => {
    const r = sizeSystem({ dailyWh: 4500, peakW: 1000, psh: 5, systemType: "grid-tied" });
    expect(r.pvKwpNeeded).toBeCloseTo(1.2, 5);
    expect(r.panels).toBe(3);
    expect(r.batteryKwh).toBe(0);
  });

  it("picks the next standard inverter size above peak load + 25%", () => {
    expect(pickInverterKw(2.5)).toBe(3);
    expect(sizeSystem({ dailyWh: 4000, peakW: 2000, psh: 5, systemType: "hybrid" }).inverterKw).toBe(3);
  });

  it("gives off-grid one full day of storage and hybrid half a day", () => {
    const off = sizeSystem({ dailyWh: 9000, peakW: 2000, psh: 5, systemType: "off-grid" });
    expect(off.batteryKwhNeeded).toBeCloseTo(10, 5);
    expect(off.batteryModules).toBe(2);
    const hyb = sizeSystem({ dailyWh: 9000, peakW: 2000, psh: 5, systemType: "hybrid" });
    expect(hyb.batteryKwhNeeded).toBeCloseTo(5, 5);
    expect(hyb.batteryModules).toBe(1);
  });

  it("recommends the starter kit for a small home and no kit for a factory", () => {
    const small = sizeSystem({ dailyWh: 3000, peakW: 1200, psh: 5, systemType: "off-grid" });
    expect(recommendKit(small, "off-grid")?.slug).toBe("lomia-starter-1-4kwp-home-kit");
    const big = sizeSystem({ dailyWh: 200000, peakW: 40000, psh: 5, systemType: "hybrid" });
    expect(recommendKit(big, "hybrid")).toBeNull();
  });
});

describe("system breakdown", () => {
  const input = { dailyWh: 10000, peakW: 3000, psh: 5.5, systemType: "hybrid" as const };
  const result = sizeSystem(input);

  it("lists panels, inverter and batteries sized from the calculation", () => {
    const items = buildBreakdown(input, result);
    const panels = items.find((i) => i.name === "Solar panels");
    const inverter = items.find((i) => i.name.startsWith("Inverter"));
    const battery = items.find((i) => i.name === "Lithium battery modules");
    expect(panels?.quantity).toContain(`${result.panels} ×`);
    expect(panels?.basis).toBe("calculated");
    expect(inverter?.quantity).toContain(`${result.inverterKw} kW`);
    expect(battery?.quantity).toContain(`${result.batteryModules} ×`);
  });

  it("leaves out batteries for a grid-tied system", () => {
    const gt = { ...input, systemType: "grid-tied" as const };
    const items = buildBreakdown(gt, sizeSystem(gt));
    expect(items.some((i) => i.group === "Energy storage")).toBe(false);
    expect(items.some((i) => i.name.includes("grid-tied inverter"))).toBe(true);
  });

  it("marks site-dependent parts as confirmed at survey and returns nothing without a load", () => {
    const items = buildBreakdown(input, result);
    expect(items.filter((i) => i.basis === "at_survey").length).toBeGreaterThanOrEqual(5);
    expect(buildBreakdown({ ...input, dailyWh: 0 }, sizeSystem({ ...input, dailyWh: 0 }))).toEqual([]);
  });

  it("produces plain text for the quote request", () => {
    const text = breakdownAsText(buildBreakdown(input, result));
    expect(text).toContain("- Solar panels:");
    expect(text).toContain("(confirmed at survey)");
  });
});
