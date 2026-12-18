//#region node_modules/.nitro/vite/services/ssr/assets/sizing-gPD5pTC1.js
var SYSTEM_DERATE = .75;
var BATTERY_DOD = .9;
var INVERTER_HEADROOM = 1.25;
var BATTERY_MODULE_KWH = 5.12;
var INVERTER_SIZES_KW = [
	1,
	2,
	3,
	5,
	6,
	8,
	12,
	16,
	20,
	30,
	50,
	80
];
var REGIONS = [
	{
		id: "north",
		label: "Turkana & Northern Kenya",
		psh: 6
	},
	{
		id: "rift",
		label: "Rift Valley & Eastern",
		psh: 5.5
	},
	{
		id: "coast",
		label: "Coast",
		psh: 5.5
	},
	{
		id: "nairobi",
		label: "Nairobi & Central",
		psh: 5
	},
	{
		id: "western",
		label: "Western & Nyanza",
		psh: 5
	}
];
var APPLIANCE_PRESETS = [
	{
		name: "LED bulb",
		watts: 10,
		hours: 6
	},
	{
		name: "TV (43–55\")",
		watts: 100,
		hours: 5
	},
	{
		name: "Fridge",
		watts: 150,
		hours: 10
	},
	{
		name: "Deep freezer",
		watts: 200,
		hours: 12
	},
	{
		name: "Wi-Fi router",
		watts: 15,
		hours: 24
	},
	{
		name: "Decoder / sound bar",
		watts: 25,
		hours: 5
	},
	{
		name: "Laptop",
		watts: 65,
		hours: 6
	},
	{
		name: "Desktop computer",
		watts: 200,
		hours: 6
	},
	{
		name: "Phone charging",
		watts: 10,
		hours: 3
	},
	{
		name: "Standing fan",
		watts: 60,
		hours: 6
	},
	{
		name: "Microwave",
		watts: 1200,
		hours: .3
	},
	{
		name: "Electric iron",
		watts: 1e3,
		hours: .5
	},
	{
		name: "Washing machine",
		watts: 500,
		hours: 1
	},
	{
		name: "Water pump (1 HP)",
		watts: 750,
		hours: 2
	},
	{
		name: "CCTV system",
		watts: 40,
		hours: 24
	},
	{
		name: "Security lights",
		watts: 20,
		hours: 12
	},
	{
		name: "Air conditioner",
		watts: 1500,
		hours: 4
	}
];
function dailyWhFromAppliances(lines) {
	return lines.reduce((sum, l) => sum + Math.max(0, l.watts) * Math.max(0, l.hours) * Math.max(0, l.qty), 0);
}
function peakWFromAppliances(lines) {
	return lines.reduce((sum, l) => sum + Math.max(0, l.watts) * Math.max(0, l.qty), 0);
}
/** Monthly KPLC bill (KES) → average daily energy in Wh. */
function dailyWhFromBill(monthlyBillKes, tariff = 30) {
	if (monthlyBillKes <= 0) return 0;
	return monthlyBillKes / tariff / 30 * 1e3;
}
/** When we only know energy (from a bill), assume loads are spread over ~5 busy hours. */
function estimatePeakWFromDaily(dailyWh) {
	return Math.max(800, dailyWh / 5);
}
function pickInverterKw(requiredKw) {
	return INVERTER_SIZES_KW.find((s) => s >= requiredKw) ?? Math.ceil(requiredKw);
}
function sizeSystem(input) {
	const dailyWh = Math.max(0, input.dailyWh);
	const pvKwpNeeded = dailyWh / (input.psh * SYSTEM_DERATE) / 1e3;
	const panels = dailyWh > 0 ? Math.max(1, Math.ceil(pvKwpNeeded * 1e3 / 585)) : 0;
	const pvKwp = panels * 585 / 1e3;
	const inverterKw = dailyWh > 0 ? pickInverterKw(input.peakW * INVERTER_HEADROOM / 1e3) : 0;
	let batteryKwhNeeded = 0;
	if (input.systemType === "off-grid") batteryKwhNeeded = dailyWh * Math.max(1, input.autonomyDays ?? 1) / BATTERY_DOD / 1e3;
	else if (input.systemType === "hybrid") batteryKwhNeeded = dailyWh * .5 / BATTERY_DOD / 1e3;
	const batteryModules = batteryKwhNeeded > 0 ? Math.ceil(batteryKwhNeeded / BATTERY_MODULE_KWH) : 0;
	return {
		dailyKwh: dailyWh / 1e3,
		pvKwpNeeded,
		panels,
		pvKwp,
		inverterKw,
		batteryKwhNeeded,
		batteryModules,
		batteryKwh: batteryModules * BATTERY_MODULE_KWH,
		monthlySavingsKes: Math.round(dailyWh / 1e3 * 30 * 30)
	};
}
/** Lomia complete kits sold in the shop (slugs match the products table). */
var KITS = [
	{
		slug: "lomia-starter-1-4kwp-home-kit",
		pvKwp: 1.36,
		inverterKw: 2,
		batteryKwh: 5.12
	},
	{
		slug: "lomia-home-3-5kwp-off-grid-kit",
		pvKwp: 3.51,
		inverterKw: 3,
		batteryKwh: 5.1
	},
	{
		slug: "lomia-hybrid-5-9kwp-home-kit",
		pvKwp: 5.85,
		inverterKw: 5,
		batteryKwh: 10.24
	},
	{
		slug: "lomia-hybrid-8-7kwp-premium-kit",
		pvKwp: 8.68,
		inverterKw: 8,
		batteryKwh: 15.36
	},
	{
		slug: "lomia-business-13-6kwp-three-phase-kit",
		pvKwp: 13.64,
		inverterKw: 12,
		batteryKwh: 20.48
	}
];
/** Smallest kit that covers the solar, inverter and battery need; null means a custom design. */
function recommendKit(result, systemType) {
	if (result.dailyKwh <= 0) return null;
	return KITS.find((k) => k.pvKwp >= result.pvKwpNeeded && k.inverterKw >= result.inverterKw && (systemType === "grid-tied" || k.batteryKwh >= result.batteryKwhNeeded * .95)) ?? null;
}
//#endregion
export { estimatePeakWFromDaily as a, sizeSystem as c, dailyWhFromBill as i, REGIONS as n, peakWFromAppliances as o, dailyWhFromAppliances as r, recommendKit as s, APPLIANCE_PRESETS as t };
