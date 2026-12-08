/**
 * Copies the SEO tags of every page from the live WordPress site (The SEO Framework plugin)
 * into src/data/seo.json, so the new pages keep the same titles, descriptions, share images
 * and Google structured data (JSON-LD).
 *
 * 1. npm run dev, open http://localhost:4321/__receive and run window.__seoCollect(paths)
 *    from scripts/seo-collect-browser.js. It saves scripts/seo-live.json.
 * 2. node scripts/seo-import.mjs
 *
 * Image links are changed from /wp-content/uploads/ to /uploads/. A link to an image that is
 * not in public/ is replaced with the site logo, so no page shares a broken picture.
 */
import fs from "node:fs";
import path from "node:path";

const SITE = "https://threesinha.lk";
const LOGO = `${SITE}/uploads/2020/02/three-sinha-logo.avif`;
const input = process.argv[2] || "scripts/seo-live.json";
const output = process.argv[3] || "src/data/seo.json";

/** meta tags we keep (everything else in the WordPress head is plugin noise) */
const KEEP = /^(description|robots|og:.+|article:.+|twitter:.+)$/;

const missing = new Set();
const fixUrl = (url) =>
  url.replace(/https?:(\\?\/)\1threesinha\.lk\1wp-content\1uploads\1([^"\s]+)/g, (all, slash, rest) => {
    const file = rest.replace(/\\\//g, "/");
    if (!fs.existsSync(path.join("public/uploads", decodeURIComponent(file)))) {
      missing.add(file);
      return slash === "/" ? LOGO : LOGO.replace(/\//g, "\\/");
    }
    return `${SITE}${slash}uploads${slash}${rest}`;
  });

const pages = JSON.parse(fs.readFileSync(input, "utf8"));
const seo = {};
for (const p of pages) {
  const key = "/" + p.path;
  if (p.status !== 200) {
    // gone from the live site: keep the page but ask search engines not to list it
    seo[key] = { robots: "noindex", meta: [], schema: [] };
    continue;
  }
  seo[key] = {
    title: p.title,
    meta: p.meta.filter(([, k]) => KEEP.test(k)).map(([attr, k, v]) => [attr, k, fixUrl(v)]),
    schema: p.schema.map((s) => fixUrl(s.trim())),
  };
}

fs.writeFileSync(output, JSON.stringify(seo, null, 1) + "\n");
console.log(`${Object.keys(seo).length} pages -> ${output}`);
if (missing.size) console.log(`images not in public/uploads (logo used instead):\n  ${[...missing].join("\n  ")}`);
