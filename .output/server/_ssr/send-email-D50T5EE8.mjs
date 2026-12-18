import { o as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { t as render } from "../_libs/@react-email/render+[...].mjs";
import { t as TEMPLATES } from "./registry-CcF6Lw2P.mjs";
import { t as nodemailer } from "../_libs/nodemailer.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/send-email-D50T5EE8.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var SITE_NAME = "Lomia Energy limited";
var transporter;
function getTransporter() {
	if (transporter) return transporter;
	const host = process.env["SMTP_HOST"];
	const user = process.env["SMTP_USER"];
	const pass = process.env["SMTP_PASS"];
	if (!host || !user || !pass) throw new Error("SMTP is not configured: set SMTP_HOST, SMTP_USER and SMTP_PASS");
	const port = Number(process.env["SMTP_PORT"] ?? 465);
	transporter = nodemailer.createTransport({
		host,
		port,
		secure: port === 465,
		auth: {
			user,
			pass
		}
	});
	return transporter;
}
/** Renders a registered template and sends it through the configured SMTP mailbox. */
async function sendTemplateEmail(templateName, to, options = {}) {
	const template = TEMPLATES[templateName];
	if (!template) throw new Error(`Template '${templateName}' not found. Available: ${Object.keys(TEMPLATES).join(", ")}`);
	const recipient = template.to || to;
	if (!recipient) throw new Error("Recipient is required (the template defines no fixed recipient)");
	const templateData = options.templateData ?? {};
	const element = import_react.createElement(template.component, templateData);
	const html = await render(element);
	const text = await render(element, { plainText: true });
	const subject = typeof template.subject === "function" ? template.subject(templateData) : template.subject;
	const fromAddress = process.env["MAIL_FROM"] ?? process.env["SMTP_USER"];
	await getTransporter().sendMail({
		from: {
			name: SITE_NAME,
			address: fromAddress
		},
		to: recipient,
		subject,
		html,
		text,
		...options.replyTo ? { replyTo: options.replyTo } : {}
	});
	return { sent: true };
}
//#endregion
export { sendTemplateEmail };
