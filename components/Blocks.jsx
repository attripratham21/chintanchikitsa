import Link from "next/link";
export default function Blocks({ b, demote }) {
  const H = demote ? "h2" : "h1";
  const items = [];
  for (let i = 0; i < b.length; i++) {
    const x = b[i];
    if (x.t === "h3") {
      const c = [x]; while (b[i + 1] && ["em", "p"].includes(b[i + 1].t)) c.push(b[++i]);
      const l = items[items.length - 1]; if (l && l.grid) l.grid.push(c); else items.push({ grid: [c] });
    } else items.push(x);
  }
  return items.map((x, k) => {
    if (x.grid) return <div key={k} className="cards3">{x.grid.map((c, j) => <article key={j} className="card"><h3>{c[0].v.replace(/^Reality \d+: /, "")}</h3><p className="it">{c[1]?.v}</p>{c.slice(2).map((p, m) => <p key={m}>{p.v}</p>)}</article>)}</div>;
    const T = { kicker: <p className="kick n center">{x.v}</p>, h1: <H className="n center">{x.v}</H>, title: <H className="n center">{x.v}</H>, sub: <p className="lead n center">{x.v}</p>, h2: <h2 className="n center" style={{ marginTop: "1.6em" }}>{x.v}</h2>, p: <p className="n">{x.v}</p>, quote: <blockquote className="n">{x.v}</blockquote>, tag: <p className="tag n">{x.v}</p>, cta: <p className="center"><Link className="btn" href="/inquire">{x.v}</Link></p>, cta2: <p className="center"><Link className="lnk" href="/what-we-do#field-notes">{x.v}</Link></p>, lead: <p className="n"><b>{x.a}:</b> {x.b}</p>, sig: <p className="n sig">{x.v}</p>, sig2: <p className="n sig2">{x.v}</p> };
    return <div key={k}>{T[x.t]}</div>;
  });
}
