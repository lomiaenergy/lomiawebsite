/**
 * Solar sizing rules used by the "Size my system" calculator.
 * Kept pure so they can be unit tested and reused on the server.
 */

export type SystemType = "off-grid" | "hybrid" | "grid-tied";

export interface ApplianceLine {
  id: string;
  name: string;
  watts: number;
  hours: number;
  qty: number;
}

export const SYSTEM_DERATE = 0.75; // wiring, heat, dust and inverter losses
export const BATTERY_DOD = 0.9; // usable share of a lithium battery
export const INVERTER_HEADROOM = 1.25; // surge / start-up margin
export const PANEL_WATTS = 585; // reference module (Jinko 585W)
export const BATTERY_MODULE_KWH = 5.12; // reference lithium module
export const KPLC_KES_PER_KWH = 30; // average domestic tariff incl. levies
export const INVERTER_SIZES_KW = [1, 2, 3, 5, 6, 8, 12, 16, 20, 30, 50, 80];

export const REGIONS = [
  { id: "north", label: "Turkana & Northern Kenya", psh: 6 },
  { id: "rift", label: "Rift Valley & Eastern", psh: 5.5 },
  { id: "coast", label: "Coast", psh: 5.5 },
  { id: "nairobi", label: "Nairobi & Central", psh: 5 },
  { id: "western", label: "Western & Nyanza", psh: 5 },
] as const;

export type RegionId = (typeof REGIONS)[number]["id"];

export const APPLIANCE_PRESETS: Omit<ApplianceLine, "id" | "qty">[] = [
  { name: "LED bulb", watts: 10, hours: 6 },
  { name: "TV (43–55\")", watts: 100, hours: 5 },
  { name: "Fridge", watts: 150, hours: 10 },
  { name: "Deep freezer", watts: 200, hours: 12 },
  { name: "Wi-Fi router", watts: 15, hours: 24 },
  { name: "Decoder / sound bar", watts: 25, hours: 5 },
  { name: "Laptop", watts: 65, hours: 6 },
  { name: "Desktop computer", watts: 200, hours: 6 },
  { name: "Phone charging", watts: 10, hours: 3 },
  { name: "Standing fan", watts: 60, hours: 6 },
  { name: "Microwave", watts: 1200, hours: 0.3 },
  { name: "Electric iron", watts: 1000, hours: 0.5 },
  { name: "Washing machine", watts: 500, hours: 1 },
  { name: "Water pump (1 HP)", watts: 750, hours: 2 },
  { name: "CCTV system", watts: 40, hours: 24 },
  { name: "Security lights", watts: 20, hours: 12 },
  { name: "Air conditioner", watts: 1500, hours: 4 },
];

export function dailyWhFromAppliances(lines: ApplianceLine[]) {
  return lines.reduce((sum, l) => sum + Math.max(0, l.watts) * Math.max(0, l.hours) * Math.max(0, l.qty), 0);
}

export function peakWFromAppliances(lines: ApplianceLine[]) {
  return lines.reduce((sum, l) => sum + Math.max(0, l.watts) * Math.max(0, l.qty), 0);
}

/** Monthly KPLC bill (KES) → average daily energy in Wh. */
export function dailyWhFromBill(monthlyBillKes: number, tariff = KPLC_KES_PER_KWH) {
  if (monthlyBillKes <= 0) return 0;
  return (monthlyBillKes / tariff / 30) * 1000;
}

/** When we only know energy (from a bill), assume loads are spread over ~5 busy hours. */
export function estimatePeakWFromDaily(dailyWh: number) {
  return Math.max(800, dailyWh / 5);
}

export function pickInverterKw(requiredKw: number) {
  return INVERTER_SIZES_KW.find((s) => s >= requiredKw) ?? Math.ceil(requiredKw);
}

export interface SizingInput {
  dailyWh: number;
  peakW: number;
  psh: number;
  systemType: SystemType;
  autonomyDays?: number; // off-grid only
}

export interface SizingResult {
  dailyKwh: number;
  pvKwpNeeded: number;
  panels: number;
  pvKwp: number;
  inverterKw: number;
  batteryKwhNeeded: number;
  batteryModules: number;
  batteryKwh: number;
  monthlySavingsKes: number;
}

