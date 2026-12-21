"use client";
import { useRef, useState } from "react";
export default function Bowl() {
  const a = useRef(null); const [on, setOn] = useState(false);
  const toggle = () => {
    if (!a.current) { a.current = new Audio("/bowl.wav"); a.current.onended = () => setOn(false); }
    if (on) { a.current.pause(); a.current.currentTime = 0; setOn(false); }
    else a.current.play().then(() => setOn(true)).catch(() => {});
  };
  return (
    <button className={"bowl" + (on ? " on" : "")} onClick={toggle} aria-label="Strike the singing bowl" title={on ? "Silence" : "Strike the singing bowl"}>
      <svg viewBox="0 0 48 48" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M5 20h38c0 11-8 18-19 18S5 31 5 20z" /><path d="M14 43h20M36 7l-9 9" /></svg>
    </button>
  );
}
