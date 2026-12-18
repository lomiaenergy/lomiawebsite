import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, n as useSuspenseQuery } from "../_libs/tanstack__react-query.mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as useServerFn } from "./useServerFn-CrZF2pjq.mjs";
import { t as Button } from "./button-DKiMqxdk.mjs";
import { f as trackerTeamQuery, i as inviteTrackerStaff, p as updateStaffName, r as identityQuery } from "./tracker.queries-Bftk5HAO.mjs";
import { t as Input } from "./input-Er213UM9.mjs";
import { a as UserPlus, g as Save } from "../_libs/lucide-react.mjs";
import { a as SelectValue, i as SelectTrigger, n as SelectContent, r as SelectItem, t as Select } from "./select-CXlevW1C.mjs";
import { t as Label } from "./label-BcfbTSLq.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/team-DGKvbzeK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function StaffTeam() {
	const { data: identity } = useSuspenseQuery(identityQuery());
	const { data: team } = useSuspenseQuery(trackerTeamQuery());
	const qc = useQueryClient();
	const invite = useServerFn(inviteTrackerStaff);
	const saveName = useServerFn(updateStaffName);
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [notice, setNotice] = (0, import_react.useState)("");
	const admin = identity.roles.includes("admin");
	async function name(e) {
		e.preventDefault();
		setBusy(true);
		try {
			await saveName({ data: { name: String(new FormData(e.currentTarget).get("name") ?? "") } });
			await qc.invalidateQueries({ queryKey: ["staff-identity"] });
			await qc.invalidateQueries({ queryKey: ["tracker", "team"] });
			toast.success("Staff name saved");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not save name");
		} finally {
			setBusy(false);
		}
	}
	async function authorise(e) {
		e.preventDefault();
		const f = new FormData(e.currentTarget);
		const role = f.get("role") === "admin" ? "admin" : "moderator";
		setBusy(true);
		setNotice("");
		try {
			await invite({ data: {
				email: String(f.get("email")),
				role
			} });
			await qc.invalidateQueries({ queryKey: ["tracker", "team"] });
			setNotice("Email authorised. Ask this staff member to open /admin and sign in or create an account using that email; no invitation email was sent.");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Could not authorise staff");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-3xl font-bold text-navy",
			children: "Staff access"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8 border-y py-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-lg font-bold",
					children: "Your staff profile"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: name,
					className: "mt-4 flex max-w-xl flex-wrap items-end gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-48 flex-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
							htmlFor: "staff-name",
							children: "Display name"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							id: "staff-name",
							name: "name",
							defaultValue: identity.displayName,
							required: true,
							minLength: 2,
							maxLength: 120,
							className: "mt-1.5"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						disabled: busy,
						type: "submit",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, {}), "Save name"]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 text-sm text-muted-foreground",
					children: ["Role: ", admin ? "Administrator" : "Technician"]
				})
			]
		}),
		admin && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-xl font-bold",
					children: "Authorise staff email"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: authorise,
					className: "mt-5 flex flex-wrap items-end gap-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-56 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "invite-email",
								children: "Staff email"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
								id: "invite-email",
								name: "email",
								type: "email",
								required: true,
								className: "mt-1.5"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "w-48",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
								htmlFor: "invite-role",
								children: "Role"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Select, {
								name: "role",
								defaultValue: "moderator",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectTrigger, {
									id: "invite-role",
									className: "mt-1.5",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectValue, {})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SelectContent, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "moderator",
									children: "Technician"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SelectItem, {
									value: "admin",
									children: "Administrator"
								})] })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							disabled: busy,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserPlus, {}), "Authorise email"]
						})
					]
				}),
				notice && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					role: "status",
					className: "mt-4 text-sm text-success",
					children: notice
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "mt-10",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-xl font-bold",
				children: "Authorised accounts"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 overflow-x-auto",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
					className: "w-full text-left text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", {
						className: "border-y bg-muted",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Email"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Staff name"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Role"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
								className: "p-3",
								children: "Access"
							})
						] })
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: team.invitations.map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", {
						className: "border-b",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: i.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: team.profiles.find((p) => p.id === i.claimed_by)?.display_name || "—"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: i.role === "admin" ? "Administrator" : "Technician"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								className: "p-3",
								children: i.claimed_at ? "Active" : "Awaiting verified sign-in"
							})
						]
					}, i.email)) })]
				})
			})]
		})] })
	] });
}
//#endregion
export { StaffTeam as component };
