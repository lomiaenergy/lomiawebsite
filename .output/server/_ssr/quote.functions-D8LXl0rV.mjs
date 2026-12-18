import { l as createServerFn } from "./createServerFn-DDDJMFWM.mjs";
import { c as stringType, l as unknownType, o as objectType, s as recordType } from "../_libs/zod.mjs";
import { t as createServerRpc } from "./createServerRpc-CxD4EZ5P.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quote.functions-D8LXl0rV.js
var quoteInput = objectType({
	name: stringType().trim().min(2).max(120),
	contact: stringType().trim().min(6).max(160),
	location: stringType().trim().max(160).nullable(),
	project_type: stringType().trim().max(80),
	details: stringType().trim().max(4e3).nullable(),
	sizing: recordType(stringType(), unknownType()).nullable()
});
var submitQuote_createServerFn_handler = createServerRpc({
	id: "60062e2e1da715b287ee3b85d90a0b818fbcaf203e1407fd214837f62a1e842b",
	name: "submitQuote",
	filename: "src/lib/quote.functions.ts"
}, (opts) => submitQuote.__executeServer(opts));
var submitQuote = createServerFn({ method: "POST" }).inputValidator((input) => quoteInput.parse(input)).handler(submitQuote_createServerFn_handler, async ({ data }) => {
	const { supabaseAdmin } = await import("./client.server-KzwUIAkW.mjs");
	const { data: row, error } = await supabaseAdmin.from("quote_requests").insert({
		...data,
		sizing: data.sizing
	}).select("id").single();
	if (error || !row) throw new Error("Could not save your request.");
	try {
		const { sendTemplateEmail } = await import("./send-email-D50T5EE8.mjs");
		await sendTemplateEmail("quote-request-notification", "info@lomiaenergy.com", {
			templateData: {
				name: data.name,
				contact: data.contact,
				location: data.location,
				projectType: data.project_type,
				details: data.details
			},
			idempotencyKey: `quote-notify-${row.id}`
		});
	} catch (e) {
		console.error("Quote notification email failed", e);
	}
	return { id: row.id };
});
//#endregion
export { submitQuote_createServerFn_handler };
