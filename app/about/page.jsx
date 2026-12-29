import JsonLd from "@/components/JsonLd";
import { meta, personLd } from "@/lib/site";
import Link from "next/link";
export const metadata = meta({ title: "About Deepalli Sharma, Founder", description: "Meet Deepalli Sharma, founder of Chintan.Chikitsa — a space for exploring the deeper patterns that shape emotional experiences, relationships, beliefs and personal choices.", path: "/about" });
const JOURNEY = [
  "My early academic and professional direction was in law. This experience shaped my interest in understanding people, examining different perspectives and looking beyond what is immediately visible.",
  "Over time, my curiosity moved towards a different area: the human experience.",
  "My personal journey, along with the experience of motherhood, brought deeper questions about childhood experiences, emotional patterns, family relationships and the beliefs we carry through life.",
  "I began exploring different approaches to understanding these experiences. What started as a personal search gradually developed into a deeper commitment to learning, practice and facilitation.",
  "I discovered that people cannot always be understood through a single perspective. Our experiences are influenced by emotions, beliefs, relationships, family environments, physical awareness and our search for meaning.",
];
const AREAS = [
  ["Emotional Awareness", "Exploring emotions, personal experiences and familiar responses that influence how we relate to ourselves and others."],
  ["Subconscious Exploration", "Understanding learned beliefs, conditioning and patterns that may influence everyday choices."],
  ["Systemic Exploration", "Looking at family relationships, roles, expectations and wider systems that shape our experiences of connection and belonging."],
  ["Body, Breath & Sound", "Using breath awareness, sound-based practices and gentle experiential approaches to support presence and self-awareness."],
  ["Inner & Spiritual Exploration", "Making space for questions of meaning, purpose, identity and personal connection."],
];
const WORK = ["Family and Business Constellation", "Subconscious and inner-child exploration", "Breathwork and Pranayama", "Sound-based wellbeing experiences", "Bach Flower Remedies", "Past-Life Regression and other spiritual exploration practices"];
const GUIDES = ["Curiosity rather than judgement.", "Exploration rather than assumptions.", "Understanding rather than labelling.", "Individual experiences rather than one-size-fits-all explanations.", "Respecting personal boundaries and individual choices.", "Bringing reflection into everyday life."];

