"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, getDocs, setDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { compress } from "@/lib/util";
import { range } from "@/lib/events";

const EMPTY = { title: "", subtitle: "", date: "", endDate: "", time: "", place: "Online", description: "", details: "", content: "", ctaLabel: "Register Your Interest", link: "", image: "", published: true };
const btn = { background: "none", border: 0, cursor: "pointer", font: "inherit" };

// Shown only to a signed-in admin. Visitors see nothing from this component.
export default function EventsAdmin() {
  const [admin, setAdmin] = useState(false);
  const [list, setList] = useState([]);
  const [f, setF] = useState(EMPTY);
  const [eid, setEid] = useState(null);
  const [msg, setMsg] = useState("");
  const load = async () => {
    try { const s = await getDocs(collection(db(), "events")); setList(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.date || "").localeCompare(a.date || ""))); } catch (e) { setMsg(e.message); }
  };
  useEffect(() => { try { return onAuthStateChanged(auth(), (u) => { setAdmin(!!u); if (u) load(); }); } catch (e) {} }, []);
  if (!admin) return null;
  const S = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  const save = async (e) => {
    e.preventDefault();
    const d = { ...f, createdAt: f.createdAt || Date.now(), updatedAt: Date.now() }; delete d.id;
    try { eid ? await setDoc(doc(db(), "events", eid), d) : await addDoc(collection(db(), "events"), d); setF(EMPTY); setEid(null); setMsg("Event saved ✓ (the public page updates within a minute)"); load(); } catch (x) { setMsg(x.message); }
  };
  const del = async (id) => { if (confirm("Delete this event?")) { try { await deleteDoc(doc(db(), "events", id)); load(); } catch (x) { setMsg(x.message); } } };
  return (
    <div className="card form" style={{ maxWidth: 780, margin: "0 auto 60px" }}>
      <p className="kick">Admin · {eid ? "Edit event" : "Add event"}
        <span style={{ float: "right" }}><Link className="lnk" href="/admin">Manage blogs →</Link> &nbsp; <button type="button" className="lnk" style={btn} onClick={() => signOut(auth())}>Sign out</button></span></p>
      {msg && <p style={{ color: "#6b5b3a" }}>{msg}</p>}
      <form onSubmit={save}>
        <label>Title</label><input required value={f.title} onChange={S("title")} />
        <label>Subtitle (optional)</label><input value={f.subtitle} onChange={S("subtitle")} />
        <label>Start date</label><input required type="date" value={f.date} onChange={S("date")} />
        <label>End date (leave empty for a one-day event)</label><input type="date" value={f.endDate} onChange={S("endDate")} />
        <label>Time and time zone (optional)</label><input value={f.time} onChange={S("time")} placeholder="e.g. 6:00 PM IST" />
        <label>Place — write “Online” for online events</label><input value={f.place} onChange={S("place")} />
        <label>Short summary (shown on the event card)</label><textarea style={{ minHeight: 80 }} value={f.description} onChange={S("description")} />
        <label>Quick facts (one per line, like “Duration: 4 Days”)</label><textarea style={{ minHeight: 110 }} value={f.details} onChange={S("details")} placeholder={"Duration: 4 Days\nFormat: Live Online"} />
        <label>Full details — blank line = new paragraph; “## Heading”; “### Sub-heading”; “- ” for bullet points</label><textarea style={{ minHeight: 260 }} value={f.content} onChange={S("content")} />
        <label>Button text</label><input value={f.ctaLabel} onChange={S("ctaLabel")} />
        <label>Online registration link (optional — visitors can always use WhatsApp or Email too)</label><input value={f.link} onChange={S("link")} placeholder="https://…" />
        <label>Image — upload (optional)</label><input type="file" accept="image/*" onChange={async (e) => { const x = e.target.files[0]; if (x) setF({ ...f, image: await compress(x, 1200) }); }} />
        {f.image && <><img src={f.image} alt="" style={{ maxWidth: 200, marginTop: 8, display: "block" }} /><button type="button" className="lnk" style={btn} onClick={() => setF({ ...f, image: "" })}>Remove image</button></>}
        <label className="chk"><input type="checkbox" checked={f.published} onChange={S("published")} /> Published (untick to keep as draft)</label>
        <button className="btn">{eid ? "Update event" : "Add event"}</button>
        {eid && <button type="button" className="lnk" style={{ ...btn, marginLeft: 16 }} onClick={() => { setF(EMPTY); setEid(null); }}>Cancel</button>}
      </form>
      {list.length > 0 && <div style={{ marginTop: 30 }}><p className="kick">Events you added</p>
        {list.map((x) => <div key={x.id} style={{ display: "flex", justifyContent: "space-between", gap: 14, padding: "10px 0", borderBottom: "1px solid #eadfca" }}>
          <span>{x.title} <small>· {range(x.date, x.endDate)}{x.published === false ? " · draft" : ""}</small></span>
          <span><button type="button" className="lnk" style={{ ...btn, marginRight: 14 }} onClick={() => { setF({ ...EMPTY, ...x }); setEid(x.id); scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button><button type="button" className="lnk" style={btn} onClick={() => del(x.id)}>Delete</button></span></div>)}</div>}
    </div>
  );
}
