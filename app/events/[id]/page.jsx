import Link from "next/link";
import { notFound } from "next/navigation";
import { allEvents, oneEvent } from "@/lib/server-events";
import { range, isPast } from "@/lib/events";
import { meta, eventImage, eventLd } from "@/lib/site";
import Reach from "@/components/Reach";
import JsonLd from "@/components/JsonLd";
import RichText from "@/components/RichText";
export const revalidate = 60;
export async function generateStaticParams() { return (await allEvents()).map((e) => ({ id: e.id })); }
export async function generateMetadata({ params }) {
  const e = await oneEvent(params.id);
  if (!e) return { title: "Event not found", robots: { index: false } };
  return meta({ title: e.title, description: e.description || e.subtitle || e.title, path: `/events/${e.id}`, image: eventImage(e) || undefined });
}
export default async function EventPage({ params }) {
  const e = await oneEvent(params.id);
  if (!e) notFound();
  const when = range(e.date, e.endDate);
  const facts = [["Dates", when], e.time && ["Time", e.time], e.place && ["Place", e.place], ...(e.details || "").split("\n").filter((l) => l.includes(":")).map((l) => [l.split(":")[0].trim(), l.slice(l.indexOf(":") + 1).trim()])].filter(Boolean);
  const cta = e.ctaLabel || "Register Your Interest";
  const msg = `Hello, I would like to ${cta.toLowerCase()} for: ${e.title} (${when}).\n\nName:\nCountry / time zone:`;
  const reach = <Reach label={cta} subject={`${cta}: ${e.title}`} message={msg} link={e.link} />;
  const img = eventImage(e);
  return <>
    <JsonLd data={eventLd(e)} />
    <section className="ph"><div className="wrap n"><p className="kick">{when}{isPast(e) ? " · Past event" : ""}</p><h1>{e.title}</h1>{e.subtitle && <p className="it" style={{ fontSize: "1.25rem" }}>{e.subtitle}</p>}
      {!isPast(e) && reach}</div></section>
    <article className="pg"><div className="wrap n">
      {img && <img src={img} alt={e.title} style={{ width: "100%", marginBottom: 24 }} />}
      <div className="card" style={{ marginBottom: 34 }}>
        <dl style={{ margin: 0, display: "grid", gridTemplateColumns: "max-content 1fr", gap: "8px 22px" }}>{facts.map(([k, v]) => <div key={k} style={{ display: "contents" }}><dt className="kick" style={{ alignSelf: "center" }}>{k}</dt><dd style={{ margin: 0 }}>{v}</dd></div>)}</dl>
      </div>
      <RichText text={e.content} />
      {!isPast(e) && <div className="center" style={{ margin: "50px 0 20px", borderTop: "1px solid #dccfb4", paddingTop: 36 }}>{reach}</div>}
      {e.note && <p className="small it" style={{ marginTop: 30 }}>{e.note}</p>}
      <p><Link className="lnk" href="/events">← All events</Link></p>
    </div></article>
  </>;
}
