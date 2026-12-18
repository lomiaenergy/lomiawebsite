//#region node_modules/.nitro/vite/services/ssr/assets/admin-head-DsyNEl6v.js
function adminHead(title, description) {
	return { meta: [
		{ title: `${title} | Lomia Energy admin` },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: `${title} — Lomia Energy operations`
		},
		{
			property: "og:description",
			content: description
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
	] };
}
//#endregion
export { adminHead as t };
