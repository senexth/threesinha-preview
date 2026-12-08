// @ts-check
import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * Dev-only helper used once to import the product pages from the old WordPress site.
 *  GET  /__proxy?u=<url>  -> fetches a threesinha.lk page server-side (so the browser sees it as same-origin)
 *  GET  /__receive        -> page that loads scripts/extract-browser.js; run window.__run(urls) there
 *  POST /__save-extract   -> writes the extracted data to scripts/products-extract.json
 *  POST /__fetch-media    -> downloads the listed files into public/uploads/ (or public/online-visualizer/)
 * It is never part of the production build.
 */
function extractReceiver() {
  return {
    name: "extract-receiver",
    apply: /** @type {const} */ ("serve"),
    configureServer(server) {
      server.middlewares.use("/__proxy", async (req, res) => {
        try {
          const u = new URL(req.url || "", "http://x").searchParams.get("u") || "";
          if (!u.startsWith("https://threesinha.lk/")) { res.statusCode = 400; return res.end("bad url"); }
          const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } });
          let html = await r.text();
          html = html.replace(/<head([^>]*)>/i, `<head$1><base href="${u}">`);
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(html);
        } catch (e) {
          res.statusCode = 500;
          res.end(String(e));
        }
      });
      server.middlewares.use("/__receive", (_req, res) => {
        const tools = fs.readFileSync(path.resolve("scripts/extract-browser.js"), "utf8");
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(`<!doctype html><title>receiver</title><p id="s">ready</p><script>${tools}
          window.__run = async (urls) => {
            const s = document.getElementById("s");
            const all = [];
            for (const [i, url] of urls.entries()) {
              s.textContent = (i + 1) + " / " + urls.length + " " + url;
              const [r] = await window.__extract(["/__proxy?u=" + encodeURIComponent(url)], { wait: 1500 });
              r.url = url;
              all.push(r.error ? r : window.__compact(r));
            }
            const body = JSON.stringify(all);
            const res = await fetch("/__save-extract", { method: "POST", body });
            s.textContent = "saved: " + (await res.text()) + ", errors: " + all.filter((r) => r.error).length;
            return s.textContent;
          };
        </script>`);
      });
      // POST a list of https://threesinha.lk/wp-content/uploads/... URLs (one per line);
      // each file is saved to public/uploads/<same path>. Files already there are skipped.
      server.middlewares.use("/__fetch-media", (req, res) => {
        if (req.method !== "POST") return res.end("POST only");
        let body = "";
        req.on("data", (c) => (body += c));
        req.on("end", async () => {
          // wp-content/uploads -> public/uploads, online-visualizer -> public/online-visualizer,
          // the WP Job Manager icon font -> public/fonts
          const ROOTS = [
            ["/wp-content/uploads/", "public/uploads"],
            ["/online-visualizer/", "public/online-visualizer"],
            ["/wp-content/plugins/wp-job-manager/assets/dist/fonts/", "public/fonts"],
          ];
          const urls = body.split("\n").map((u) => u.trim()).filter((u) => ROOTS.some(([p]) => u.startsWith("https://threesinha.lk" + p)));
          const failed = [];
          let saved = 0, skipped = 0;
          const queue = [...urls];
          const worker = async () => {
            while (queue.length) {
              const u = queue.shift();
              const pathname = decodeURIComponent(new URL(u).pathname);
              const [prefix, dir] = ROOTS.find(([p]) => pathname.startsWith(p));
              const file = path.resolve(dir, pathname.slice(prefix.length));
              if (!file.startsWith(path.resolve(dir))) { failed.push(u + " (bad path)"); continue; }
              if (fs.existsSync(file)) { skipped++; continue; }
              try {
                const r = await fetch(u, { headers: { "user-agent": "Mozilla/5.0" } });
                if (!r.ok) { failed.push(u + " (" + r.status + ")"); continue; }
                fs.mkdirSync(path.dirname(file), { recursive: true });
                fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
                saved++;
              } catch (e) {
                failed.push(u + " (" + e + ")");
              }
            }
          };
          await Promise.all(Array.from({ length: 6 }, worker));
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify({ total: urls.length, saved, skipped, failed }));
        });
      });
      server.middlewares.use("/__save-extract", (req, res) => {
        if (req.method !== "POST") return res.end("POST only");
        const chunks = [];
        req.on("data", (c) => chunks.push(c));
        req.on("end", () => {
          const name = new URL(req.url || "", "http://x").searchParams.get("name") || "products-extract";
          if (!/^[a-z0-9-]+$/.test(name)) return res.end("bad name");
          const file = path.resolve(`scripts/${name}.json`);
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, Buffer.concat(chunks));
          res.end(String(fs.statSync(file).size) + " bytes");
        });
      });
    },
  };
}

/** Pages that should not be in the sitemap: redirects, and pages marked noindex in src/data/seo.json */
const seo = JSON.parse(fs.readFileSync("src/data/seo.json", "utf8"));
const NOT_IN_SITEMAP = new Set([
  "/promotions/",
  ...Object.keys(seo).filter((p) => /noindex/.test(seo[p].robots || "")),
]);

export default defineConfig({
  site: "https://threesinha.lk",
  output: "static",
  // WordPress URLs end with a slash (/about/), keep them identical for SEO
  trailingSlash: "always",
  integrations: [sitemap({ filter: (page) => !NOT_IN_SITEMAP.has(new URL(page).pathname) })],
  // old WordPress addresses that moved
  redirects: {
    "/blog": "/blogs/",
    "/products/aluminium-fabrications-and-sensor-doors": "/products/tempered-glass-and-shower-cubicles/",
    // WordPress post lists (categories, authors, formats): the same posts are listed on Events
    "/author/admin": "/events/",
    "/author/threesinha": "/events/",
    "/author/developer_ladderglobal": "/events/",
    "/category/event": "/events/",
    "/category/blog": "/events/",
    "/category/uncategorized": "/events/",
    "/type/image": "/events/",
    // old test pages and WordPress template pages
    "/home2": "/",
    "/launch": "/",
    "/test": "/",
    "/test-widget": "/",
    "/elementor-5573": "/",
    "/portfolio": "/",
    "/elementor-hf/footer": "/",
    "/elementor-hf/footer-after-sales": "/",
    "/elementor-hf/8045": "/",
    "/astra-advanced-hook/header": "/",
    "/metform-form/roller-doors": "/roller-doors/",
  },
  vite: {
    plugins: [tailwindcss(), extractReceiver()],
  },
});
