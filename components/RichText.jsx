// Simple writing format: blank line = new paragraph, "## " heading, "### " sub-heading, "- " bullet list
export default function RichText({ text = "" }) {
  const t = text.replace(/^(#{2,3} .*)\n(?!\n)/gm, "$1\n\n");
  return t.split(/\n\s*\n/).map((b, i) => {
    b = b.trim(); if (!b) return null;
    if (b.startsWith("## ")) return <h2 key={i} style={{ marginTop: "1.8em" }}>{b.slice(3)}</h2>;
    if (b.startsWith("### ")) return <h3 key={i} style={{ marginTop: "1.2em", marginBottom: ".2em" }}>{b.slice(4)}</h3>;
    const ls = b.split("\n");
    if (ls.every((l) => l.trim().startsWith("- "))) return <ul key={i} className="ticks" style={{ maxWidth: "none" }}>{ls.map((l) => <li key={l}>{l.trim().slice(2)}</li>)}</ul>;
    return <p key={i}>{b}</p>;
  });
}
