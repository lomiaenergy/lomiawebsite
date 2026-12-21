import { queryOptions } from "@tanstack/react-query";
import { adminGetPost, adminListPosts, getPost, listPosts } from "./news.functions";

export const postsQuery = (limit?: number) =>
  queryOptions({ queryKey: ["posts", limit ?? "all"], queryFn: () => listPosts({ data: limit ? { limit } : {} }), staleTime: 2 * 60_000 });

export const postQuery = (slug: string) =>
  queryOptions({ queryKey: ["post", slug], queryFn: () => getPost({ data: { slug } }), staleTime: 2 * 60_000 });

export const adminPostsQuery = () => queryOptions({ queryKey: ["admin", "posts"], queryFn: () => adminListPosts() });
export const adminPostQuery = (id: string) => queryOptions({ queryKey: ["admin", "post", id], queryFn: () => adminGetPost({ data: { id } }) });
