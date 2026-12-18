import { o as __toESM } from "../_runtime.mjs";
import { S as useNavigate } from "../_libs/@tanstack/react-router+[...].mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient } from "../_libs/tanstack__react-query.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { t as Input } from "./input-Er213UM9.mjs";
import { A as LockKeyhole, O as LogOut } from "../_libs/lucide-react.mjs";
import { t as Label } from "./label-BcfbTSLq.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
import { r as useStaffSession, t as Route } from "./auth-imn4NSDf.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/auth-fhHB64Zn.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StaffAuth() {
	const { denied } = Route.useSearch();
	const { user, loading } = useStaffSession();
	const navigate = useNavigate();
	const qc = useQueryClient();
	const [mode, setMode] = (0, import_react.useState)("login");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [message, setMessage] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		if (!loading && user && !denied) navigate({
			to: "/admin",
			replace: true
		});
	}, [
		user,
		loading,
		denied,
		navigate
	]);
	async function submit(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		setBusy(true);
		setError("");
		setMessage("");
		const email = String(f.get("email") ?? "");
		const password = String(f.get("password") ?? "");
		try {
			if (mode === "reset") {
				const result = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
				if (result.error) throw result.error;
				setMessage("Check your email for the password reset link.");
			} else if (mode === "signup") {
				const result = await supabase.auth.signUp({
					email,
					password,
					options: {
						emailRedirectTo: `${window.location.origin}/auth`,
						data: { full_name: String(f.get("name") ?? "") }
					}
				});
				if (result.error) throw result.error;
				setMessage("Check your email to confirm your account. Staff access requires an authorised email.");
			} else {
				const result = await supabase.auth.signInWithPassword({
					email,
					password
				});
				if (result.error) throw result.error;
				await navigate({
					to: "/admin",
					replace: true
				});
			}
		} catch (err) {
			setError(err instanceof Error ? err.message : "Sign in failed. Please try again.");
		} finally {
			setBusy(false);
		}
	}
	async function oauth(provider) {
		setBusy(true);
		setError("");
		try {
			const { error } = await supabase.auth.signInWithOAuth({
				provider,
				options: { redirectTo: `${window.location.origin}/auth` }
			});
			if (error) setError(error.message);
		} catch {
			setError("Could not open sign in. Please try again.");
		} finally {
			setBusy(false);
		}
	}
	async function signOut() {
		await qc.cancelQueries();
		qc.clear();
		await supabase.auth.signOut();
		await navigate({
			to: "/auth",
			search: {},
			replace: true
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-h-screen flex-col bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "border-b bg-card px-6 py-5",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/lomia-logo.png",
				alt: "Lomia Energy",
				className: "h-12 w-auto"
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			className: "mx-auto w-full max-w-md px-6 py-16",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LockKeyhole, { className: "mb-5 size-8 text-sun" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-3xl font-bold text-navy",
					children: "Lomia Energy staff"
				}),
				user && denied ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 space-y-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "text-sm text-muted-foreground",
						children: "This account does not have staff access. Sign in with an authorised email or ask your administrator to add it."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: signOut,
						variant: "outline",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LogOut, {}), "Sign out"]
					})]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: mode === "login" ? "default" : "ghost",
							onClick: () => {
								setMode("login");
								setMessage("");
								setError("");
							},
							children: "Sign in"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: mode === "signup" ? "default" : "ghost",
							onClick: () => {
								setMode("signup");
								setMessage("");
								setError("");
							},
							children: "Create staff account"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: submit,
						className: "mt-6 space-y-4",
						children: [
							mode === "signup" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "name",
								children: "Staff name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "name",
								name: "name",
								required: true,
								maxLength: 120,
								autoComplete: "name",
								className: "mt-1.5"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "email",
								children: "Email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "email",
								name: "email",
								type: "email",
								required: true,
								autoComplete: "email",
								className: "mt-1.5"
							})] }),
							mode !== "reset" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "password",
								children: "Password"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "password",
								name: "password",
								type: "password",
								required: true,
								minLength: 8,
								autoComplete: mode === "signup" ? "new-password" : "current-password",
								className: "mt-1.5"
							})] }),
							error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "alert",
								className: "text-sm text-destructive",
								children: error
							}),
							message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								role: "status",
								className: "text-sm text-success",
								children: message
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: busy || loading,
								className: "w-full",
								children: busy ? "Please wait…" : mode === "signup" ? "Create account" : mode === "reset" ? "Send reset link" : "Sign in"
							})
						]
					}),
					mode === "login" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "link",
						onClick: () => setMode("reset"),
						className: "mt-2 px-0",
						children: "Forgot password?"
					}),
					mode !== "reset" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 space-y-3 border-t pt-6",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							variant: "outline",
							className: "google-sign-in w-full",
							disabled: busy,
							onClick: () => oauth("google"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								"aria-hidden": "true",
								width: "18",
								height: "18",
								viewBox: "0 0 24 24",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "#4285F4",
										d: "M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "#34A853",
										d: "M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "#FBBC05",
										d: "M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										fill: "#EA4335",
										d: "M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
									})
								]
							}), "Continue with Google"]
						})
					})
				] })
			]
		})]
	});
}
//#endregion
export { StaffAuth as component };
