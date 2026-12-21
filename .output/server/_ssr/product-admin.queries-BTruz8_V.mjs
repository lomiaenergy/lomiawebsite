import { c as stringType, n as booleanType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B5_rzRI_.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { t as requireAdmin } from "./admin-auth-CsRNug4Y.mjs";
import { n as productInputSchema } from "./product-admin-B_YfZ2dR.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/product-admin.queries-BTruz8_V.js
var adminListProducts = createServerFn({ method: "GET" }).middleware([requireAdmin]).handler(createSsrRpc("f7279e589128373eda965b7a66948b82e8a8641d5860c280078941941f1bb2e1"));
var adminGetProduct = createServerFn({ method: "GET" }).middleware([requireAdmin]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("faf42cea3b0508eabe526069b79baf244f57731a02c2ca355c87cd4750e53686"));
var adminSaveProduct = createServerFn({ method: "POST" }).middleware([requireAdmin]).inputValidator((v) => productInputSchema.parse(v)).handler(createSsrRpc("9b360033c2c60a3efb391a898d057f5a20b5cfd48afc832d58c90a07811bd339"));
var adminSetProductActive = createServerFn({ method: "POST" }).middleware([requireAdmin]).inputValidator((v) => objectType({
	id: stringType().uuid(),
	is_active: booleanType()
}).parse(v)).handler(createSsrRpc("004db969c9c7b0ff858157ffd93e67cb089084d84e4abd03e9ca474b8cc75770"));
var adminProductsQuery = () => queryOptions({
	queryKey: ["admin", "products"],
	queryFn: () => adminListProducts()
});
var adminProductQuery = (id) => queryOptions({
	queryKey: [
		"admin",
		"product",
		id
	],
	queryFn: () => adminGetProduct({ data: { id } })
});
//#endregion
export { adminSetProductActive as i, adminProductsQuery as n, adminSaveProduct as r, adminProductQuery as t };
