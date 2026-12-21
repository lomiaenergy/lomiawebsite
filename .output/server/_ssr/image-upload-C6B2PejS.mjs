import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Button } from "./button-DmaGYBg4.mjs";
import { N as LoaderCircle, R as ImagePlus, W as FileText, s as Trash2 } from "../_libs/lucide-react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as supabase } from "./client-deVudGDn.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/image-upload-C6B2PejS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var BUCKET = "site-media";
var MAX_EDGE = 1600;
/** Resize to at most 1600px on the long edge and re-encode as WebP in the browser. */
async function compressImage(file) {
	const bitmap = await createImageBitmap(file);
	const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
	const w = Math.max(1, Math.round(bitmap.width * scale));
	const h = Math.max(1, Math.round(bitmap.height * scale));
	const canvas = document.createElement("canvas");
	canvas.width = w;
	canvas.height = h;
	const ctx = canvas.getContext("2d");
	if (!ctx) throw new Error("Your browser could not process the image.");
	ctx.drawImage(bitmap, 0, 0, w, h);
	bitmap.close();
	const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/webp", .85));
	if (!blob) throw new Error("Your browser could not convert the image.");
	return blob;
}
function safeName(text) {
	return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "file";
}
async function uploadToSiteMedia(folder, name, body, ext) {
	const path = `${folder}/${safeName(name)}-${Date.now()}.${ext}`;
	const { error } = await supabase.storage.from(BUCKET).upload(path, body, {
		contentType: ext === "pdf" ? "application/pdf" : "image/webp",
		cacheControl: "31536000",
		upsert: false
	});
	if (error) {
		if (/row-level security|not authorized|policy/i.test(error.message)) throw new Error("You do not have permission to upload here. Products need an administrator account.");
		throw new Error(`Upload failed: ${error.message}`);
	}
	return supabase.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
}
function ImageUpload({ folder, name, value, onChange, label = "Image" }) {
	const input = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function pick(file) {
		if (!file) return;
		if (!/^image\/(png|jpe?g|webp|heic|gif)$/i.test(file.type)) {
			toast.error("Choose a JPG, PNG or WebP photo.");
			return;
		}
		if (file.size > 26214400) {
			toast.error("That photo is over 25 MB. Choose a smaller one.");
			return;
		}
		setBusy(true);
		try {
			const blob = await compressImage(file);
			onChange(await uploadToSiteMedia(folder, name || file.name, blob, "webp"));
			toast.success("Image uploaded. Remember to save.");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Upload failed.");
		} finally {
			setBusy(false);
			if (input.current) input.current.value = "";
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm font-medium",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 flex flex-wrap items-start gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex size-36 items-center justify-center overflow-hidden rounded-xl border bg-surface",
			children: value ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: value,
				alt: "",
				className: "size-full object-cover"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-8 text-muted-foreground" })
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					ref: input,
					type: "file",
					accept: "image/png,image/jpeg,image/webp,image/gif",
					className: "sr-only",
					onChange: (e) => pick(e.target.files?.[0])
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "outline",
					disabled: busy,
					onClick: () => input.current?.click(),
					children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, {}), value ? "Replace image" : "Upload image"]
				}),
				value && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					type: "button",
					variant: "ghost",
					size: "sm",
					disabled: busy,
					onClick: () => onChange(null),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), " Remove"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-xs text-xs text-muted-foreground",
					children: "Photos are resized and compressed automatically. Square or landscape images work best."
				})
			]
		})]
	})] });
}
function PdfUpload({ name, url, fileName, onChange }) {
	const input = (0, import_react.useRef)(null);
	const [busy, setBusy] = (0, import_react.useState)(false);
	async function pick(file) {
		if (!file) return;
		if (file.type !== "application/pdf") {
			toast.error("Attachments must be PDF files.");
			return;
		}
		if (file.size > 5242880) {
			toast.error("The PDF is over 5 MB. Compress it and try again.");
			return;
		}
		setBusy(true);
		try {
			onChange(await uploadToSiteMedia("news", name || file.name.replace(/\.pdf$/i, ""), file, "pdf"), file.name);
			toast.success("PDF uploaded. Remember to save.");
		} catch (err) {
			toast.error(err instanceof Error ? err.message : "Upload failed.");
		} finally {
			setBusy(false);
			if (input.current) input.current.value = "";
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "text-sm font-medium",
		children: "Attachment (optional PDF, up to 5 MB)"
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mt-2 flex flex-wrap items-center gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				ref: input,
				type: "file",
				accept: "application/pdf",
				className: "sr-only",
				onChange: (e) => pick(e.target.files?.[0])
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "outline",
				disabled: busy,
				onClick: () => input.current?.click(),
				children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, {}), url ? "Replace PDF" : "Upload PDF"]
			}),
			url && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: url,
				target: "_blank",
				rel: "noopener noreferrer",
				className: "max-w-[16rem] truncate text-sm text-navy underline",
				children: fileName || "Attachment"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
				type: "button",
				variant: "ghost",
				size: "sm",
				onClick: () => onChange(null, null),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, {}), " Remove"]
			})] })
		]
	})] });
}
//#endregion
export { PdfUpload as n, ImageUpload as t };
