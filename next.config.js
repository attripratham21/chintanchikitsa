const to = (h) => ({ destination: "/what-we-do" + h, permanent: true });
module.exports = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/blog/view", has: [{ type: "query", key: "id", value: "(?<id>.+)" }], destination: "/blog/:id", permanent: true },
      { source: "/how-it-works", ...to("#how-it-works") }, { source: "/lexicon", ...to("#lexicon") }, { source: "/pathways", ...to("#pathways") },
      { source: "/field-notes", ...to("#field-notes") }, { source: "/diagnostic", ...to("#diagnostic") }, { source: "/enterprise", ...to("#enterprise") },
    ];
  },
};
