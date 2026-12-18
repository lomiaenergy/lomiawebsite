import { b as require_jsx_runtime } from "./_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./_ssr/button-DKiMqxdk.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_token-QEJmWmfo.js
var import_jsx_runtime = require_jsx_runtime();
var SplitErrorComponent = ({ error, reset }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
	className: "container-site py-16",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-2xl font-bold text-navy",
			children: "Payment unavailable"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3",
			children: error instanceof Error ? error.message : "Please try again later."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			className: "mt-4",
			onClick: reset,
			children: "Try again"
		})
	]
});
//#endregion
export { SplitErrorComponent as errorComponent };
