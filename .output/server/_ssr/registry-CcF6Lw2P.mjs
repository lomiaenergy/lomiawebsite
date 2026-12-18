import "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { b as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { t as Body } from "../_libs/react-email__body.mjs";
import { t as Container } from "../_libs/react-email__container.mjs";
import { t as Head } from "../_libs/react-email__head.mjs";
import { t as Heading } from "../_libs/react-email__heading.mjs";
import { t as Hr } from "../_libs/react-email__hr.mjs";
import { t as Html } from "../_libs/react-email__html.mjs";
import { t as Preview } from "../_libs/react-email__preview.mjs";
import { t as Section } from "../_libs/react-email__section.mjs";
import { t as Text } from "../_libs/react-email__text.mjs";
require_react();
var import_jsx_runtime = require_jsx_runtime();
var Row = ({ label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Text, {
	style: row,
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
			style: lbl,
			children: [label, ":"]
		}),
		" ",
		value || "—"
	]
});
var Email = ({ name, contact, location, projectType, details }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Html, {
	lang: "en",
	dir: "ltr",
	children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Head, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Preview, { children: ["New quote request from ", name || "a customer"] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Body, {
			style: main,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Container, {
				style: container,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: brand,
						children: "LOMIA ENERGY"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heading, {
						style: h1,
						children: "New quote request"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
						style: card,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Name",
								value: name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Phone / email",
								value: contact
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Location",
								value: location
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Row, {
								label: "Project type",
								value: projectType
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hr, { style: hr }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: lbl,
						children: "Details"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: body,
						children: details || "No details provided."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Text, {
						style: foot,
						children: "Sent from the quote form on lomiaenergy.com."
					})
				]
			})
		})
	]
});
var template = {
	component: Email,
	subject: (d) => `New quote request: ${d["name"] ?? "Customer"} — ${d["projectType"] ?? "Enquiry"}`,
	displayName: "Quote request (to Lomia)",
	to: "info@lomiaenergy.com",
	previewData: {
		name: "Jane Ekai",
		contact: "+254 700 000 000",
		location: "Lodwar, Turkana",
		projectType: "Home solar system",
		details: "Need power for lights, TV and a fridge."
	}
};
var main = {
	backgroundColor: "#ffffff",
	fontFamily: "Arial, sans-serif"
};
var container = {
	padding: "24px 28px",
	maxWidth: "560px"
};
var brand = {
	color: "#f28c18",
	fontWeight: 700,
	letterSpacing: "2px",
	fontSize: "12px"
};
var h1 = {
	color: "#13294b",
	fontSize: "22px",
	margin: "8px 0 16px"
};
var card = {
	backgroundColor: "#f5f7fa",
	borderRadius: "10px",
	padding: "12px 16px"
};
var row = {
	margin: "4px 0",
	fontSize: "14px",
	color: "#1f2937"
};
var lbl = {
	color: "#13294b",
	fontSize: "14px",
	fontWeight: 700
};
var body = {
	fontSize: "14px",
	color: "#1f2937",
	whiteSpace: "pre-wrap"
};
var hr = {
	borderColor: "#e5e7eb",
	margin: "20px 0"
};
var foot = {
	fontSize: "12px",
	color: "#6b7280",
	marginTop: "24px"
};
/**
* Template registry — maps template names to their React Email components.
* Import and register new templates here after creating them in this directory.
*
* Example:
*   import { template as welcomeTemplate } from './welcome'
*   // then add to TEMPLATES: 'welcome': welcomeTemplate
*/
var TEMPLATES = { "quote-request-notification": template };
//#endregion
export { TEMPLATES as t };
