import { SITE } from "@/lib/site";
import { allPosts } from "@/lib/server-posts";
import { allEvents } from "@/lib/server-events";
export const revalidate = 3600;
export default async function sitemap() {
  const pages = ["/", "/what-we-do", "/about", "/events", "/blog", "/inquire"].map((p) => ({ url: SITE + p }));
  const posts = (await allPosts()).map((p) => ({ url: `${SITE}/blog/${p.id}`, lastModified: new Date(p.updatedAt || p.createdAt || Date.now()) }));
  const events = (await allEvents()).map((e) => ({ url: `${SITE}/events/${e.id}` }));
  return [...pages, ...events, ...posts];
}
