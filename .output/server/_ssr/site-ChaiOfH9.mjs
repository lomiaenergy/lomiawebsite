//#region node_modules/.nitro/vite/services/ssr/assets/site-ChaiOfH9.js
var SITE = {
	name: "Lomia Energy Ltd",
	tagline: "Your partner in renewable energy",
	url: "https://www.lomiaenergy.com",
	email: "info@lomiaenergy.com",
	phones: [
		"+254 707 693 326",
		"+254 701 999 966",
		"+254 722 666 818"
	],
	whatsapp: "254707693326",
	offices: [{
		label: "Head office",
		lines: ["Lomia Plaza Building, Lodwar Municipal Road", "P.O. Box 68-30500, Lodwar"]
	}, {
		label: "Nairobi office",
		lines: ["Lenwood Building, Nairobi"]
	}]
};
var MPESA = {
	paybill: "522533",
	paybillDisplay: "522 533",
	account: "811075",
	accountDisplay: "811 075",
	bank: "KCB"
};
function whatsappLink(message) {
	return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}
function telLink(phone) {
	return `tel:${phone.replace(/\s/g, "")}`;
}
//#endregion
export { whatsappLink as i, SITE as n, telLink as r, MPESA as t };
