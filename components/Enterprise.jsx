import Link from "next/link";
import e from "@/lib/ent.json";
const topic = encodeURIComponent("Business partnerships and leadership dynamics");
export default function Enterprise() {
  return <>
    <section className="sec ent-hero"><div className="wrap n center">
      <p className="kick">{e.hero.kicker}</p><h2 style={{ fontSize: "clamp(2rem,4vw,3rem)" }}>{e.hero.h1}</h2><p className="it" style={{ fontSize: "1.4rem" }}>{e.hero.sub}</p><div className="rule" />
      {e.hero.p.map((x, i) => <p key={i} className={i === 3 ? "it" : ""}>{x}</p>)}
      <div className="btns"><Link className="btn" href={"/inquire?topic=" + topic}>Enquire About Business Constellation</Link></div>
    </div></section>

    <section className="sec tint"><div className="wrap">
      <div className="intro"><h2>{e.signs.title}</h2><div className="rule" /><p className="it">{e.signs.intro}</p></div>
      <div className="grid g3">{e.signs.items.map((x) => <article className="xc" key={x.n}><span className="no">{x.n}</span><h3>{x.t}</h3><p>{x.d.join(" ")}</p></article>)}</div>
    </div></section>

    <section className="sec"><div className="wrap n center">
      <p className="kick">{e.const.title}</p><h2>{e.const.sub}</h2><div className="rule" />
      {e.const.p.map((x, i) => <p key={i} className={i === e.const.p.length - 1 ? "it" : ""}>{x}</p>)}
      <div className="pills">{e.const.list.map((x) => <span key={x} style={{ fontSize: "1.05rem" }}>{x.replace(/\.$/, "")}</span>)}</div>
      {e.const.after.map((x, i) => <p key={i} className={i > 0 ? "it" : ""}>{x}</p>)}
    </div></section>

    <section className="sec tint"><div className="wrap">
      <div className="intro"><h2>{e.explore.title}</h2><div className="rule" /></div>
      <div className="grid g3">{e.explore.items.map(([t, d]) => <article className="pcard" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
    </div></section>

    <section className="sec"><div className="wrap">
      <div className="intro"><p className="kick">{e.process.title}</p><h2>{e.process.sub}</h2><div className="rule" /><p className="it">{e.process.intro}</p></div>
      <div className="grid g4">{e.process.items.map((x) => <article className="xc" key={x.n}><span className="no">{x.n}</span><h3>{x.t}</h3><p>{x.d}</p></article>)}</div>
      <p className="center it n" style={{ marginTop: 36, fontSize: ".95rem" }}>{e.process.note}</p>
    </div></section>

    <section className="sec tint"><div className="wrap n center">
      <h2>{e.who.title}</h2><div className="rule" /><p className="it">Business Constellation may be relevant for:</p>
      <ul className="ticks" style={{ textAlign: "left" }}>{e.who.list.map((x) => <li key={x}>{x}</li>)}</ul>
      {e.who.after.filter((x) => !x.startsWith("Business Constellation may")).map((x, i) => <p key={i}>{x}</p>)}
    </div></section>

    <section className="dark" style={{ padding: "80px 0" }}><div className="wrap n">
      <p className="kick" style={{ color: "#d4b57a" }}>{e.beyond.title}</p>
      {e.beyond.p.map((x, i) => <p key={i} style={{ color: i === e.beyond.p.length - 1 ? "#f1e4cf" : "#d9c9b0", fontSize: i === e.beyond.p.length - 1 ? "1.5rem" : "1.1rem", fontStyle: i === e.beyond.p.length - 1 ? "italic" : "normal" }}>{x}</p>)}
    </div></section>

    <section className="sec"><div className="wrap n center">
      <h2>{e.cta.title}</h2><div className="rule" />
      {e.cta.p.map((x, i) => <p key={i} className={i === 2 ? "it" : ""}>{x}</p>)}
      <p className="kick" style={{ marginTop: 28 }}>{e.cta.tag[0]}</p><p className="it">{e.cta.tag[1]}</p>
      <div className="btns"><Link className="btn" href={"/inquire?topic=" + topic}>{e.cta.btn}</Link></div>
      {e.cta.note.map((x, i) => <p key={i} className="small" style={{ marginTop: 22 }}>{x}</p>)}
    </div></section>
  </>;
}
