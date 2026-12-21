import { a as numberType, c as stringType, n as booleanType, o as objectType, r as enumType, s as recordType } from "../_libs/zod.mjs";
import { t as CATEGORIES } from "./categories-CKrrZqyt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-admin-B_YfZ2dR.js
var categoryIds = CATEGORIES.map((c) => c.id);
/** True while a product still shows one of the generic built-in pictures. */
function hasPlaceholderImage(url) {
	return url.startsWith("/images/products/") || url === "";
}
var productInputSchema = objectType({
	id: stringType().uuid().optional(),
	name: stringType().trim().min(3, "Add a product name").max(200),
	slug: stringType().trim().toLowerCase().min(3, "The web address needs at least 3 characters").max(160).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use only letters, numbers and single hyphens in the web address"),
	brand: stringType().trim().min(1, "Add the brand").max(80),
	category: enumType(categoryIds),
	short_description: stringType().trim().max(600),
	specs: recordType(stringType().trim().min(1).max(80), stringType().trim().max(400)),
	image_url: stringType().trim().max(600).refine((v) => v.startsWith("https://") || v.startsWith("/images/"), "Upload an image or use a secure (https) link"),
	featured: booleanType(),
	is_active: booleanType(),
	sort_order: numberType().int().min(-1e5).max(1e5),
	price_on_request: booleanType(),
	price_kes: numberType().int().min(0).max(1e8),
	cost: numberType().min(0).max(1e9).nullable(),
	currency: enumType([
		"USD",
		"EUR",
		"KES"
	])
});
//#endregion
export { productInputSchema as n, hasPlaceholderImage as t };
