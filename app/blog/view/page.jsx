"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getPost } from "@/lib/posts";
import { ytId, fmt } from "@/lib/util";
function View() {
  const id = useSearchParams().get("id"); const [p, setP] = useState(undefined);
  useEffect(() => { if (id) getPost(id).then(setP); else setP(null); }, [id]);
  if (p === undefined) return <p className="center it" style={{ padding: 80 }}>Loading…</p>;
  if (!p) return <p className="center" style={{ padding: 80 }}>Post not found. <Link className="lnk" href="/blog">Back to blog</Link></p>;
  const vids = (p.videos || "").split("\n").map(ytId).filter(Boolean);
  return <section className="pg" style={{ paddingTop: 60 }}><div className="wrap n">
    <p className="kick">{fmt(p.createdAt)}</p><h1>{p.title}</h1>{p.byline && <p className="it">{p.byline}</p>}
    {p.image && <img src={p.image} alt="" style={{ width: "100%" }} />}
    {(p.content || "").split(/\n\s*\n/).map((t, i) => t.startsWith("## ") ? <h2 key={i} style={{ marginTop: "1.6em" }}>{t.slice(3)}</h2> : <p key={i}>{t}</p>)}
    {vids.map((v) => <iframe key={v} className="vid" src={"https://www.youtube-nocookie.com/embed/" + v} allowFullScreen title="Video" />)}
    {p.footer && <div className="center" style={{ margin: "50px 0 20px", borderTop: "1px solid #dccfb4", paddingTop: 36 }}><p className="kick">CHINTAN.CHIKITSA</p><p className="it">Understand the Unseen. Heal the Root.</p><p className="sig" style={{ marginBottom: 0 }}>Deepalli Sharma</p><p className="sig2">Founder, Chintan.Chikitsa</p><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div>}
    <p><Link className="lnk" href="/blog">← All posts</Link></p>
  </div></section>;
}
export default function Page() { return <Suspense fallback={null}><View /></Suspense>; }