export default function About() {
  return (<>
    <JsonLd data={personLd} />
    <section className="ab-hero"><div className="wrap ab-grid">
      <div>
        <p className="kick">About Chintan.Chikitsa</p>
        <p className="it" style={{ margin: "0 0 18px" }}>Understanding the patterns beneath our experiences.</p>
        <h1 style={{ marginBottom: 2 }}>Deepalli Sharma</h1>
        <p className="kick" style={{ color: "#6b5b3a" }}>Founder, Chintan.Chikitsa</p>
        <div className="rule" style={{ margin: "22px 0" }} />
        <p className="ab-quote">I believe that some of the most important answers begin with better questions.</p>
        <p>Why do certain experiences keep repeating? Why do we find ourselves responding in familiar ways, even when we consciously want something different? And what influences the way we see ourselves, our relationships and the world around us?</p>
        <p>These questions are at the heart of my work.</p>
        <p>I founded Chintan.Chikitsa as a space for exploring the deeper patterns that shape our emotional experiences, relationships, beliefs and personal choices.</p>
        <p>My approach brings together systemic exploration, emotional awareness, subconscious inquiry, breathwork, sound and spiritual perspectives.</p>
        <p className="it">The intention is simple: to help people look beyond the immediate experience and become more curious about what may be influencing it.</p>
        <div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link><Link className="btn2" href="/what-we-do">What We Do</Link></div>
      </div>
      <div className="frame"><img src="/deepalli.jpg" alt="Deepalli Sharma" /></div>
    </div></section>

    <section className="sec"><div className="wrap">
      <div className="intro"><p className="kick">My Journey</p><h2>From understanding the world around me to exploring the world within.</h2><div className="rule" /></div>
      <ol className="tl">{JOURNEY.map((t, i) => <li key={i}><span className="dot">{String(i + 1).padStart(2, "0")}</span><p>{t}</p></li>)}</ol>
      <p className="center it" style={{ fontSize: "1.5rem", fontFamily: "'Cormorant Garamond',serif", marginTop: 40 }}>This understanding became the foundation of Chintan.Chikitsa.</p>
    </div></section>

    <section className="sec tint"><div className="wrap">
      <div className="intro"><p className="kick">The Philosophy</p><h2>Understand the Unseen. Heal the Root.</h2><div className="rule" />
        <p>At Chintan.Chikitsa, we believe that understanding an experience requires looking beyond its immediate expression.</p>
        <p>A recurring relationship difficulty, an emotional response, a limiting belief or a familiar way of making decisions may have several influences. Rather than assuming one explanation, we create space to explore different perspectives.</p>
        <p className="it">Our work is informed by five interconnected areas:</p></div>
      <div className="grid g5">{AREAS.map(([t, d], i) => <article className="pcard" key={t}><span className="no5">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></article>)}</div>
      <p className="center it n" style={{ marginTop: 44 }}>Each inquiry is approached individually. There is no fixed formula for understanding a person.</p>
    </div></section>

    <section className="sec"><div className="wrap n center">
      <p className="kick">How I Work</p><h2>My approach is integrative, reflective and inquiry-led.</h2><div className="rule" />
      <p>Depending on the person's interests and the nature of the inquiry, the work may draw on:</p>
      <div className="pills">{WORK.map((x) => <span key={x}>{x}</span>)}</div>
      <p className="it">Each approach offers a different perspective. The aim is not to fit every person into every method, but to consider what is appropriate for the particular inquiry.</p>
    </div></section>

    <section className="dark" style={{ padding: "84px 0" }}><div className="wrap n">
      <p className="kick" style={{ color: "#d4b57a" }}>A Traditional Influence</p>
      <p style={{ color: "#d9c9b0" }}>My breathwork journey has also been influenced by teachings associated with the Gorakhnath tradition.</p>
      <p style={{ color: "#d9c9b0" }}>This connection has deepened my interest in breath, awareness, discipline and inner exploration.</p>
      <p style={{ color: "#f1e4cf", fontSize: "1.6rem", fontStyle: "italic", fontFamily: "'Cormorant Garamond',serif", lineHeight: 1.4 }}>I value traditional knowledge while remaining committed to making the process of self-exploration accessible, thoughtful and relevant to contemporary life.</p>
    </div></section>

    <section className="sec tint"><div className="wrap n">
      <div className="center"><p className="kick">What Guides My Work</p><h2>I believe in:</h2><div className="rule" /></div>
      <ul className="ticks" style={{ maxWidth: "none" }}>{GUIDES.map((x) => <li key={x}>{x}</li>)}</ul>
      <p className="center" style={{ marginTop: 30 }}>I do not believe that every challenge has one hidden cause or that one approach can explain every human experience.</p>
      <p className="center it">Sometimes, a new perspective is where a meaningful change in understanding begins.</p>
    </div></section>

    <section className="sec"><div className="wrap n center">
      <p className="kick">An Invitation</p><h2>You do not have to keep repeating what you have never had the opportunity to understand.</h2><div className="rule" />
      <p>Perhaps there is a pattern in your relationships. Perhaps you are navigating a personal transition, exploring a business relationship or simply trying to understand yourself more deeply.</p>
      <p>You do not need to arrive with all the answers.</p>
      <p className="it" style={{ fontSize: "1.35rem" }}>Begin with the question that matters to you.</p>
      <p className="kick" style={{ marginTop: 30 }}>Chintan.Chikitsa<br />Understand the Unseen. Heal the Root.</p>
      <div className="btns"><Link className="btn" href="/inquire">Begin Your Inquiry</Link></div>
      <p className="sig" style={{ marginTop: 40, marginBottom: 0 }}>— Deepalli Sharma</p><p className="sig2">Founder, Chintan.Chikitsa</p>
      <div className="impn"><h4>A note on our approach</h4><p>Chintan.Chikitsa offers reflective, experiential and wellbeing-oriented services. These are not a substitute for medical care, psychotherapy, psychiatric assessment or other regulated professional services. Individual practices are offered within their appropriate scope and limitations.</p></div>
    </div></section>
  </>);
}
