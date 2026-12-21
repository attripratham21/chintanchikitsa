import Link from "next/link";
import c from "@/lib/content.json";
import { waLink } from "@/lib/util";
export default function Footer() {
  return (
    <footer className="ft"><div className="wrap">
      <div><h4>Chintan.Chikitsa</h4><p>Understand the Unseen. Heal the Root.</p><p className="small">{c.disclaimer}</p></div>
      <div><h4>Explore</h4><Link href="/">Home</Link><Link href="/what-we-do">What We Do</Link><Link href="/about">About</Link><Link href="/blog">Blogs</Link><Link href="/inquire">Inquire</Link></div>
      <div><h4>Begin</h4><Link href="/inquire">Share Your Inquiry</Link><a href={waLink("Hello, I would like to share an inquiry.")} target="_blank" rel="noreferrer">WhatsApp +91 96461 18555</a></div>
      <div className="fine">
        <Link href="/admin/login" className="secret" aria-label="." style={{ cursor: "default" }}>©</Link> {new Date().getFullYear()} Chintan.Chikitsa. All rights reserved.
      </div>
    </div></footer>
  );
}
