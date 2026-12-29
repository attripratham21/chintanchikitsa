import { meta } from "@/lib/site";
import Link from "next/link";
import Blocks from "@/components/Blocks";
import Enterprise from "@/components/Enterprise";
import Reflection from "@/components/Reflection";
import FieldNotes from "@/components/FieldNotes";
import c from "@/lib/content.json";
import w from "@/lib/wwd.json";
import { WWD_Q, EXPLORE } from "@/lib/home";
export const metadata = meta({ title: "What We Do — Systemic, Somatic and Reflective Inquiry", description: "Explore the emotional, subconscious, relational and systemic patterns beneath recurring experiences — through Family and Business Constellation, breathwork, sound and reflective inquiry.", path: "/what-we-do" });
const Sec = ({ id, tint, children }) => <section id={id} className={"sec" + (tint ? " tint" : "")} style={{ scrollMarginTop: 130 }}><div className="wrap">{children}</div></section>;
const Head = ({ k, h, children }) => <div className="intro"><p className="kick">{k}</p><h2>{h}</h2><div className="rule" />{children}</div>;
export default function P() {
  const nav = [["What We Explore", "explore"], ["The Lexicon", "lexicon"], ["Field Notes", "field-notes"], ["How It Works", "how-it-works"], ["Leadership & Enterprise", "enterprise"], ["Pattern Reflection", "diagnostic"]];
  return <>
    <section className="ph"><div className="wrap n"><p className="kick">What we do</p><h1>Understand the patterns. Explore what lies beneath. Create space for change.</h1></div></section>
    <nav className="sub"><div className="wrap">{nav.map(([n, h]) => <a key={h} href={"#" + h}>{n}</a>)}</div></nav>
    <Sec><div className="n center">
      <h2>The problem you experience may not tell the whole story.</h2><div className="rule" />
      {WWD_Q.map((q) => <p key={q} className="it" style={{ fontSize: "1.3rem" }}>{q}</p>)}
      <p style={{ marginTop: 30 }}>Sometimes, the experiences we struggle with are connected to deeper patterns shaped by our past, relationships, beliefs and ways of understanding ourselves.</p>
      <p>At Chintan.Chikitsa, we explore these underlying influences through an integrated approach to emotional awareness, subconscious exploration, systemic understanding and spiritual inquiry.</p>
      <p>The intention is not to give you another formula to follow. It is to help you see what may have been influencing your experiences, so you can begin relating to yourself and your life differently.</p>
      <div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div></div></Sec>

    <Sec id="explore" tint><Head k="What we explore" h="Every recurring experience has a story worth understanding."><p>Our work explores different dimensions of the human experience. These dimensions often overlap, and understanding one can bring new perspective to another.</p></Head>
      <div className="grid g2">{EXPLORE.map((e) => <article className="xc" key={e.n}><span className="no">{e.n}</span><h3>{e.t}</h3><p className="it">{e.q}</p>{e.p.map((x, i) => <p key={i}>{x}</p>)}
        <div className="ar"><h4>Areas of exploration</h4><ul>{e.a.map((x) => <li key={x}>{x}</li>)}</ul></div></article>)}</div></Sec>

    <Sec id="lexicon"><Head k="The Lexicon" h={w.lexIntro[0]}>{w.lexIntro.slice(1).map((x, i) => <p key={i}>{x}</p>)}</Head>
      <div className="grid g2">{w.terms.map((t) => <article className="xc" key={t.n}><span className="no">{t.n}</span><h3>{t.t}</h3><p className="it">{t.sub}</p>{t.p.map((x, i) => <p key={i}>{x}</p>)}
        <div className="poss"><b>In simple terms</b>{t.simple}</div><div className="poss ask"><b>A question to reflect on</b>{t.ask}</div></article>)}</div>
      <div className="n center" style={{ marginTop: 64 }}><h3>{w.lexHead}</h3>{w.lexClose.map((x, i) => <p key={i} className={i === 4 ? "kick" : i === 5 ? "it" : ""}>{x}</p>)}<div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div></div></Sec>

    <Sec id="field-notes" tint><Head k="Field Notes" h={w.fnIntro[0]}>{w.fnIntro.slice(1).map((x, i) => <p key={i} className={i === 0 ? "it" : ""}>{x}</p>)}</Head><FieldNotes notes={w.notes} /></Sec>

    <Sec id="how-it-works"><Blocks b={c.hiw} demote /></Sec>
    <div id="enterprise" style={{ scrollMarginTop: 130 }}><Enterprise /></div>
    <div id="diagnostic" style={{ scrollMarginTop: 130 }}><Reflection /></div>

    <Sec tint><div className="n center"><p className="kick">Looking beneath the surface</p><h2>{w.look[0]}</h2><div className="rule" />{w.look.slice(1, 4).map((x, i) => <p key={i}>{x}</p>)}<p className="kick" style={{ marginTop: 28 }}>{w.look[4]}</p><p className="it">{w.look[5]}</p><div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div></div>
      <div className="n impn"><h4>An important note</h4>{w.important.map((x, i) => <p key={i}>{x}</p>)}</div></Sec>
  </>;
}
