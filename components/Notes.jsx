"use client";
import { useEffect } from "react";
import { Lead } from "@/lib/ui";
export default function Notes({ notes }) {
  useEffect(() => {
    const h = () => { const id = location.hash.slice(1); const el = id && document.getElementById(id); if (el) { el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); } };
    h(); addEventListener("hashchange", h); return () => removeEventListener("hashchange", h);
  }, []);
  let g = "";
  return notes.map((n) => {
    const head = n.group && n.group !== g ? <h4 className="grp" key={"g" + n.id}>{n.group}</h4> : null; g = n.group || g;
    return [head,
      <details key={n.id} id={n.id} className="note">
        <summary><span className="nn">{n.kind === "field" ? "Field Note" : "Case Note"} {n.num}</span><h3>{n.title}</h3>{n.sub && <em className="it">{n.sub}</em>}{n.meta.map((m) => <small key={m}>{m}</small>)}</summary>
        <div className="nb">{n.sections.map((s) => <section key={s.h} className={s.h === "Visitor Reflection" ? "refl" : ""}><h4>{s.h}</h4>{s.p.map((p, i) => <p key={i}>{s.h === "Diagnostic Takeaway" ? <Lead t={p} /> : p}</p>)}</section>)}</div>
      </details>];
  });
}
