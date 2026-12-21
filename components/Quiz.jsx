"use client";
import { useState } from "react";
import Link from "next/link";
import { Lead } from "@/lib/ui";
export default function Quiz({ d }) {
  const [a, setA] = useState({}); const [done, setDone] = useState(false);
  const n = Object.keys(a).length;
  const win = () => { const t = { A: 0, B: 0, C: 0 }; Object.values(a).forEach((v) => t[v]++); return ["A", "B", "C"].sort((x, y) => t[y] - t[x])[0]; };
  if (done) { const r = d.results[win()]; return (
    <div className="card center"><p className="kick">Reading the Patterns</p><h2>{r.title.replace(/^Mostly [ABC]: /, "")}</h2><p className="it">{r.sub}</p>
      <div style={{ textAlign: "left" }}>{r.lines.map((l, i) => <p key={i}><Lead t={l} /></p>)}</div>
      <p><Link className="btn" href="/inquire">Share Your Inquiry →</Link></p><p><button className="lnk" style={{ background: "none", border: 0, cursor: "pointer", font: "inherit" }} onClick={() => { setA({}); setDone(false); }}>Begin again</button></p></div>); }
  return (
    <div>{d.inquiries.map((q, i) => (
      <div key={i} style={{ margin: "34px 0" }}><h3>{q.title}</h3><p className="it">{q.q}</p>
        {q.opts.map((o) => <button key={o.k} className={"opt" + (a[i] === o.k ? " on" : "")} onClick={() => setA({ ...a, [i]: o.k })}><b>{o.k}:</b> {o.t}</button>)}</div>))}
    <p className="center"><button className="btn" disabled={n < d.inquiries.length} style={{ opacity: n < d.inquiries.length ? 0.5 : 1 }} onClick={() => { setDone(true); document.getElementById("diagnostic")?.scrollIntoView(); }}>Reveal the Pattern</button></p></div>
  );
}
