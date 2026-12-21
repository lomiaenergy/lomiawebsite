import { Zt as notFound, v as lazyRouteComponent, y as createFileRoute } from "./_libs/@tanstack/react-router+[...].mjs";
import { a as postQuery, o as postsQuery } from "./_ssr/news.queries-BStJR2Gl.mjs";
import { n as SITE } from "./_ssr/site-ChaiOfH9.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_slug-C9-UQRi8.js
var $$splitComponentImporter = () => import("./_slug-DSdLuVcZ.mjs");
var $$splitNotFoundComponentImporter = () => import("./_slug-C5PyTw1r.mjs");
var Route = createFileRoute("/news/$slug")({
	staticData: { sitemap: true },
	loader: async ({ context, params }) => {
		const post = await context.queryClient.ensureQueryData(postQuery(params.slug));
		if (!post) throw notFound();
		await context.queryClient.ensureQueryData(postsQuery());
		return {
			title: post.title,
			excerpt: post.excerpt,
			image: post.cover_image_url,
			slug: post.slug,
			published: post.published_at
		};
	},
	head: ({ loaderData }) => ({
		meta: loaderData ? [
			{ title: `${loaderData.title} | Lomia Energy` },
			{
				name: "description",
				content: loaderData.excerpt
			},
			{
				property: "og:title",
				content: loaderData.title
			},
			{
				property: "og:description",
				content: loaderData.excerpt
			},
			{
				property: "og:type",
				content: "article"
			},
			...loaderData.published ? [{
				property: "article:published_time",
				content: loaderData.published
			}] : [],
			...loaderData.image ? [{
				property: "og:image",
				content: loaderData.image
			}] : [],
			{
				name: "twitter:card",
				content: loaderData.image ? "summary_large_image" : "summary"
			}
		] : [{ title: "Article not found | Lomia Energy" }, {
			name: "robots",
			content: "noindex"
		}],
		links: loaderData ? [{
			rel: "canonical",
			href: `${SITE.url}/news/${loaderData.slug}`
		}] : []
	}),
	notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
