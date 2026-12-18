import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { a as numberType, c as stringType, i as literalType, n as booleanType, o as objectType, r as enumType, t as arrayType } from "../_libs/zod.mjs";
import { t as createSsrRpc } from "./createSsrRpc-DIUea5si.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop.functions-BfMVmQwN.js
var listProducts = createServerFn({ method: "GET" }).handler(createSsrRpc("33d4a1191b9abd2d037a2654c3a135c5c598f43ed020d73a1fcc3faa561a9238"));
var getProduct = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ slug: stringType().min(1).max(200) }).parse(input)).handler(createSsrRpc("efa9437fe30eb9ca917623d47c09585b7a1971a47b7699f7c2e726a597367236"));
var phoneSchema = stringType().trim().transform((v) => v.replace(/[\s-]/g, "")).refine((v) => /^(\+?254|0)(7|1)\d{8}$/.test(v), "Enter a valid Kenyan phone number");
var orderInput = objectType({
	items: arrayType(objectType({
		productId: stringType().uuid(),
		quantity: numberType().int().min(1).max(500)
	})).min(1).max(60),
	customer: objectType({
		name: stringType().trim().min(2).max(120),
		phone: phoneSchema,
		email: stringType().trim().email().max(160).optional().or(literalType("")),
		county: stringType().trim().min(2).max(60),
		town: stringType().trim().min(2).max(80),
		address: stringType().trim().max(300).optional().or(literalType("")),
		fulfilment: enumType([
			"delivery",
			"pickup_lodwar",
			"pickup_nairobi"
		]),
		wantsInstallation: booleanType(),
		notes: stringType().trim().max(1e3).optional().or(literalType(""))
	})
});
var createOrder = createServerFn({ method: "POST" }).inputValidator((input) => orderInput.parse(input)).handler(createSsrRpc("56192cebe8efff8635fc8f7510f9f58d0e1d9e4b80fe299b6535d6ffd499fac6"));
var getOrder = createServerFn({ method: "GET" }).inputValidator((input) => objectType({ id: stringType().uuid() }).parse(input)).handler(createSsrRpc("f08b065c84009432f9d33a68533b8991625a6c66b356c4600b11817dd9dae97a"));
var paymentInput = objectType({
	orderId: stringType().uuid(),
	mpesaCode: stringType().trim().toUpperCase().regex(/^[A-Z0-9]{10}$/, "M-Pesa codes are 10 letters and numbers, e.g. TKL4ABC123"),
	mpesaPhone: phoneSchema
});
var submitPayment = createServerFn({ method: "POST" }).inputValidator((input) => paymentInput.parse(input)).handler(createSsrRpc("af0c664321e44a79377b87286bbc969171ececeafd1ad0ee3e6becf6236688a7"));
//#endregion
export { submitPayment as a, listProducts as i, getOrder as n, getProduct as r, createOrder as t };
