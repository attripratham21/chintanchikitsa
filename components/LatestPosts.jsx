"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { getPosts } from "@/lib/posts";
import { ytId, fmt } from "@/lib/util";
export const thumb = (p) => p.image || (ytId((p.videos || "").split("\n")[0]) ? `https://img.youtube.com/vi/${ytId((p.videos || "").split("\n")[0])}/hqdefault.jpg` : null);
export function PostCard({ p }) {
  const t = thumb(p);
  return <Link href={"/blog/view?id=" + p.id} className="post">{t && <img src={t} alt="" />}<div><small>{fmt(p.createdAt)}{p.videos?.trim() ? " · ▶ Video" : ""}</small><h3>{p.title}</h3><p>{p.excerpt}</p></div></Link>;
}
export default function LatestPosts({ limit = 3 }) {
  const [ps, setPs] = useState(null);
  useEffect(() => { getPosts().then((x) => setPs(x.slice(0, limit))).catch(() => setPs([])); }, [limit]);
  if (!ps || !ps.length) return null;
  return (
    <section className="band alt"><div className="wrap center">
      <h2 className="ttl">From the Journal</h2><p className="it">Reflections, videos and notes</p>
      <div className="posts" style={{ margin: "34px 0", textAlign: "left" }}>{ps.map((p) => <PostCard key={p.id} p={p} />)}</div>
      <Link className="lnk" href="/blog">All posts →</Link>
    </div></section>
  );
}
