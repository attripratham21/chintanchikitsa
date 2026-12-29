import Link from "next/link";
import { fmt } from "@/lib/util";
import { postImage } from "@/lib/site";
export default function PostCard({ p }) {
  const t = postImage(p);
  return <Link href={"/blog/" + p.id} className="post">{t && <img src={t} alt="" loading="lazy" />}<div><small>{fmt(p.createdAt)}{p.videos?.trim() ? " · ▶ Video" : ""}</small><h3>{p.title}</h3><p>{p.excerpt}</p></div></Link>;
}
