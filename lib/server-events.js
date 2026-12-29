import STATIC from "./events-static";
import { byDate } from "./events";
const pid = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID, key = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
const base = `https://firestore.googleapis.com/v1/projects/${pid}/databases/(default)/documents`;
const val = (v) => ("stringValue" in v ? v.stringValue : "integerValue" in v ? Number(v.integerValue) : "doubleValue" in v ? v.doubleValue : "booleanValue" in v ? v.booleanValue : "timestampValue" in v ? Date.parse(v.timestampValue) : null);
const toEvent = (d) => ({ id: d.name.split("/").pop(), ...Object.fromEntries(Object.entries(d.fields || {}).map(([k, v]) => [k, val(v)])) });
export async function allEvents() {
  let fs = [];
  if (pid && key) {
    try {
      const r = await fetch(`${base}:runQuery?key=${key}`, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(5000),
        body: JSON.stringify({ structuredQuery: { from: [{ collectionId: "events" }], where: { fieldFilter: { field: { fieldPath: "published" }, op: "EQUAL", value: { booleanValue: true } } } } }),
      });
      if (r.ok) fs = (await r.json()).filter((x) => x.document).map((x) => toEvent(x.document));
    } catch (e) {}
  }
  return [...fs, ...STATIC].sort(byDate);
}
export async function oneEvent(id) {
  const st = STATIC.find((e) => e.id === id);
  if (st) return st;
  if (!pid || !key) return null;
  try {
    const r = await fetch(`${base}/events/${encodeURIComponent(id)}?key=${key}`, { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return null;
    const e = toEvent(await r.json());
    return e.published === false ? null : e;
  } catch (e) { return null; }
}
