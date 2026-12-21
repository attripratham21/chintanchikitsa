import c from "./content.json";
export const noteById = (id) => c.notes.find((n) => n.id === id);
export const PATHS = [
  { slug: "inherited-burdens", name: "Inherited Burdens", phrase: "Lineage patterns", blurb: "You can carry a weight that never belonged to your generation.", notes: ["case-i", "field-v", "field-vii"] },
  { slug: "unspoken-in-the-room", name: "The Unspoken in the Room", phrase: "Family & workplace dynamics", blurb: "Unseen loyalties shape what you build, what you endure, and what you outgrow.", notes: ["field-iv", "field-vi", "case-iii"] },
  { slug: "somatic-memory", name: "Somatic Memory", phrase: "Breath, body, and nervous system load", blurb: "What the mind rationalizes, the body and emotional field remember.", notes: ["case-ii", "field-viii", "field-ix"] },
  { slug: "root-resonance", name: "Root Resonance", phrase: "Unraveling recurring loops", blurb: "What you cannot resolve by force is often waiting to be seen at the root.", notes: ["case-i", "case-ii", "case-iii"] },
];
