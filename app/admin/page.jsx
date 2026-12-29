"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { addDoc, collection, deleteDoc, doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import { getPosts } from "@/lib/posts";
import { compress, fmt } from "@/lib/util";
const E = { title: "", excerpt: "", content: "", image: "", videos: "", published: true };
export default function Admin() {
  const r = useRouter(); const [ok, setOk] = useState(false); const [posts, setPosts] = useState([]); const [f, setF] = useState(E); const [eid, setEid] = useState(null); const [hero, setHero] = useState(""); const [msg, setMsg] = useState("");
  const load = async () => { try { setPosts(await getPosts(true)); } catch (e) { setMsg(e.message); } };
  useEffect(() => onAuthStateChanged(auth(), async (u) => {
    if (!u) { r.replace("/admin/login"); return; }
    setOk(true); load();
    try { const s = await getDoc(doc(db(), "settings", "site")); setHero(s.data()?.heroImage || ""); } catch (e) {}
  }), []);
  const up = async (e, fn) => { const x = e.target.files[0]; if (x) fn(await compress(x)); };
  const save = async (e) => {
    e.preventDefault();
    const d = { ...f, createdAt: f.createdAt || Date.now(), updatedAt: Date.now() }; delete d.id;
    try { eid ? await setDoc(doc(db(), "posts", eid), d) : await addDoc(collection(db(), "posts"), d); setF(E); setEid(null); setMsg("Post saved ✓"); load(); } catch (x) { setMsg(x.message); }
  };
  const saveHero = async (v) => { try { await setDoc(doc(db(), "settings", "site"), { heroImage: v }, { merge: true }); setHero(v); setMsg("Home picture updated ✓"); } catch (x) { setMsg(x.message); } };
  if (!ok) return null;
  const S = (k) => (e) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });
  return <div className="adm form">
    <div className="row"><h2 style={{ margin: 0 }}>Admin Panel</h2><a className="lnk" href="/events">Manage events →</a><button className="s" onClick={() => signOut(auth()).then(() => r.push("/"))}>Sign out</button></div>
    <p style={{ color: "#6b5b3a" }}>{msg}</p>
    <h3>Home page picture</h3>
    {hero && <img className="pv" src={hero} alt="" />}
    <input type="file" accept="image/*" onChange={(e) => up(e, saveHero)} />
    {hero && <p><button className="s" onClick={() => saveHero("")}>Remove (use default)</button></p>}
    <h3 style={{ marginTop: 40 }}>{eid ? "Edit post" : "New post"}</h3>
    <form onSubmit={save}>
      <label>Title</label><input required value={f.title} onChange={S("title")} />
      <label>Short summary</label><input value={f.excerpt} onChange={S("excerpt")} />
      <label>Content (blank line = new paragraph)</label><textarea required style={{ minHeight: 220 }} value={f.content} onChange={S("content")} />
      <label>Image — upload</label><input type="file" accept="image/*" onChange={(e) => up(e, (v) => setF({ ...f, image: v }))} />
      <label>…or paste image link</label><input value={f.image.startsWith("data:") ? "" : f.image} onChange={S("image")} placeholder="https://…" />
      {f.image && <img className="pv" src={f.image} alt="" />}
      <label>YouTube links (one per line)</label><textarea style={{ minHeight: 80 }} value={f.videos} onChange={S("videos")} placeholder="https://www.youtube.com/watch?v=…" />
      <label className="chk"><input type="checkbox" checked={f.published} onChange={S("published")} /> Published (untick to keep as draft)</label>
      <button className="btn">{eid ? "Update post" : "Publish post"}</button>{eid && <button type="button" className="s" onClick={() => { setF(E); setEid(null); }}> Cancel</button>}
    </form>
    <h3 style={{ marginTop: 40 }}>All posts</h3>
    {posts.map((p) => <div className="row" key={p.id}><span>{p.title} <small>· {fmt(p.createdAt)}{p.published ? "" : " · draft"}</small></span>
      <span><button className="s" onClick={() => { setF({ ...E, ...p }); setEid(p.id); scrollTo({ top: 0 }); }}>Edit</button> <button className="s" onClick={async () => { if (confirm("Delete this post?")) { await deleteDoc(doc(db(), "posts", p.id)); load(); } }}>Delete</button></span></div>)}
  </div>;
}
