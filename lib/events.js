const f = (d, o) => new Date(d + "T00:00:00").toLocaleDateString("en-IN", o);
const DMY = { day: "numeric", month: "long", year: "numeric" }, DM = { day: "numeric", month: "long" };
export function range(s, e) {
  if (!s) return "";
  if (!e || e === s) return f(s, DMY);
  const a = new Date(s + "T00:00:00"), b = new Date(e + "T00:00:00");
  if (a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth()) return `${a.getDate()}–${f(e, DMY)}`;
  if (a.getFullYear() === b.getFullYear()) return `${f(s, DM)} – ${f(e, DMY)}`;
  return `${f(s, DMY)} – ${f(e, DMY)}`;
}
export const isPast = (e) => !!(e.endDate || e.date) && (e.endDate || e.date) < new Date().toISOString().slice(0, 10);
export const byDate = (a, b) => (a.date || "9").localeCompare(b.date || "9");
