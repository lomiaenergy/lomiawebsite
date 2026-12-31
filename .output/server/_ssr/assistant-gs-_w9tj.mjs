import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { t as Markdown } from "./markdown-GJbIWhxe.mjs";
import { t as Textarea } from "./textarea-Daf0moRg.mjs";
import { J as FileText, L as LoaderCircle, _ as SendHorizontal, b as RotateCcw, d as Sparkles, u as Square } from "../_libs/lucide-react.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
import { n as toast } from "../_libs/sonner.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/assistant-gs-_w9tj.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var STARTERS = [
	"Draft a proposal for a 60 kWp hybrid solar system with battery for a school in Baringo.",
	"Size a solar and battery system for a hotel in Lodwar using 180 kWh per day and a 35 kW peak load.",
	"Which Huawei or Growatt inverters do we stock, and at what price?",
	"Write a proposal for a petrol station in Karen with Sharia-compliant financing, without naming financing partners."
];
function downloadFile(file) {
	const bytes = Uint8Array.from(atob(file.base64), (c) => c.charCodeAt(0));
	const blob = new Blob([bytes], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = file.name;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e4);
}
function Assistant() {
	const [messages, setMessages] = (0, import_react.useState)([]);
	const [input, setInput] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [status, setStatus] = (0, import_react.useState)("");
	const abortRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		endRef.current?.scrollIntoView({
			behavior: "smooth",
			block: "end"
		});
	}, [messages, status]);
	function patchLast(fn) {
		setMessages((prev) => prev.map((m, i) => i === prev.length - 1 ? fn(m) : m));
	}
	async function send(text) {
		const content = text.trim();
		if (!content || busy) return;
		const history = [...messages, {
			role: "user",
			content
		}];
		setMessages([...history, {
			role: "assistant",
			content: ""
		}]);
		setInput("");
		setBusy(true);
		setStatus("Thinking…");
		const controller = new AbortController();
		abortRef.current = controller;
		try {
			const { data } = await supabase.auth.getSession();
			const token = data.session?.access_token;
			if (!token) throw new Error("Your session has expired. Please sign in again.");
			const res = await fetch("/api/assistant", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${token}`
				},
				signal: controller.signal,
				body: JSON.stringify({ messages: history.map((m) => ({
					role: m.role,
					content: m.content + (m.files?.length ? `\n\n[Word file created: ${m.files.map((f) => f.name).join(", ")}]` : "") || "(no text)"
				})) })
			});
			if (!res.ok || !res.body) {
				const err = await res.json().catch(() => null);
				throw new Error(err?.error ?? "The assistant could not be reached.");
			}
			const reader = res.body.getReader();
			const decoder = new TextDecoder();
			let buffer = "";
			for (;;) {
				const { value, done } = await reader.read();
				if (done) break;
				buffer += decoder.decode(value, { stream: true });
				let nl;
				while ((nl = buffer.indexOf("\n")) >= 0) {
					const line = buffer.slice(0, nl).trim();
					buffer = buffer.slice(nl + 1);
					if (!line) continue;
					let ev;
					try {
						ev = JSON.parse(line);
					} catch {
						continue;
					}
					if (ev.type === "text" && ev.text) {
						setStatus("");
						patchLast((m) => ({
							...m,
							content: m.content + ev.text
						}));
					} else if (ev.type === "status" && ev.text) setStatus(ev.text);
					else if (ev.type === "file" && ev.name && ev.base64) {
						const file = {
							name: ev.name,
							base64: ev.base64
						};
						patchLast((m) => ({
							...m,
							files: [...m.files ?? [], file]
						}));
					} else if (ev.type === "error") patchLast((m) => ({
						...m,
						content: m.content + (m.content ? "\n\n" : "") + `⚠️ ${ev.text ?? "Something went wrong."}`
					}));
				}
			}
		} catch (err) {
			if (err.name !== "AbortError") {
				const msg = err instanceof Error ? err.message : "Something went wrong.";
				patchLast((m) => ({
					...m,
					content: m.content || `⚠️ ${msg}`
				}));
				toast.error(msg);
			}
		} finally {
			setBusy(false);
			setStatus("");
			abortRef.current = null;
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto flex h-[calc(100vh-9rem)] min-h-[28rem] max-w-4xl flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "flex items-center gap-2 text-3xl font-bold text-navy",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "size-6 text-sun" }), " Proposal assistant"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: "Size a system, check catalogue prices and produce a Word proposal in Lomia format."
				})] }), messages.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					disabled: busy,
					onClick: () => setMessages([]),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, {}), " New chat"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex-1 space-y-4 overflow-y-auto rounded-2xl border bg-card p-4 md:p-6",
				"aria-live": "polite",
				children: [
					messages.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "py-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-semibold text-navy",
								children: "What are we proposing today?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: "Tell me the client, the location and either the electricity bill or the loads. I will ask for anything missing."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-5 grid gap-2 sm:grid-cols-2",
								children: STARTERS.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => send(s),
									className: "rounded-xl border bg-surface p-3 text-left text-sm transition-colors hover:border-navy hover:bg-navy-soft",
									children: s
								}, s))
							})
						]
					}),
					messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: m.role === "user" ? "flex justify-end" : "flex justify-start",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: m.role === "user" ? "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-navy px-4 py-2.5 text-sm text-navy-foreground" : "max-w-[95%] rounded-2xl rounded-bl-sm border bg-background px-4 py-3 text-sm",
							children: m.role === "user" ? m.content : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
								m.content ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Markdown, { children: m.content }) : busy && i === messages.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-muted-foreground",
									children: status || "Thinking…"
								}) : null,
								m.files?.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "sun",
									size: "sm",
									className: "mt-3 block h-auto whitespace-normal text-left",
									onClick: () => downloadFile(f),
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "mr-1 inline size-4" }),
										" Download ",
										f.name
									]
								}, f.name)),
								busy && i === messages.length - 1 && m.content && status && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 flex items-center gap-2 text-xs text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3 animate-spin" }),
										" ",
										status
									]
								})
							] })
						})
					}, i)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { ref: endRef })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				className: "mt-3 flex items-end gap-2",
				onSubmit: (e) => {
					e.preventDefault();
					send(input);
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
					value: input,
					onChange: (e) => setInput(e.target.value),
					onKeyDown: (e) => {
						if (e.key === "Enter" && !e.shiftKey) {
							e.preventDefault();
							send(input);
						}
					},
					rows: 2,
					maxLength: 2e4,
					placeholder: "Describe the project, paste a bill or site notes… (Enter to send, Shift+Enter for a new line)",
					"aria-label": "Message to the proposal assistant",
					className: "min-h-[3.5rem] resize-none"
				}), busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "button",
					variant: "outline",
					size: "icon",
					"aria-label": "Stop",
					onClick: () => abortRef.current?.abort(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, {})
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					type: "submit",
					variant: "navy",
					size: "icon",
					"aria-label": "Send",
					disabled: !input.trim(),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SendHorizontal, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: "AI drafts can contain mistakes. Check sizes, prices and terms before sending a proposal to a client. Chats are not saved."
			})
		]
	});
}
//#endregion
export { Assistant as component };
