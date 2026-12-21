"use client";
import { useEffect, useState } from "react";
import { getPosts } from "@/lib/posts";
import { PostCard } from "@/components/LatestPosts";
export default function Blog() {
  const [ps, setPs] = useState(null);
  useEffect(() => { getPosts().then(setPs).catch(() => setPs([])); }, []);
  return <><section className="ph"><div className="wrap"><h1>Blog</h1><p className="it">Reflections, videos and notes</p></div></section>
    <section className="pg"><div className="wrap">{ps === null ? <p className="center it">Loading…</p> : ps.length ? <div className="posts">{ps.map((p) => <PostCard key={p.id} p={p} />)}</div> : <p className="center it">New writing is on its way.</p>}</div></section></>;
}
