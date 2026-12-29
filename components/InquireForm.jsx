"use client";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import c from "@/lib/content.json";
import { waLink, mailLink } from "@/lib/util";
import { COUNTRIES } from "@/lib/countries";

const FALLBACK = ["Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Europe/London", "America/New_York", "America/Chicago", "America/Los_Angeles", "Australia/Sydney"];
const label = (z) => {
  try {
    const o = new Intl.DateTimeFormat("en", { timeZone: z, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((p) => p.type === "timeZoneName").value;
    return `${z.replace(/_/g, " ")} (${o.replace("GMT", "UTC")})`;
  } catch (e) { return z.replace(/_/g, " "); }
};

function Form() {
  const topic = useSearchParams().get("topic") || "";
  const [f, setF] = useState({ name: "", email: "", country: "", cc: "India", phone: "", tz: "" });
  const [zones, setZones] = useState(FALLBACK.map((z) => [z, label(z)]));
  useEffect(() => {
    let list = FALLBACK, tz = "";
    try { list = Intl.supportedValuesOf("timeZone"); } catch (e) {}
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (tz && !list.includes(tz)) list = [tz, ...list];
    setZones(list.map((z) => [z, label(z)]));
    setF((x) => ({ ...x, tz }));
  }, []);
  const formRef = useRef(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const send = (via) => {
    if (!formRef.current.reportValidity()) return;
    const dial = COUNTRIES.find((x) => x[0] === f.cc)?.[1] || "";
    const p = f.phone.trim();
    const num = p.startsWith("+") ? p : `${dial} ${p}`.trim();
    const m = ["Hello, I would like to begin an inquiry with Chintan.Chikitsa.", "", `Full name: ${f.name}`, `Email address: ${f.email}`, `Country of residence: ${f.country}`, `WhatsApp / phone number: ${num}`, `Time zone: ${f.tz || "Not sure"}`];
    if (topic) m.push("", `Area I would like to explore: ${topic}`);
    if (via === "email") window.location.href = mailLink(`Inquiry from ${f.name}`, m.join("\n"));
    else window.open(waLink(m.join("\n")), "_blank");
  };
  const go = (e) => { e.preventDefault(); send("whatsapp"); };
  const nf = c.notfor;
  return <>
    <section className="ph"><div className="wrap n"><p className="kick">Begin your inquiry</p><h1>Every meaningful exploration begins with a question.</h1><p className="it">You do not need to have everything figured out before beginning.</p></div></section>
    <section className="pg"><div className="wrap n">
      <p>Share what you feel comfortable sharing. We can start with your experience and explore whether an inquiry with Chintan.Chikitsa is appropriate for what you are looking for. Choose WhatsApp or Email — your details will be filled into the message for you to send.</p>
      {topic && <p className="it small">Area you chose: {topic}</p>}
      <form className="form" ref={formRef} onSubmit={go}>
        <label>Full name</label><input required value={f.name} onChange={set("name")} autoComplete="name" />
        <label>Email address</label><input required type="email" value={f.email} onChange={set("email")} autoComplete="email" />
        <label>Country of residence</label><input required value={f.country} onChange={set("country")} autoComplete="country-name" />
        <label>WhatsApp / phone number</label>
        <div style={{ display: "flex", gap: 10 }}>
          <select value={f.cc} onChange={set("cc")} style={{ width: "46%" }} aria-label="Country code">
            {COUNTRIES.map(([n, d]) => <option key={n} value={n}>{d ? `${n} (${d})` : n}</option>)}
          </select>
          <input required type="tel" inputMode="tel" placeholder="Phone number" value={f.phone} onChange={set("phone")} autoComplete="tel-national" style={{ flex: 1 }} />
        </div>
        <label>Time zone (if you know)</label>
        <select value={f.tz} onChange={set("tz")}>
          <option value="">Not sure</option>
          {zones.map(([z, l]) => <option key={z} value={z}>{l}</option>)}
        </select>
        <p className="btns" style={{ marginTop: 26 }}><button className="btn" type="submit">Send on WhatsApp →</button><button className="btn2" type="button" onClick={() => send("email")} style={{ cursor: "pointer", font: "inherit" }}>Send by Email →</button></p>
      </form>
      <p className="small it" style={{ marginTop: 20 }}>{c.disclaimer}</p>
      <h2 style={{ marginTop: 70 }}>{nf.title}</h2><p>{nf.intro}</p><p><b>{nf.lead}</b></p>
      <ul className="ticks" style={{ maxWidth: "none" }}>{nf.items.map((x) => <li key={x}>{x}</li>)}</ul>
      {nf.after.map((x, i) => <p key={i} className={i === 1 ? "it" : ""}>{x}</p>)}
    </div></section></>;
}
export default function InquireForm() { return <Suspense fallback={null}><Form /></Suspense>; }
