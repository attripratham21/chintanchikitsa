"use client";
import { useEffect } from "react";
export default function FieldNotes({ notes }) {
  useEffect(() => {
    const h = () => { const el = document.getElementById(location.hash.slice(1)); if (el && el.tagName === "DETAILS") { el.open = true; el.scrollIntoView({ block: "start" }); } };
    h(); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h);
  }, []);
  return <div className="fnl">{notes.map((n) => (
    <details key={n.n} id={"fn-" + n.n} className="fn">
      <summary><span className="no">{n.n}</span><span><h3>{n.t}</h3><em>{n.sub}</em></span><span className="pm" /></summary>
      <div className="fnb">
        {n.p.map((x, i) => <p key={i}>{x}</p>)}
        <div className="qbox"><h4>Questions worth exploring</h4><ul>{n.q.map((x) => <li key={x}>{x}</li>)}</ul></div>
        {n.after.map((x, i) => <p key={i} className="it">{x}</p>)}
        <div className="poss"><b>A different possibility</b>{n.poss}</div>
      </div>
    </details>))}</div>;
}
