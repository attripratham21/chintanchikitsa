export const WA = "919646118555";
export const EMAIL = "chintanchikitsa@gmail.com";
export const mailLink = (subject = "", body = "") => `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
export const waLink = (t = "") => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
export const ytId = (u) => ((u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1] || null;
export const fmt = (ms) => (ms ? new Date(ms).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) : "");
export function compress(file, max = 1200) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onload = () => {
      const i = new Image();
      i.onload = () => {
        const k = Math.min(1, max / Math.max(i.width, i.height));
        const c = document.createElement("canvas");
        c.width = i.width * k; c.height = i.height * k;
        c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
        let q = 0.82, o = c.toDataURL("image/jpeg", q);
        while (o.length > 750000 && q > 0.3) { q -= 0.1; o = c.toDataURL("image/jpeg", q); }
        res(o);
      };
      i.onerror = rej; i.src = r.result;
    };
    r.onerror = rej; r.readAsDataURL(file);
  });
}
