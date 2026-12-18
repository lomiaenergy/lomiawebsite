import { v as lazyRouteComponent, y as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as PROJECT_STAGES } from "./tracker-QwBmRueL.mjs";
import { t as adminHead } from "./admin-head-DsyNEl6v.mjs";
import { d as trackerOverviewQuery, u as trackerListQuery } from "./tracker.queries-Bftk5HAO.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-BCgAf0Jk.js
var $$splitComponentImporter = () => import("./admin-CtRqsBNX.mjs");
var Route = createFileRoute("/_authenticated/admin/")({
	staticData: { sitemap: false },
	validateSearch: (s) => ({
		...Number(s["page"]) > 0 ? { page: Math.floor(Number(s["page"])) } : {},
		...typeof s["q"] === "string" ? { q: s["q"].slice(0, 160) } : {},
		...typeof s["stage"] === "string" && PROJECT_STAGES.some((v) => v === s["stage"]) ? { stage: s["stage"] } : {}
	}),
	loaderDeps: ({ search }) => ({
		page: search.page ?? 0,
		q: search.q ?? "",
		stage: search.stage ?? ""
	}),
	loader: ({ context, deps }) => Promise.all([context.queryClient.ensureQueryData(trackerListQuery(deps.page, deps.q, deps.stage)), context.queryClient.ensureQueryData(trackerOverviewQuery())]),
	head: () => adminHead("Installation projects", "Private Lomia Energy installation schedules, assessments and after-sales follow-ups."),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
