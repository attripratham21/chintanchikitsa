"use client";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import c from "@/lib/content.json";
import { waLink } from "@/lib/util";
function Form() {
  const topic = useSearchParams().get("topic") || "";
  const [f, setF] = useState({ name: "", email: "", country: "", phone: "", tz: "" });
  const [zones, setZones] = useState([]);
  useEffect(() => {
    try { setF((x) => ({ ...x, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "" })); setZones(Intl.supportedValuesOf("timeZone")); } catch (e) {}
  }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const go = (e) => {
    e.preventDefault();
    const m = ["Hello, I would like to begin an inquiry with Chintan.Chikitsa.", "", `Full name: ${f.name}`, `Email address: ${f.email}`, `Country of residence: ${f.country}`, `WhatsApp / phone number: ${f.phone}`, `Time zone: ${f.tz || "Not sure"}`];
    if (topic) m.push("", `Area I would like to explore: ${topic}`);
    window.open(waLink(m.join("\n")), "_blank");
  };
  const nf = c.notfor;
  return <>
    <section className="ph"><div className="wrap n"><p className="kick">Begin your inquiry</p><h1>Every meaningful exploration begins with a question.</h1><p className="it">You do not need to have everything figured out before beginning.</p></div></section>
    <section className="pg"><div className="wrap n">
      <p>Share what you feel comfortable sharing. We can start with your experience and explore whether an inquiry with Chintan.Chikitsa is appropriate for what you are looking for. Your details will open as a WhatsApp message.</p>
      {topic && <p className="it small">Area you chose: {topic}</p>}
      <form className="form" onSubmit={go}>
        <label>Full name</label><input required value={f.name} onChange={set("name")} autoComplete="name" />
        <label>Email address</label><input required type="email" value={f.email} onChange={set("email")} autoComplete="email" />
        <label>Country of residence</label><input required value={f.country} onChange={set("country")} autoComplete="country-name" />
        <label>WhatsApp / phone number (with country code)</label><input required type="tel" placeholder="+91 …" value={f.phone} onChange={set("phone")} autoComplete="tel" />
        <label>Time zone (if you know)</label><input list="tzs" value={f.tz} onChange={set("tz")} placeholder="e.g. Asia/Kolkata" /><datalist id="tzs">{zones.map((z) => <option key={z} value={z} />)}</datalist>
        <p style={{ marginTop: 26 }}><button className="btn" type="submit">Send on WhatsApp →</button></p>
      </form>
      <p className="small it" style={{ marginTop: 20 }}>{c.disclaimer}</p>
      <h2 style={{ marginTop: 70 }}>{nf.title}</h2><p>{nf.intro}</p><p><b>{nf.lead}</b></p>
      <ul className="ticks" style={{ maxWidth: "none" }}>{nf.items.map((x) => <li key={x}>{x}</li>)}</ul>
      {nf.after.map((x, i) => <p key={i} className={i === 1 ? "it" : ""}>{x}</p>)}
    </div></section></>;
}
export default function Inquire() { return <Suspense fallback={null}><Form /></Suspense>; }
