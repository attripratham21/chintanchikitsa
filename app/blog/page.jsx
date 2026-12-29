import { allPosts } from "@/lib/server-posts";
import PostCard from "@/components/PostCard";
import JsonLd from "@/components/JsonLd";
import { meta, SITE, NAME, iso } from "@/lib/site";
export const revalidate = 60;
export const metadata = meta({ title: "Blog — Reflections on Patterns, Relationships and Self-Understanding", description: "Reflections, videos and notes from Deepalli Sharma on the patterns we carry, family and relationships, the body and breath, and understanding ourselves.", path: "/blog" });
export default async function Blog() {
  const ps = await allPosts();
  const ld = { "@context": "https://schema.org", "@type": "Blog", name: `${NAME} Blog`, url: SITE + "/blog", inLanguage: "en", publisher: { "@type": "Organization", name: NAME }, blogPost: ps.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE}/blog/${p.id}`, datePublished: iso(p.createdAt) })) };
  return <>
    <JsonLd data={ld} />
    <section className="ph"><div className="wrap"><h1>Blog</h1><p className="it">Reflections, videos and notes</p></div></section>
    <section className="pg"><div className="wrap">{ps.length ? <div className="posts">{ps.map((p) => <PostCard key={p.id} p={p} />)}</div> : <p className="center it">New writing is on its way.</p>}</div></section>
  </>;
}
