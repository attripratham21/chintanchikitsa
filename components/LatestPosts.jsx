import Link from "next/link";
import { allPosts } from "@/lib/server-posts";
import PostCard from "./PostCard";
export default async function LatestPosts({ limit = 3 }) {
  const ps = (await allPosts()).slice(0, limit);
  if (!ps.length) return null;
  return (
    <section className="band alt"><div className="wrap center">
      <h2 className="ttl">From the Journal</h2><p className="it">Reflections, videos and notes</p>
      <div className="posts" style={{ margin: "34px 0", textAlign: "left" }}>{ps.map((p) => <PostCard key={p.id} p={p} />)}</div>
      <Link className="lnk" href="/blog">All posts →</Link>
    </div></section>
  );
}
