//#region node_modules/.nitro/vite/services/ssr/assets/categories-CKrrZqyt.js
var CATEGORIES = [
	{
		id: "kits",
		label: "Complete home systems",
		short: "Home systems"
	},
	{
		id: "panels",
		label: "Solar panels",
		short: "Panels"
	},
	{
		id: "inverters",
		label: "Inverters",
		short: "Inverters"
	},
	{
		id: "lithium-batteries",
		label: "Lithium batteries",
		short: "Lithium"
	},
	{
		id: "batteries",
		label: "Deep-cycle batteries",
		short: "Deep-cycle"
	},
	{
		id: "charge-controllers",
		label: "Charge controllers",
		short: "Controllers"
	},
	{
		id: "water-heating",
		label: "Solar water heaters",
		short: "Water heaters"
	},
	{
		id: "heat-pumps",
		label: "Heat pumps & cooling",
		short: "Heat pumps"
	}
];
function categoryLabel(id) {
	return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}
//#endregion
export { categoryLabel as n, CATEGORIES as t };
