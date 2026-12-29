"use client";
import { useState } from "react";
import Link from "next/link";
import r from "@/lib/reflect.json";
export default function Reflection() {
  const [a, setA] = useState({}); const [done, setDone] = useState(false); const [sel, setSel] = useState([]);
  const pick = (i, k) => setA({ ...a, [i]: a[i] === k ? undefined : k });
  const tog = (x) => setSel(sel.includes(x) ? sel.filter((y) => y !== x) : [...sel, x]);
  const href = "/inquire" + (sel.length ? "?topic=" + encodeURIComponent(sel.join("; ")) : "");
  return <section className="sec tint"><div className="wrap n">
    <div className="center"><p className="kick">Pattern Reflection</p><h2>{r.sub}</h2><div className="rule" />
      {r.p.map((x, i) => <p key={i} className={i === r.p.length - 1 ? "it" : ""}>{x}</p>)}
      <p className="pills" style={{ margin: "18px 0" }}><span style={{ fontSize: ".95rem" }}>{r.meta}</span></p></div>
    {!done ? <>
      {r.inq.map((q, i) => <div key={q.n} className="qc"><p className="kick">Inquiry {q.n} — {q.t}</p><h3>{q.q}</h3>
        {q.o.map((o) => <button key={o.k} type="button" className={"opt" + (a[i] === o.k ? " on" : "")} onClick={() => pick(i, o.k)}><b>{o.k}. {o.t}</b>{o.d && <span style={{ display: "block", marginTop: 4, fontSize: ".92rem", opacity: 0.9 }}>{o.d}</span>}</button>)}</div>)}
      <p className="center"><button className="btn" onClick={() => { setDone(true); setTimeout(() => document.getElementById("pause")?.scrollIntoView({ behavior: "smooth" }), 50); }}>Continue</button></p>
      <p className="center small it">You may skip any question you do not wish to answer.</p>
    </> : <div id="pause" style={{ scrollMarginTop: 130 }}>
      <div className="xc center"><h3>Pause and reflect</h3><h4 style={{ color: "#6e5b45" }}>{r.pause[0]}</h4>{r.pause.slice(1).map((x, i) => <p key={i} className={i === r.pause.length - 2 ? "it" : ""}>{x}</p>)}</div>
      <div className="center" style={{ marginTop: 44 }}><h3>{r.areasHead[0]}</h3>{r.areasHead.slice(1).map((x, i) => <p key={i}>{x}</p>)}
        <div className="pills">{r.areas.map((x) => <span key={x} role="button" tabIndex={0} onClick={() => tog(x)} onKeyDown={(e) => e.key === "Enter" && tog(x)} style={{ cursor: "pointer", fontSize: "1rem", background: sel.includes(x) ? "#6b5b3a" : "#fffdf8", color: sel.includes(x) ? "#faf6ee" : "inherit" }}>{x}</span>)}</div></div>
      <div className="center" style={{ marginTop: 40 }}><h3>Begin your inquiry</h3>{r.begin.map((x, i) => <p key={i} className={i === r.begin.length - 1 ? "kick" : ""}>{x}</p>)}
        <div className="btns"><Link className="btn" href={href}>Begin Your Inquiry</Link></div>
        <p><button style={{ background: "none", border: 0, cursor: "pointer", font: "inherit" }} className="lnk" onClick={() => { setDone(false); setA({}); }}>Take the reflection again</button></p></div>
    </div>}
    <p className="center small it" style={{ marginTop: 40 }}>{r.disc}</p>
  </div></section>;
}
