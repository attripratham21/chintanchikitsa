import { collection, getDocs, query, where, doc, getDoc } from "firebase/firestore";
import { db } from "./firebase";
import STATIC from "./posts-static";
export async function getPosts(all = false) {
  let fs = [];
  try {
    const col = collection(db(), "posts");
    const s = await getDocs(all ? col : query(col, where("published", "==", true)));
    fs = s.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) { if (all) throw e; }
  return (all ? fs : [...fs, ...STATIC]).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
}
export async function getPost(id) {
  const st = STATIC.find((p) => p.id === id);
  if (st) return st;
  try { const s = await getDoc(doc(db(), "posts", id)); return s.exists() ? { id: s.id, ...s.data() } : null; } catch (e) { return null; }
}
