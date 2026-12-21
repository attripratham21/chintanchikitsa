"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
export default function Login() {
  const r = useRouter(); const [e, setE] = useState(""); const [p, setP] = useState(""); const [m, setM] = useState("");
  const go = async (ev) => { ev.preventDefault(); try { await signInWithEmailAndPassword(auth(), e, p); r.push("/admin"); } catch (x) { setM("Login failed. Check your details."); } };
  return <section className="pg" style={{ paddingTop: 80 }}><form className="form wrap" style={{ maxWidth: 420 }} onSubmit={go}>
    <h2>Admin</h2><label>Email</label><input type="email" required value={e} onChange={(x) => setE(x.target.value)} />
    <label>Password</label><input type="password" required value={p} onChange={(x) => setP(x.target.value)} />
    <p style={{ color: "#a33" }}>{m}</p><button className="btn">Sign in</button></form></section>;
}
