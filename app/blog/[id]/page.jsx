import Link from "next/link";
import { notFound } from "next/navigation";
import { allPosts, onePost } from "@/lib/server-posts";
import JsonLd from "@/components/JsonLd";
import { meta, postImage, postDesc, articleLd, iso } from "@/lib/site";
import { ytId, fmt } from "@/lib/util";
export const revalidate = 60;
export async function generateStaticParams() { return (await allPosts()).map((p) => ({ id: p.id })); }
export async function generateMetadata({ params }) {
  const p = await onePost(params.id);
  if (!p) return { title: "Post not found", robots: { index: false } };
  return meta({ title: p.title, description: postDesc(p), path: `/blog/${p.id}`, image: postImage(p) || undefined, type: "article", published: iso(p.createdAt), modified: iso(p.updatedAt || p.createdAt) });
}
export default async function Post({ params }) {
  const p = await onePost(params.id);
  if (!p) notFound();
  const vids = (p.videos || "").split("\n").map(ytId).filter(Boolean);
  const img = postImage(p);
  return <>
    <JsonLd data={articleLd(p)} />
    <article className="pg" style={{ paddingTop: 60 }}><div className="wrap n">
      <p className="kick">{fmt(p.createdAt)}</p><h1>{p.title}</h1>{p.byline && <p className="it">{p.byline}</p>}
      {img && <img src={img} alt={p.title} style={{ width: "100%" }} />}
      {(p.content || "").split(/\n\s*\n/).map((t, i) => t.startsWith("## ") ? <h2 key={i} style={{ marginTop: "1.6em" }}>{t.slice(3)}</h2> : <p key={i}>{t}</p>)}
      {vids.map((v) => <iframe key={v} className="vid" src={"https://www.youtube-nocookie.com/embed/" + v} allowFullScreen title="Video" loading="lazy" />)}
      {p.footer && <div className="center" style={{ margin: "50px 0 20px", borderTop: "1px solid #dccfb4", paddingTop: 36 }}><p className="kick">CHINTAN.CHIKITSA</p><p className="it">Understand the Unseen. Heal the Root.</p><p className="sig" style={{ marginBottom: 0 }}>Deepalli Sharma</p><p className="sig2">Founder, Chintan.Chikitsa</p><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div>}
      <p><Link className="lnk" href="/blog">← All posts</Link></p>
    </div></article>
  </>;
}