export function sizeSystem(input: SizingInput): SizingResult {
  const dailyWh = Math.max(0, input.dailyWh);
  const pvKwpNeeded = dailyWh / (input.psh * SYSTEM_DERATE) / 1000;
  const panels = dailyWh > 0 ? Math.max(1, Math.ceil((pvKwpNeeded * 1000) / PANEL_WATTS)) : 0;
  const pvKwp = (panels * PANEL_WATTS) / 1000;
  const inverterKw = dailyWh > 0 ? pickInverterKw((input.peakW * INVERTER_HEADROOM) / 1000) : 0;

  let batteryKwhNeeded = 0;
  if (input.systemType === "off-grid") {
    batteryKwhNeeded = (dailyWh * Math.max(1, input.autonomyDays ?? 1)) / BATTERY_DOD / 1000;
  } else if (input.systemType === "hybrid") {
    batteryKwhNeeded = (dailyWh * 0.5) / BATTERY_DOD / 1000; // evening + night share
  }
  const batteryModules = batteryKwhNeeded > 0 ? Math.ceil(batteryKwhNeeded / BATTERY_MODULE_KWH) : 0;

  return {
    dailyKwh: dailyWh / 1000,
    pvKwpNeeded,
    panels,
    pvKwp,
    inverterKw,
    batteryKwhNeeded,
    batteryModules,
    batteryKwh: batteryModules * BATTERY_MODULE_KWH,
    monthlySavingsKes: Math.round((dailyWh / 1000) * 30 * KPLC_KES_PER_KWH),
  };
}

/** Lomia complete kits sold in the shop (slugs match the products table). */
export const KITS = [
  { slug: "lomia-starter-1-4kwp-home-kit", pvKwp: 1.36, inverterKw: 2, batteryKwh: 5.12 },
  { slug: "lomia-home-3-5kwp-off-grid-kit", pvKwp: 3.51, inverterKw: 3, batteryKwh: 5.1 },
  { slug: "lomia-hybrid-5-9kwp-home-kit", pvKwp: 5.85, inverterKw: 5, batteryKwh: 10.24 },
  { slug: "lomia-hybrid-8-7kwp-premium-kit", pvKwp: 8.68, inverterKw: 8, batteryKwh: 15.36 },
  { slug: "lomia-business-13-6kwp-three-phase-kit", pvKwp: 13.64, inverterKw: 12, batteryKwh: 20.48 },
] as const;

/** Smallest kit that covers the solar, inverter and battery need; null means a custom design. */
export function recommendKit(result: SizingResult, systemType: SystemType) {
  if (result.dailyKwh <= 0) return null;
  return (
    KITS.find(
      (k) =>
        k.pvKwp >= result.pvKwpNeeded &&
        k.inverterKw >= result.inverterKw &&
        (systemType === "grid-tied" || k.batteryKwh >= result.batteryKwhNeeded * 0.95),
    ) ?? null
  );
}

/* ------------------------------------------------------------------ */
/* Itemised breakdown: what is combined to make the complete system.   */
/* ------------------------------------------------------------------ */

export type BreakdownGroup = "Power generation" | "Power conversion" | "Energy storage" | "Protection & safety" | "Installation";

export interface BreakdownItem {
  group: BreakdownGroup;
  name: string;
  /** Quantity as shown to the customer, e.g. "12 × 585 W" or "1 set". */
  quantity: string;
  /** What this part does, in plain language. */
  role: string;
  /** How the size was worked out. */
  how: string;
  /** "calculated" = sized from the customer's inputs; "at_survey" = exact quantity confirmed on site. */
  basis: "calculated" | "at_survey";
}

export const BREAKDOWN_GROUPS: BreakdownGroup[] = [
  "Power generation",
  "Power conversion",
  "Energy storage",
  "Protection & safety",
  "Installation",
];

const num = (n: number, digits = 1) => new Intl.NumberFormat("en-KE", { maximumFractionDigits: digits }).format(n);

