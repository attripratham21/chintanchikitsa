"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
export default function Hero() {
  const [img, setImg] = useState(null);
  useEffect(() => { (async () => { try { const s = await getDoc(doc(db(), "settings", "site")); if (s.exists()) setImg(s.data().heroImage || null); } catch (e) {} })(); }, []);
  return (
    <section className="hero" style={{ backgroundPosition: "right center", backgroundImage: `linear-gradient(90deg,#faf6eed9 0%,#faf6ee99 42%,#faf6ee00 78%),url(${img || "/hero.jpg"})` }}>
      <div className="wrap hero-in"><div className="hero-t">
        <p className="brandline">CHINTAN.CHIKITSA</p>
        <h1>Understand the Unseen.<br />Heal the Root.</h1>
        <p className="q">Why do certain patterns keep repeating, even when you're trying to change?</p>
        <p>The same relationship struggles. The same emotional reactions. The same fears, limitations or feeling of being stuck.</p>
        <p>Sometimes, what holds us back isn't what is happening around us, but something deeper shaping how we experience life.</p>
        <p>Chintan.Chikitsa explores the patterns beneath your experiences — helping you understand yourself, reconnect with your inner resources and create meaningful change.</p>
        <div className="btns"><Link className="btn" href="/what-we-do">Explore Your Patterns</Link><Link className="btn2" href="/inquire">Begin Your Inquiry</Link></div>
      </div></div>
    </section>
  );
}
