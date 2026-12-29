import Link from "next/link";
import { range } from "@/lib/events";
import { eventImage } from "@/lib/site";
export default function EventCard({ e, old }) {
  const img = eventImage(e);
  return (
    <article className="xc" style={{ opacity: old ? 0.85 : 1 }}>
      {img && <img src={img} alt={e.title} loading="lazy" style={{ width: "100%", aspectRatio: "16/10", objectFit: "cover", marginBottom: 16 }} />}
      <p className="kick" style={{ margin: 0 }}>{range(e.date, e.endDate)}</p>
      <h3 style={{ marginTop: 6 }}>{e.title}</h3>
      {e.subtitle && <p className="it" style={{ margin: "0 0 10px" }}>{e.subtitle}</p>}
      {e.description && <p>{e.description}</p>}
      <p style={{ marginBottom: 0 }}>{old ? <Link className="lnk" href={"/events/" + e.id}>View details →</Link> : <Link className="btn" href={"/events/" + e.id}>View details →</Link>}</p>
    </article>
  );
}
