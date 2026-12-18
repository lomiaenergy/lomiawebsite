import { o as __toESM } from "../_runtime.mjs";
import { x as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { t as Input } from "./input-Er213UM9.mjs";
import { t as Label } from "./label-BcfbTSLq.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/reset-password-DBc1Zysq.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ResetPassword() {
	const [valid, setValid] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [busy, setBusy] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!(new URLSearchParams(window.location.hash.slice(1)).get("type") === "recovery" || sessionStorage.getItem("lomia-password-recovery") === "true")) {
			setError("Open the password reset link from your email.");
			return;
		}
		supabase.auth.getUser().then(({ data, error }) => {
			setValid(Boolean(data.user) && !error);
			if (error) setError("This reset link has expired. Request a new one.");
		});
	}, []);
	async function submit(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		const password = String(f.get("password"));
		if (password !== String(f.get("confirm"))) {
			setError("The passwords do not match.");
			return;
		}
		setBusy(true);
		const { error } = await supabase.auth.updateUser({ password });
		if (error) setError(error.message);
		else {
			sessionStorage.removeItem("lomia-password-recovery");
			setError("");
			setSaved(true);
		}
		setBusy(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto max-w-md px-6 py-16",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/lomia-logo.png",
				alt: "Lomia Energy",
				className: "mb-10 h-12 w-auto"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-3xl font-bold",
				children: "Reset password"
			}),
			saved ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-success",
					children: "Your password has been updated."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					className: "mt-4",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/admin",
						children: "Open admin"
					})
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: submit,
				className: "mt-6 space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "new-password",
						children: "New password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "new-password",
						name: "password",
						type: "password",
						required: true,
						minLength: 8,
						autoComplete: "new-password"
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
						htmlFor: "confirm",
						children: "Confirm password"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
						id: "confirm",
						name: "confirm",
						type: "password",
						required: true,
						minLength: 8,
						autoComplete: "new-password"
					})] }),
					error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: error
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						disabled: !valid || busy,
						children: "Save password"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						asChild: true,
						variant: "link",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/auth",
							children: "Back to sign in"
						})
					})
				]
			})
		]
	});
}
//#endregion
export { ResetPassword as component };
