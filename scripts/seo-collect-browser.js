/**
 * Paste into the console of http://localhost:4321/__receive (npm run dev), then run
 *   await window.__seoCollect(["", "about/", "products/roller-doors/", ...])
 * Reads each live page through /__proxy and saves its SEO tags to scripts/seo-live.json.
 * Then run: node scripts/seo-import.mjs
 */
window.__seoCollect = async (paths, concurrency = 6) => {
  const out = [];
  const one = async (p) => {
    try {
      const r = await fetch("/__proxy?u=" + encodeURIComponent("https://threesinha.lk/" + p));
      const html = await r.text();
      const d = new DOMParser().parseFromString(html, "text/html");
      const notFound = /<title>Page not found/i.test(html);
      out.push({
        path: p,
        status: notFound ? 404 : r.status,
        title: d.title,
        meta: [...d.head.querySelectorAll("meta[name], meta[property]")].map((m) => [
          m.hasAttribute("property") ? "property" : "name",
          m.getAttribute("property") || m.getAttribute("name"),
          m.getAttribute("content") || "",
        ]),
        schema: [...d.querySelectorAll('script[type="application/ld+json"]')].map((s) => s.textContent),
      });
    } catch (e) {
      out.push({ path: p, status: 0, error: String(e) });
    }
  };
  const queue = [...paths];
  await Promise.all(Array.from({ length: concurrency }, async () => { while (queue.length) await one(queue.shift()); }));
  out.sort((a, b) => a.path.localeCompare(b.path));
  const res = await fetch("/__save-extract?name=seo-live", { method: "POST", body: JSON.stringify(out) });
  return `${out.length} pages, ${out.filter((x) => x.status !== 200).length} not 200, saved ${await res.text()}`;
};
