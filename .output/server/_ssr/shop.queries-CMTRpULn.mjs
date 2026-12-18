import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { i as listProducts, n as getOrder, r as getProduct } from "./shop.functions-BfMVmQwN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/shop.queries-CMTRpULn.js
var productsQuery = () => queryOptions({
	queryKey: ["products"],
	queryFn: () => listProducts(),
	staleTime: 3e5
});
var productQuery = (slug) => queryOptions({
	queryKey: ["product", slug],
	queryFn: () => getProduct({ data: { slug } }),
	staleTime: 3e5
});
var orderQuery = (id) => queryOptions({
	queryKey: ["order", id],
	queryFn: () => getOrder({ data: { id } })
});
//#endregion
export { productQuery as n, productsQuery as r, orderQuery as t };
