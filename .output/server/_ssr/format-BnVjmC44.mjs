//#region node_modules/.nitro/vite/services/ssr/assets/format-BnVjmC44.js
var kes = new Intl.NumberFormat("en-KE", { maximumFractionDigits: 0 });
function formatKES(value) {
	return `KSh ${kes.format(Math.round(value))}`;
}
function formatNumber(value, digits = 1) {
	return new Intl.NumberFormat("en-KE", { maximumFractionDigits: digits }).format(value);
}
//#endregion
export { formatNumber as n, formatKES as t };
