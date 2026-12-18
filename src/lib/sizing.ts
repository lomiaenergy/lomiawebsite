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
