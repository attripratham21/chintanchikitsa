import STATIC from "./posts-static";
// Reads published posts from Firestore on the server (REST, no login needed), merged with built-in posts.
const pid = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const base = `https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents`;
const val = (v) => ("stringValue" in v ? v.stringValue : "integerValue" in v ? Number(v.integerValue) : "doubleValue" in v ? v.doubleValue : "booleanValue" in v ? v.booleanValue : "timestampValue" in v ? Date.parse(v.timestampValue) : null);
const toPost = (d) => ({ id: d.name.split("/").pop(), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, val(v)])) });
const sort = (a) => a.sort((x, y) => (y.createdAt || 0) - (x.createdAt || 0));
export async function allPosts() {
  let fs = [];
  if (pid && key) {
    try {
      const r = await fetch(`${base}:runQuery?key=${key}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(5000),
        body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "posts" }], where: { fieldFilter: { field: { fieldPath: "published" }, op: "EQUAL", value: { booleanValue: true } } } } }),
      });
      if (r.ok) fs = (await r.json()).filter((x) => x.document).map((x) => toPost(x.document));
    } catch (e) {}
  }
  return sort([...fs, ...STATIC]);
}
export async function onePost(id) {
  const st = STATIC.find((p) => p.id === id);
  if (st) return st;
  if (!pid || !key) return null;
  try {
    const r = await fetch(`${base}/posts/${encodeURIComponent(id)}?key=${key}`, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const p = toPost(await r.json());
    return p.published === false ? null : p;
  } catch (e) { return null; }
}
