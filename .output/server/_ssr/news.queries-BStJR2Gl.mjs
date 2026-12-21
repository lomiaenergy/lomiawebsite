import { a as numberType, c as stringType, o as objectType } from "../_libs/zod.mjs";
import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { t as createSsrRpc } from "./createSsrRpc-B5_rzRI_.mjs";
import { t as queryOptions } from "../_libs/tanstack__react-query.mjs";
import { a as postInputSchema } from "./news-aSPP7p3D.mjs";
import { n as requireStaff } from "./admin-auth-CsRNug4Y.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/news.queries-BStJR2Gl.js
var listPosts = createServerFn({ method: "GET" }).inputValidator((v) => objectType({ limit: numberType().int().min(1).max(100).optional() }).parse(v ?? {})).handler(createSsrRpc("b4c1ffdb18bd4e27c0fe158750c44fcf12d228ae6dd85a389b46c0137090317a"));
var getPost = createServerFn({ method: "GET" }).inputValidator((v) => objectType({ slug: stringType().min(1).max(160) }).parse(v)).handler(createSsrRpc("428f937860df33f904c8ef38f8d3f56fa48c2c61d5ba7f82c83b203b466a3ced"));
var adminListPosts = createServerFn({ method: "GET" }).middleware([requireStaff]).handler(createSsrRpc("ff0e6464c593b0675e57a67e9f6a27797254c73d5415b5ab6b56ffbe377f545b"));
var adminGetPost = createServerFn({ method: "GET" }).middleware([requireStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("d21d9700d9f776d748b35bd2e0ccd05774ce05c240b8d400389beb300f5592a0"));
var adminSavePost = createServerFn({ method: "POST" }).middleware([requireStaff]).inputValidator((v) => postInputSchema.parse(v)).handler(createSsrRpc("cfed00845b4372d422a965ac4659874183859a1f7486c3f0fbfd9d9919f5228b"));
var adminDeletePost = createServerFn({ method: "POST" }).middleware([requireStaff]).inputValidator((v) => objectType({ id: stringType().uuid() }).parse(v)).handler(createSsrRpc("81fa075918af0fbd88b877fa549cf93b090d9ad8be7a571a9f2c9b108a931f22"));
var postsQuery = (limit) => queryOptions({
	queryKey: ["posts", limit ?? "all"],
	queryFn: () => listPosts({ data: limit ? { limit } : {} }),
	staleTime: 12e4
});
var postQuery = (slug) => queryOptions({
	queryKey: ["post", slug],
	queryFn: () => getPost({ data: { slug } }),
	staleTime: 12e4
});
var adminPostsQuery = () => queryOptions({
	queryKey: ["admin", "posts"],
	queryFn: () => adminListPosts()
});
var adminPostQuery = (id) => queryOptions({
	queryKey: [
		"admin",
		"post",
		id
	],
	queryFn: () => adminGetPost({ data: { id } })
});
//#endregion
export { postQuery as a, adminSavePost as i, adminPostQuery as n, postsQuery as o, adminPostsQuery as r, adminDeletePost as t };
