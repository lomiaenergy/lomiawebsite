globalThis.__nitro_main__ = import.meta.url;
import { i as serve, r as NodeResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.png": {
		"type": "image/png",
		"etag": "\"d25-YjN+m1NzT+IYTgWscjgrAB9rCJI\"",
		"mtime": "2026-12-18T09:01:46.542Z",
		"size": 3365,
		"path": "../public/favicon.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"ce-/LW6jyvx8qoiWHnooHCv1o4FJ2I\"",
		"mtime": "2026-12-18T09:01:46.542Z",
		"size": 206,
		"path": "../public/robots.txt"
	},
	"/assets/_id-B9-UlTBj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"242-b3wTKqUpV436Lv9IbzFcMmrKqic\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 578,
		"path": "../public/assets/_id-B9-UlTBj.js"
	},
	"/assets/_id-REwk_rI0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3f0-C7h/6wehLNfZjfZ3Sf2AvTLHrkI\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 1008,
		"path": "../public/assets/_id-REwk_rI0.js"
	},
	"/assets/_id-gGGpDq_S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b37-3fh0sJ8NzGpsJfMw85ctx6sw6v0\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 11063,
		"path": "../public/assets/_id-gGGpDq_S.js"
	},
	"/assets/_id-Bv76mVrI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c9f-8Ey+zphf5Du5WhLuL/cKRoWNxf0\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 7327,
		"path": "../public/assets/_id-Bv76mVrI.js"
	},
	"/assets/_slug-B-uDIYBH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"233-ldxi428NUgMK2byLu05LSgNJwxA\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 563,
		"path": "../public/assets/_slug-B-uDIYBH.js"
	},
	"/assets/_token-CcVmW2eK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18c-E77Xz3tdlXJibwdDnkKQmqXzcR4\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 396,
		"path": "../public/assets/_token-CcVmW2eK.js"
	},
	"/assets/_slug-DaA8ulJo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bb9-13ZPOi3l/O0Tbf21FCC46WAWTzo\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 7097,
		"path": "../public/assets/_slug-DaA8ulJo.js"
	},
	"/assets/_token-DFmlh0ne.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17b3-W4/FvD7QDJcFGG34C6wRPHeunvM\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 6067,
		"path": "../public/assets/_token-DFmlh0ne.js"
	},
	"/assets/_token-_wUEnb1n.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce-lQThz+S27XrtjCzUIAxTbl6GFFs\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 462,
		"path": "../public/assets/_token-_wUEnb1n.js"
	},
	"/assets/admin-DfJJm7KB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a52-jFe9zb6CUVl1GNYjv83thpfGWf0\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 6738,
		"path": "../public/assets/admin-DfJJm7KB.js"
	},
	"/assets/admin-head-CgviJ0k_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"152-BLOmBxAi9cJJFP8NddZAObCLno4\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 338,
		"path": "../public/assets/admin-head-CgviJ0k_.js"
	},
	"/assets/arrow-left-ChuoRLGK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-mlC+QAGYUhRC2zM+L4TVJyQGgIs\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 165,
		"path": "../public/assets/arrow-left-ChuoRLGK.js"
	},
	"/assets/arrow-right-D6mR-khk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a5-ZGNl00YicrhLazaS3dyKwHAocMQ\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 165,
		"path": "../public/assets/arrow-right-D6mR-khk.js"
	},
	"/assets/arrow-up-right-BGnOcE2l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a7-//RDTrD9AthzN00FynkOFf8lLL4\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 167,
		"path": "../public/assets/arrow-up-right-BGnOcE2l.js"
	},
	"/assets/auth-CdF0ureV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1517-gP/qwC+EnqNBuKefLHYfpD/jHlc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 5399,
		"path": "../public/assets/auth-CdF0ureV.js"
	},
	"/assets/auth-middleware-JDjVgB0Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14c-E5N3ct+04FLjw+DnBCmxYLSbRrU\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 332,
		"path": "../public/assets/auth-middleware-JDjVgB0Q.js"
	},
	"/assets/badge-jQkAgpYB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3ea-8HkcbLDwb7VI2rtUnSPzUfBK6Nc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 1002,
		"path": "../public/assets/badge-jQkAgpYB.js"
	},
	"/assets/banknote-CqlrMGyW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f5-XqCnbArJp78ZBdaMd7WOsoVl4ro\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 245,
		"path": "../public/assets/banknote-CqlrMGyW.js"
	},
	"/assets/cart-J8Xh9nTH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1088-D/cE132qrf5/+ULlwu7am2cv5sc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 4232,
		"path": "../public/assets/cart-J8Xh9nTH.js"
	},
	"/assets/button-CURwW64L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a98-zX3XJd1x6erT4c8jGNaGtRXFILY\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 35480,
		"path": "../public/assets/button-CURwW64L.js"
	},
	"/assets/categories-Cg1yEcma.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24d-RvouNhI0ZFSkS67CUBC88l5yZZM\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 589,
		"path": "../public/assets/categories-Cg1yEcma.js"
	},
	"/assets/check-BOsp28l1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7c-YgP4ldJnSjlU8quyLghfbWmlBvs\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 124,
		"path": "../public/assets/check-BOsp28l1.js"
	},
	"/assets/checkout-Cg6kM5hd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4307-fvTVeMbjHqaQ+oOTLFnlnWg3A+k\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 17159,
		"path": "../public/assets/checkout-Cg6kM5hd.js"
	},
	"/assets/chevron-down-C_MAQO3V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"80-GWyi0EoHYV5xrzGWwvdiLk1fBhc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 128,
		"path": "../public/assets/chevron-down-C_MAQO3V.js"
	},
	"/assets/chevron-right-fvjHyxIb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cf-gcN0pD7zwo4S5kcdLqpWKKWu6EE\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 207,
		"path": "../public/assets/chevron-right-fvjHyxIb.js"
	},
	"/assets/circle-check-OzZ5TJW_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b2-sgd8l/oaoD4Oc98CNxlO4XY2KZc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 178,
		"path": "../public/assets/circle-check-OzZ5TJW_.js"
	},
	"/assets/contact-CtvQhvIk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cb0-Q8g7zqNpUOhIn85Dnw5DgTLy6Ug\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 3248,
		"path": "../public/assets/contact-CtvQhvIk.js"
	},
	"/assets/createLucideIcon-D7v6yV3b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4cc-31/7ppnNHYeNxL4WI2xt2DitCRE\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 1228,
		"path": "../public/assets/createLucideIcon-D7v6yV3b.js"
	},
	"/assets/createServerFn-BtYQqWI3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b551-Dap0eGL8q8KdWk5g32TxEN95nuI\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 46417,
		"path": "../public/assets/createServerFn-BtYQqWI3.js"
	},
	"/assets/dist-B7A7utXm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e0b-V2SmStkYWBmIQWZK7B+N98m6tIw\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 7691,
		"path": "../public/assets/dist-B7A7utXm.js"
	},
	"/assets/dist-BeaOE_LZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a3-eHZ39a3xuMfp6ekatK7nf5cuqbo\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 419,
		"path": "../public/assets/dist-BeaOE_LZ.js"
	},
	"/assets/dist-BhMSDxxg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2219-3CF4HyTNNgU9Y3p/uhhUxtZWjQs\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 8729,
		"path": "../public/assets/dist-BhMSDxxg.js"
	},
	"/assets/dist-C_OHwNui.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112b-0J5tNYAZ+VAosHNZtW/MUe6Ty8I\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 4395,
		"path": "../public/assets/dist-C_OHwNui.js"
	},
	"/assets/dist-CtdkRW7K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"308-awl5dhL+7npZUnCHQS1md6N/J0U\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 776,
		"path": "../public/assets/dist-CtdkRW7K.js"
	},
	"/assets/dist-lVW8Zul1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35e-lh+K/b58Mmn6+qfborIVAALQh5M\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 862,
		"path": "../public/assets/dist-lVW8Zul1.js"
	},
	"/assets/folder-kanban-CATAZP75.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15d-Dp/R+TpbRgpaPfE5brSQUqh1ZFc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 349,
		"path": "../public/assets/folder-kanban-CATAZP75.js"
	},
	"/assets/format-CSRcSEuW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc-I4ktgF7xGmYnJAvADyX4kR/hJJE\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 220,
		"path": "../public/assets/format-CSRcSEuW.js"
	},
	"/assets/html2canvas-CA7kyov8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"30b46-1bD3NUT0o78L/KUDivNJ6s7fDy4\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 199494,
		"path": "../public/assets/html2canvas-CA7kyov8.js"
	},
	"/assets/inbox-BLa53s4V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1289-POgsgcnl1D7A3iiA74pMLYbKYuQ\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 4745,
		"path": "../public/assets/inbox-BLa53s4V.js"
	},
	"/assets/index.es-DRX-5_Dm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"25035-7TLV+7XRaXDXEMsrN7XUvF5oQVc\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 151605,
		"path": "../public/assets/index.es-DRX-5_Dm.js"
	},
	"/assets/input-BOwhaoUi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2b6-OegglJPc8NHCJjtubadRgZFKQZw\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 694,
		"path": "../public/assets/input-BOwhaoUi.js"
	},
	"/assets/invariant-CgFvOqN2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c2-OtvVxjJzKVqOT1XQL6Tnz3B8fGk\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 450,
		"path": "../public/assets/invariant-CgFvOqN2.js"
	},
	"/assets/invoice-editor-0Vk89na0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35fe-yqd0nZ79BuIcZtGwu/Q5Kfk6vXE\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 13822,
		"path": "../public/assets/invoice-editor-0Vk89na0.js"
	},
	"/assets/invoice-pdf-IdzhXgWe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"69b90-/LiOORTP0X2Di2uInsOO3TV970M\"",
		"mtime": "2026-12-18T09:01:45.470Z",
		"size": 433040,
		"path": "../public/assets/invoice-pdf-IdzhXgWe.js"
	},
	"/assets/invoices-DAmNtAK_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"982-XEqzOSijvJJgt3x9eGm6TGGt6UE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2434,
		"path": "../public/assets/invoices-DAmNtAK_.js"
	},
	"/assets/invoices-DgFWKaLr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1012-Zb1VT1hoJkHV3958n08BmC6eG64\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 4114,
		"path": "../public/assets/invoices-DgFWKaLr.js"
	},
	"/assets/invoices.functions-nU-NQbCk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4b2-xi/PFdMeEMnMtPiST3WGRLCKgbc\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 1202,
		"path": "../public/assets/invoices.functions-nU-NQbCk.js"
	},
	"/assets/index-Bn-VeQwx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b9ca-TMc2gLQgLBeq6qjH93lNHYfbkkQ\"",
		"mtime": "2026-12-18T09:01:45.467Z",
		"size": 637386,
		"path": "../public/assets/index-Bn-VeQwx.js"
	},
	"/assets/invoices.queries-C7pka8j7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"288-mQWzRHK70FGsDOX5GmD+FKGcwjI\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 648,
		"path": "../public/assets/invoices.queries-C7pka8j7.js"
	},
	"/assets/jsx-runtime-NZYk81nU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b3-E2cxOBZp5vJBrKGtXXATYgbVvjE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 435,
		"path": "../public/assets/jsx-runtime-NZYk81nU.js"
	},
	"/assets/landmark-HfRZEMRR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2da-bktkNjKVtUENsDhJoPaBMTqPq0E\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 730,
		"path": "../public/assets/landmark-HfRZEMRR.js"
	},
	"/assets/label-DCI6VQp7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2f6-i+l9cOq4HDiEwFD0QuMoyvPHvy4\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 758,
		"path": "../public/assets/label-DCI6VQp7.js"
	},
	"/assets/lazyRouteComponent-BiStAvcu.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"106e-GvMZFw0O4gA/oozZI8z/nsAy2oA\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 4206,
		"path": "../public/assets/lazyRouteComponent-BiStAvcu.js"
	},
	"/assets/link-CkbML-YM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2487-uO2cCVSwthRLivkJz3hmmirvf3U\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 9351,
		"path": "../public/assets/link-CkbML-YM.js"
	},
	"/assets/log-out-iCooxYU7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6-CLm7LTa4gIUzIxF1kdquIMPWw3I\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 230,
		"path": "../public/assets/log-out-iCooxYU7.js"
	},
	"/assets/matchContext-CAy_fqls.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c3-b3Oc2+vJ3YP0NrH5tL248wxbafQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 195,
		"path": "../public/assets/matchContext-CAy_fqls.js"
	},
	"/assets/minus-HX1UW9T0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"75-aNuRfHhDaqHokQJN2jOBtqYe2Uk\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 117,
		"path": "../public/assets/minus-HX1UW9T0.js"
	},
	"/assets/new-CYhiRemy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b4-+vRFiM5JYTEVyoV/xKeGMEhb6qw\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 436,
		"path": "../public/assets/new-CYhiRemy.js"
	},
	"/assets/page-hero-D6jgzHH3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271-03F+tE2bkfWOn2xtFQO/6vfxk4A\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 625,
		"path": "../public/assets/page-hero-D6jgzHH3.js"
	},
	"/assets/not-found-i5RsCZif.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"76-Trmr7GZIBZuvfg4uM18tBiRtOXg\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 118,
		"path": "../public/assets/not-found-i5RsCZif.js"
	},
	"/assets/plus-DJKO7yS-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"99-dZgsBGIC/PuFaBnXOMCOqswJnh0\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 153,
		"path": "../public/assets/plus-DJKO7yS-.js"
	},
	"/assets/preload-helper-Czpn1I53.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ac-sE+5KsaRXTMfwOfrOATQajMSGV4\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 1196,
		"path": "../public/assets/preload-helper-Czpn1I53.js"
	},
	"/assets/product-card-1ZSjDzjK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a70-KlzMcuJG1oAKM2iNx43MF+wH1KE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2672,
		"path": "../public/assets/product-card-1ZSjDzjK.js"
	},
	"/assets/projects-rTzqDFbq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e12-5Q6B5BzPr0oaMVe0lx6TI5iIlZA\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 3602,
		"path": "../public/assets/projects-rTzqDFbq.js"
	},
	"/assets/purify.es-VxsdpSna.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"773d-hjWQnTCCiu5IyEBUeKcKpMmR/jQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 30525,
		"path": "../public/assets/purify.es-VxsdpSna.js"
	},
	"/assets/quote-form-BvJoy6CZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ede-wIDxlSMrP6gI4hDaWxQl/QiWOUc\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 3806,
		"path": "../public/assets/quote-form-BvJoy6CZ.js"
	},
	"/assets/react-CuOmR4mE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ec4-T7dv7aMRGhBb3uFBi6H6ZN4JEY4\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 7876,
		"path": "../public/assets/react-CuOmR4mE.js"
	},
	"/assets/queryOptions-Dfvzj6n2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-swOrbCYhZ0gnyks4Amdj937R/Ts\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 38,
		"path": "../public/assets/queryOptions-Dfvzj6n2.js"
	},
	"/assets/react-dom-CDJYVsTY.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f38-0hDf9zxBFSjuQYCenSMTbBjk81M\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 3896,
		"path": "../public/assets/react-dom-CDJYVsTY.js"
	},
	"/assets/reset-password-CfvieOYF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"947-g87/0J3mOC2KUrIJ0J2HeBPycjE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2375,
		"path": "../public/assets/reset-password-CfvieOYF.js"
	},
	"/assets/record-editor-BTRemqEd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2026-czSRFebVTfqL8kUI7iGjJi39onE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 8230,
		"path": "../public/assets/record-editor-BTRemqEd.js"
	},
	"/assets/rolldown-runtime-hePW80VL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2cc-fA8td6k29UVF6JoPfhOPkceTK1M\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 716,
		"path": "../public/assets/rolldown-runtime-hePW80VL.js"
	},
	"/assets/route-Dazz9i7E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"48-PtYgNf/9pgms7+TVEl3Fvtht+9o\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 72,
		"path": "../public/assets/route-Dazz9i7E.js"
	},
	"/assets/route-eywh4Fnr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e9f-XOrbkU8qEVw3lEUxV2ZP5uSJXRo\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 3743,
		"path": "../public/assets/route-eywh4Fnr.js"
	},
	"/assets/routes-DhWrmgne.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5a6e-8ubhpVMA7b8uI/G3N9wTIqY5Ank\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 23150,
		"path": "../public/assets/routes-DhWrmgne.js"
	},
	"/assets/search-DCzM6X0V.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-1lRrDhctxEjikgrOQjTABZxB4wQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 174,
		"path": "../public/assets/search-DCzM6X0V.js"
	},
	"/assets/select-Bo1lrJBK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2ef-Qr+OTOiIMTnPMvJ5G2G9nMiO4m0\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 49903,
		"path": "../public/assets/select-Bo1lrJBK.js"
	},
	"/assets/shield-check-DA4ZU48-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"140-9Xk/rQvINyrteCXsactH5reCOLI\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 320,
		"path": "../public/assets/shield-check-DA4ZU48-.js"
	},
	"/assets/shop-DB8YW6A0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"112c-RLDveQI/wO8bsPXVbc3kMncymmo\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 4396,
		"path": "../public/assets/shop-DB8YW6A0.js"
	},
	"/assets/shop.functions-CMG47DsM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"24e-StCSZEGB/aK0vVJeOOAhn5GJghM\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 590,
		"path": "../public/assets/shop.functions-CMG47DsM.js"
	},
	"/assets/shop.queries-DQvFKSKc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"14e-MQ32mhMq4uz0/RGAzelCpug3+hQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 334,
		"path": "../public/assets/shop.queries-DQvFKSKc.js"
	},
	"/assets/size-my-system-DnRHjPSG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"31e9-vOxYtlWDK1cwmfrJlJICwjJar0k\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 12777,
		"path": "../public/assets/size-my-system-DnRHjPSG.js"
	},
	"/assets/sizing-C_bBlez_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a54-DxyHF/zcOx0b/OEV8jm1Jii5Sm0\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2644,
		"path": "../public/assets/sizing-C_bBlez_.js"
	},
	"/assets/smartphone-B7ut7VKF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c5-p0I4fj013X6SnMqCaulRdCR8p+s\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 197,
		"path": "../public/assets/smartphone-B7ut7VKF.js"
	},
	"/assets/solutions-pK--yzNp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"136f-8zx6yWSJrvgnyKNu1hQvqqPB8LI\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 4975,
		"path": "../public/assets/solutions-pK--yzNp.js"
	},
	"/assets/styles-eOfORyHq.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"16735-aFv62KsUTk41at37gfE472o5VZU\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 91957,
		"path": "../public/assets/styles-eOfORyHq.css"
	},
	"/assets/tabs-ElJJcKOx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e6e-WE7CU6jYrDW1Vz/IyEdWxWQRUZ0\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 3694,
		"path": "../public/assets/tabs-ElJJcKOx.js"
	},
	"/assets/textarea-BMRSgr8_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"250-YhXRHCwCvAIWW0i/jQ+auZg1/ec\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 592,
		"path": "../public/assets/textarea-BMRSgr8_.js"
	},
	"/assets/tracker-Dg-rwc5R.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7a1-WcNh8zt1gu/0ScPfSdO9xWwGbpo\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 1953,
		"path": "../public/assets/tracker-Dg-rwc5R.js"
	},
	"/assets/team-CAkjVujm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"125e-DidsVvrU/Pw1M2H+9SIY+PU52DI\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 4702,
		"path": "../public/assets/team-CAkjVujm.js"
	},
	"/assets/tracker.queries-C_CeJX60.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8b3-A/3SI44zE+AZHdINpIQY4P/rDKY\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2227,
		"path": "../public/assets/tracker.queries-C_CeJX60.js"
	},
	"/assets/trash-2-D8d-x_FF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"148-s8XKovjiakwLuZcXrTUKoltUVMQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 328,
		"path": "../public/assets/trash-2-D8d-x_FF.js"
	},
	"/assets/typeof-B5XbjTb1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10f-yPXEOGyFHb1Ws7OoWyWNEEBz4mQ\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 271,
		"path": "../public/assets/typeof-B5XbjTb1.js"
	},
	"/assets/tslib.es6-Tae09705.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42d-qJHuGuq51+EbLaebsBAkbj1JLbk\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 1069,
		"path": "../public/assets/tslib.es6-Tae09705.js"
	},
	"/assets/useBaseQuery-CF4TZcjs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f73-5CeF2s1yhQNIk9XrfBufBSjCMa4\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 8051,
		"path": "../public/assets/useBaseQuery-CF4TZcjs.js"
	},
	"/assets/types-DBJFH5zn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dc1a-D+CQBIVd6R3cPk/SRW22DYpUH4g\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 56346,
		"path": "../public/assets/types-DBJFH5zn.js"
	},
	"/assets/useNavigate-DWTbeVBF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"105-4Bsn7c4zkf+jValZTm9z8bJPeR4\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 261,
		"path": "../public/assets/useNavigate-DWTbeVBF.js"
	},
	"/assets/useRouter-Dyura1mk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b8-+kBOIv7ZMbvYRHXONZootghJb/c\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 184,
		"path": "../public/assets/useRouter-Dyura1mk.js"
	},
	"/assets/useSelector-DRM9lX9w.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"881-r7RGduzEvEfSO6Ja4f8SzdYK+GE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 2177,
		"path": "../public/assets/useSelector-DRM9lX9w.js"
	},
	"/assets/useServerFn-DceL_JjH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5-OHW4cJCYEYrCjG3b/rrxAgHnvuY\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 437,
		"path": "../public/assets/useServerFn-DceL_JjH.js"
	},
	"/assets/useSuspenseQuery-DVO4A4gR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ae-9HKi4IqiDSkGuj31FbnRceyBTmE\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 174,
		"path": "../public/assets/useSuspenseQuery-DVO4A4gR.js"
	},
	"/assets/wrench-Cg1pzd_Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"12f-hkPy9qHv5O7Ajuuzikh2Qc4Mr1Y\"",
		"mtime": "2026-12-18T09:01:45.471Z",
		"size": 303,
		"path": "../public/assets/wrench-Cg1pzd_Q.js"
	},
	"/images/hero.webp": {
		"type": "image/webp",
		"etag": "\"2311a-mPVsXgOSS9JfDePNOQXkFPbouEo\"",
		"mtime": "2026-12-18T09:01:46.539Z",
		"size": 143642,
		"path": "../public/images/hero.webp"
	},
	"/images/lomia-logo.png": {
		"type": "image/png",
		"etag": "\"6a0d-4XIqpglB+C/dEqX7ifFlNJk7Jew\"",
		"mtime": "2026-12-18T09:01:46.539Z",
		"size": 27149,
		"path": "../public/images/lomia-logo.png"
	},
	"/images/pump.webp": {
		"type": "image/webp",
		"etag": "\"3b6d4-M5JXCrwfyWIZAjiXnyMaXUZKrkc\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 243412,
		"path": "../public/images/pump.webp"
	},
	"/images/streetlight.webp": {
		"type": "image/webp",
		"etag": "\"1ceb8-cK4wbgAWV02t3ZPdciwiUbFNT3s\"",
		"mtime": "2026-12-18T09:01:46.539Z",
		"size": 118456,
		"path": "../public/images/streetlight.webp"
	},
	"/images/products/accessories.webp": {
		"type": "image/webp",
		"etag": "\"da62-ZbRXzxg7gZpGs2Yw7mAUZxoBUDA\"",
		"mtime": "2026-12-18T09:01:46.539Z",
		"size": 55906,
		"path": "../public/images/products/accessories.webp"
	},
	"/images/products/battery.webp": {
		"type": "image/webp",
		"etag": "\"1a22-5W3g/aHDOHGd8RqoODfx/zPpT98\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 6690,
		"path": "../public/images/products/battery.webp"
	},
	"/images/products/controller.webp": {
		"type": "image/webp",
		"etag": "\"c24e-guOADVAUih/qAjwSkbbED4XcKUA\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 49742,
		"path": "../public/images/products/controller.webp"
	},
	"/images/products/floodlight.webp": {
		"type": "image/webp",
		"etag": "\"118d2-m0gNBEIbHcEHHdV32sPPmLx1Sp4\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 71890,
		"path": "../public/images/products/floodlight.webp"
	},
	"/images/products/inverter.webp": {
		"type": "image/webp",
		"etag": "\"46be-S8T030xZUXf9JnN6Q6c/oLGHdEU\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 18110,
		"path": "../public/images/products/inverter.webp"
	},
	"/images/products/heatpump.webp": {
		"type": "image/webp",
		"etag": "\"1ff8-0wY7G3Yab1uBpFPLysIiBHyr01Y\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 8184,
		"path": "../public/images/products/heatpump.webp"
	},
	"/images/products/kit.webp": {
		"type": "image/webp",
		"etag": "\"b08c-BrTgcQkGoYMYT/de06C6HTu6cyQ\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 45196,
		"path": "../public/images/products/kit.webp"
	},
	"/images/products/leadacid.webp": {
		"type": "image/webp",
		"etag": "\"8b2a-Ep84XD2yl3QDOYTQyRw63Lj3SrA\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 35626,
		"path": "../public/images/products/leadacid.webp"
	},
	"/images/products/lithium12.webp": {
		"type": "image/webp",
		"etag": "\"52fc-v6OlRtlQ7m0cewbLc+24PohDE8o\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 21244,
		"path": "../public/images/products/lithium12.webp"
	},
	"/images/products/panel.webp": {
		"type": "image/webp",
		"etag": "\"6cce-7KyVRReVLUAyUBKr0+3/JDj+nTA\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 27854,
		"path": "../public/images/products/panel.webp"
	},
	"/images/products/water-heater.webp": {
		"type": "image/webp",
		"etag": "\"1cd16-v1FQ9FbTiFSZciC1Ma0UVAivIzU\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 118038,
		"path": "../public/images/products/water-heater.webp"
	},
	"/images/products/brands/deye-sun-5k-sg03lp1.webp": {
		"type": "image/webp",
		"etag": "\"40ba-w/gJu/u9CQJptZbFmORg2wvi1cU\"",
		"mtime": "2026-12-18T09:01:46.540Z",
		"size": 16570,
		"path": "../public/images/products/brands/deye-sun-5k-sg03lp1.webp"
	},
	"/images/products/brands/huawei-luna2000-5-s0.webp": {
		"type": "image/webp",
		"etag": "\"214a-v2W5aK4tdNt4BIhcI/mlEfxaM0s\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 8522,
		"path": "../public/images/products/brands/huawei-luna2000-5-s0.webp"
	},
	"/images/products/brands/ja-solar-jam72d40-mb.webp": {
		"type": "image/webp",
		"etag": "\"5842-WkGGQslutC5wnrYNRtd4dl2x1QQ\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 22594,
		"path": "../public/images/products/brands/ja-solar-jam72d40-mb.webp"
	},
	"/images/products/brands/huawei-sun2000-5ktl-l1.webp": {
		"type": "image/webp",
		"etag": "\"1b7c-lf/K/VAPh8T29p2DS6ZHYsvM2rE\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 7036,
		"path": "../public/images/products/brands/huawei-sun2000-5ktl-l1.webp"
	},
	"/images/products/brands/jinko-tiger-neo-585w.webp": {
		"type": "image/webp",
		"etag": "\"3f5a-xUhM7Txa7h6CaSEFO2DCuAhQW+4\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 16218,
		"path": "../public/images/products/brands/jinko-tiger-neo-585w.webp"
	},
	"/images/products/brands/swatten-sieb-l10k0-m.webp": {
		"type": "image/webp",
		"etag": "\"1c60-QPvj0YkjlIPuiS9bDxDjZvu6PfE\"",
		"mtime": "2026-12-18T09:01:46.541Z",
		"size": 7264,
		"path": "../public/images/products/brands/swatten-sieb-l10k0-m.webp"
	},
	"/images/products/brands/swatten-sih-5kw-sl.webp": {
		"type": "image/webp",
		"etag": "\"27f8-QUbnBLWQdnlcaKawK/VjkDTJ8po\"",
		"mtime": "2026-12-18T09:01:46.542Z",
		"size": 10232,
		"path": "../public/images/products/brands/swatten-sih-5kw-sl.webp"
	}
};
//#endregion
//#region #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_ohjSvc = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_ohjSvc
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
//#endregion
//#region #nitro/virtual/tracing
var tracingSrvxPlugins = [];
//#endregion
//#region node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
//#endregion
export { node_server_default as default };
