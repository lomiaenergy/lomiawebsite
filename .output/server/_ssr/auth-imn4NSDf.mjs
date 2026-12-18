import { o as __toESM } from "../_runtime.mjs";
import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-imn4NSDf.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var StaffSessionContext = (0, import_react.createContext)({
	user: null,
	loading: true
});
function useStaffSession() {
	return (0, import_react.useContext)(StaffSessionContext);
}
var $$splitComponentImporter = () => import("./auth-fhHB64Zn.mjs");
var Route = createFileRoute("/auth")({
	staticData: { sitemap: false },
	validateSearch: (s) => s["denied"] === true || s["denied"] === "true" ? { denied: true } : {},
	head: () => ({ meta: [
		{ title: "Staff sign in | Lomia Energy" },
		{
			name: "description",
			content: "Authorised Lomia Energy staff access for installation and after-sales records."
		},
		{
			property: "og:title",
			content: "Lomia Energy staff sign in"
		},
		{
			property: "og:description",
			content: "Private staff access to Lomia Energy operations."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		},
		{
			name: "robots",
			content: "noindex,nofollow"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { StaffSessionContext as n, useStaffSession as r, Route as t };
