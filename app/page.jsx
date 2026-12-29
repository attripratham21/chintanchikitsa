import { meta } from "@/lib/site";
import Link from "next/link";
import Hero from "@/components/Hero";
import LatestPosts from "@/components/LatestPosts";
import { SIGNS, DIMS, METHODS, OUTCOMES } from "@/lib/home";
export const revalidate = 60;
export const metadata = meta({ title: "Chintan.Chikitsa — Understand the Unseen. Heal the Root.", absoluteTitle: true, description: "A space to explore the deeper patterns that shape your life — emotional awareness, subconscious inquiry, systemic perspectives, breath and sound. Understand the Unseen. Heal the Root.", path: "/" });
export default function Home() {
  return (<>
    <Hero />
    <section className="sec"><div className="wrap">
      <div className="intro"><p className="kick">You may recognise yourself</p><h2>Sometimes, the pattern is harder to see than the problem.</h2><div className="rule" /><p className="it">You may recognise yourself in some of these experiences:</p></div>
      <div className="grid g3">{SIGNS.map(([t, d]) => <article className="pcard" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      <div className="center n" style={{ marginTop: 56 }}><p className="it" style={{ fontSize: "1.35rem", margin: 0 }}>Perhaps these experiences are not separate.<br />Perhaps there is a deeper pattern connecting them.</p><div className="rule" /><p className="kick">That is where the inquiry begins.</p></div>
    </div></section>
    <section className="sec tint"><div className="wrap">
      <div className="intro"><p className="kick">Awareness first</p><h2>Look beyond what is visible.</h2><div className="rule" />
        <p>At Chintan.Chikitsa, we believe meaningful personal change begins with awareness.</p>
        <p>Rather than looking at every challenge as an isolated problem, we explore the emotional, subconscious, relational, somatic and systemic influences that may be shaping your experiences.</p>
        <p className="it">Our work brings together different perspectives to help you explore:</p></div>
      <div className="grid g3">{DIMS.map(([t, d]) => <article className="pcard" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      <p className="center it n" style={{ marginTop: 44 }}>Every person's experience is different. The approach is shaped around the individual, rather than forcing everyone into the same process.</p>
    </div></section>
    <section className="sec"><div className="wrap center n">
      <p className="kick">Our approach</p><h2>An integrated approach. One central intention.</h2><div className="rule" />
      <p>There is no single method that speaks to every experience.</p>
      <p>Our work draws upon complementary approaches, selected according to the individual's needs and the nature of their inquiry. These may include:</p>
      <div className="pills">{METHODS.map((m) => <span key={m}>{m}</span>)}</div>
      <p>These are not separate services competing for your attention. They are different ways of exploring the experiences and patterns that shape your inner world.</p>
      <p className="it">The intention is not simply to offer another technique, but to help you develop a deeper understanding of yourself.</p>
    </div></section>
    <section className="sec tint"><div className="wrap center n">
      <h2>What if change begins with seeing what you couldn't see before?</h2><div className="rule" />
      <p>We don't believe that meaningful change comes from simply trying harder.</p>
      <p>It can begin when you recognise an automatic response, question a familiar belief, understand an emotional experience or see a relationship dynamic from a different perspective.</p>
      <p className="it">Through guided exploration, reflection and appropriate practices, you can work towards:</p>
      <ul className="ticks" style={{ textAlign: "left" }}>{OUTCOMES.map((o) => <li key={o}>{o}</li>)}</ul>
      <div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link><Link className="btn2" href="/what-we-do">What We Do</Link></div>
    </div></section>
    <LatestPosts />
    <section className="dark"><div className="wrap"><h2>When you see the pattern, you can choose a new story.</h2><small>Clarity &nbsp;·&nbsp; Healing &nbsp;·&nbsp; Transformation</small></div></section>
  </>);
}