export function buildBreakdown(input: SizingInput, result: SizingResult): BreakdownItem[] {
  if (result.dailyKwh <= 0 || result.panels <= 0) return [];
  const { systemType } = input;
  const hasBattery = systemType !== "grid-tied" && result.batteryModules > 0;
  const items: BreakdownItem[] = [];

  items.push({
    group: "Power generation",
    name: "Solar panels",
    quantity: `${result.panels} × ${PANEL_WATTS} W (${num(result.pvKwp, 2)} kWp)`,
    role: "Turn sunlight into electricity during the day.",
    how: `${num(result.dailyKwh)} kWh/day ÷ (${input.psh} sun hours × ${SYSTEM_DERATE} system efficiency) = ${num(result.pvKwpNeeded, 2)} kWp, rounded up to whole panels.`,
    basis: "calculated",
  });
  items.push({
    group: "Power generation",
    name: "Mounting structure",
    quantity: `${result.panels} panel positions`,
    role: "Rails, clamps and fixings that hold the panels on your roof or ground frame.",
    how: "One position per panel. The roof type and tilt are confirmed at the site survey.",
    basis: "at_survey",
  });
  items.push({
    group: "Power generation",
    name: "DC cabling and connectors",
    quantity: "1 set",
    role: "UV-resistant solar cable and MC4 connectors that carry power from the panels to the inverter.",
    how: "Cable length depends on the distance between the roof and the inverter, measured at the survey.",
    basis: "at_survey",
  });

  const inverterKind =
    systemType === "off-grid" ? "off-grid inverter-charger" : systemType === "hybrid" ? "hybrid inverter" : "grid-tied inverter";
  items.push({
    group: "Power conversion",
    name: `Inverter (${inverterKind})`,
    quantity: `1 × ${result.inverterKw} kW${result.inverterKw >= 12 ? " (three-phase)" : ""}`,
    role:
      systemType === "grid-tied"
        ? "Converts solar DC power to AC for your building and feeds surplus into the grid."
        : "Converts solar and battery DC power to AC for your appliances and manages the grid, solar and battery together.",
    how: `Highest load at one time (${num(input.peakW / 1000, 2)} kW) × ${INVERTER_HEADROOM} start-up margin, rounded up to the next standard inverter size.`,
    basis: "calculated",
  });

  if (hasBattery) {
    items.push({
      group: "Energy storage",
      name: "Lithium battery modules",
      quantity: `${result.batteryModules} × ${BATTERY_MODULE_KWH} kWh (${num(result.batteryKwh, 2)} kWh)`,
      role:
        systemType === "off-grid"
          ? "Store solar energy so you have power at night and on cloudy days."
          : "Store solar energy for the evening and for power cuts.",
      how:
        systemType === "off-grid"
          ? `${num(result.dailyKwh)} kWh/day × ${Math.max(1, input.autonomyDays ?? 1)} day(s) of backup ÷ ${BATTERY_DOD} usable share = ${num(result.batteryKwhNeeded, 2)} kWh, rounded up to whole modules.`
          : `About half of daily use (${num(result.dailyKwh * 0.5)} kWh, the evening and night share) ÷ ${BATTERY_DOD} usable share = ${num(result.batteryKwhNeeded, 2)} kWh, rounded up to whole modules.`,
      basis: "calculated",
    });
    items.push({
      group: "Energy storage",
      name: "Battery cables, breaker and rack",
      quantity: "1 set",
      role: "Connects the battery modules safely to the inverter and protects them from overload.",
      how: "Sized to the inverter and the number of battery modules above.",
      basis: "at_survey",
    });
  }

  items.push({
    group: "Protection & safety",
    name: "DC isolator and surge protection",
    quantity: "1 set",
    role: "Lets the panels be switched off safely and protects the system from lightning surges.",
    how: "Standard on every installation. Ratings are matched to the panel array.",
    basis: "at_survey",
  });
  items.push({
    group: "Protection & safety",
    name: "AC breakers and changeover",
    quantity: "1 set",
    role:
      systemType === "off-grid"
        ? "Protects your wiring and distributes power to your circuits."
        : "Protects your wiring and switches between solar, battery and grid.",
    how: "Matched to the inverter size and your existing distribution board, checked at the survey.",
    basis: "at_survey",
  });
  items.push({
    group: "Protection & safety",
    name: "Earthing",
    quantity: "1 set",
    role: "Earth rod and bonding that keep people and equipment safe from faults.",
    how: "Soil conditions and existing earthing are checked on site.",
    basis: "at_survey",
  });
  items.push({
    group: "Installation",
    name: "Installation, testing and commissioning",
    quantity: "Complete",
    role: "Our engineers install the system, test it under load and train you to use it.",
    how: "Included in every Lomia Energy quotation.",
    basis: "at_survey",
  });
  return items;
}

/** Plain-text version for the quote request and WhatsApp. */
export function breakdownAsText(items: BreakdownItem[]): string {
  if (items.length === 0) return "";
  return items.map((i) => `- ${i.name}: ${i.quantity}${i.basis === "at_survey" ? " (confirmed at survey)" : ""}`).join("\n");
}

/** Average solar production per day for the sized array. */
export function dailyProductionKwh(result: SizingResult, psh: number) {
  return result.pvKwp * psh * SYSTEM_DERATE;
}
