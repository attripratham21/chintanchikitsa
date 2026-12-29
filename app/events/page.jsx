import { allEvents } from "@/lib/server-events";
import { isPast } from "@/lib/events";
import EventCard from "@/components/EventCard";
import EventsAdmin from "@/components/EventsAdmin";
import { meta } from "@/lib/site";
export const revalidate = 60;
export const metadata = meta({ title: "Events & Updates", description: "Upcoming events, online experiences and announcements from Chintan.Chikitsa — including 21 Days of Coming Back to Yourself and The Art of Emotional Harmony.", path: "/events" });
export default async function Events() {
  const all = await allEvents();
  const upcoming = all.filter((e) => !isPast(e)), past = all.filter(isPast).reverse();
  return <>
    <section className="ph"><div className="wrap n"><p className="kick">Events &amp; Updates</p><h1>What is happening at Chintan.Chikitsa</h1><p className="it">Events, sessions and announcements</p></div></section>
    <section className="pg"><div className="wrap">
      <EventsAdmin />
      <h2 className="center">Upcoming</h2>
      {upcoming.length ? <div className="grid g2" style={{ marginTop: 28 }}>{upcoming.map((e) => <EventCard key={e.id} e={e} />)}</div> : <p className="center it">No upcoming events right now. Please check back soon.</p>}
      {past.length > 0 && <><h2 className="center" style={{ marginTop: 70 }}>Past events</h2><div className="grid g2" style={{ marginTop: 28 }}>{past.map((e) => <EventCard key={e.id} e={e} old />)}</div></>}
    </div></section>
  </>;
}
