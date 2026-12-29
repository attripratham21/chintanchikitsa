"use client";
import Link from "next/link";
import { useState } from "react";
const LINKS = [["Home", "/"], ["What We Do", "/what-we-do"], ["About", "/about"], ["Events", "/events"], ["Blogs", "/blog"], ["Inquire", "/inquire"]];
export default function Header() {
  const [open, setOpen] = useState(false); const close = () => setOpen(false);
  return (
    <header className="hd"><div className="wrap">
      <Link href="/" className="brand" onClick={close}><img src="/logo.jpg" alt="Chintan Chikitsa" /><span><b>Chintan.Chikitsa</b><small>Emotional Healing · Subconscious Reprogramming · Energy Healing · Spiritual Growth</small></span></Link>
      <button className="burger" onClick={() => setOpen(!open)} aria-label="Menu">{open ? "×" : "☰"}</button>
      <nav className={"nav" + (open ? " open" : "")}>{LINKS.map(([n, h]) => <div key={h}><Link className="t" href={h} onClick={close} style={{ padding: "10px 18px" }}>{n}</Link></div>)}</nav>
    </div></header>
  );
}
