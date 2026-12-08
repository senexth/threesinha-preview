/**
 * Whole-site check against the live WordPress site. Run in http://localhost:4321/__receive (npm run dev):
 *   await import("/scripts/site-compare-browser.js");
 *   window.__siteCompare(["", "about/", ...]).then(console.log)
 * For each page, loaded fresh at 1440 / 1024 / 390 px wide, it compares the page height and the visible text
 * with the live page, and lists images and internal links that are broken on our page.
 * Results are kept in window.__siteCompareResults and saved to scripts/site-compare.json.
 */
const WIDTHS = [1440, 1024, 390];

const frame = async (src, width) => {
  const f = document.createElement("iframe");
  f.style.cssText = `position:fixed;left:-20000px;top:0;height:900px;border:0;width:${width}px`;
  const loaded = Promise.race([new Promise((r) => (f.onload = r)), new Promise((r) => setTimeout(r, 60000))]);
  f.src = src;
  document.body.appendChild(f);
  await loaded;
  return f;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const words = (t) => (t || "").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').toLowerCase().match(/[\p{L}\p{N}']+/gu) || [];

/** words in a but not in b (counting repeats) */
const missing = (a, b) => {
  const left = new Map();
  for (const w of b) left.set(w, (left.get(w) || 0) + 1);
  const out = [];
  for (const w of a) {
    const n = left.get(w) || 0;
    if (n) left.set(w, n - 1);
    else out.push(w);
  }
  return out;
};

const measure = async (f, isLive) => {
  const d = f.contentDocument;
  const w = f.contentWindow;
  if (isLive) {
    d.querySelectorAll(".elementor-invisible").forEach((e) => e.classList.remove("elementor-invisible"));
    d.querySelectorAll("img[loading=lazy]").forEach((i) => i.removeAttribute("loading"));
    // popups and cookie bars are not page content
    d.querySelectorAll(".pum-overlay, .pum").forEach((e) => e.remove());
  } else {
    d.querySelectorAll("[data-popup]").forEach((e) => e.remove());
    d.querySelectorAll("[data-anim]").forEach((e) => e.classList.add("ts-animated"));
  }
  // scroll through once so lazy images load
  for (let y = 0; y < d.documentElement.scrollHeight; y += 800) { w.scrollTo(0, y); await sleep(60); }
  w.scrollTo(0, 0);
  await sleep(1500);
  const main = isLive ? d.querySelector("#content") : d.querySelector("main#content");
  return {
    height: d.documentElement.scrollHeight,
    main: main ? Math.round(main.getBoundingClientRect().height) : 0,
    text: main ? main.innerText : "",
    d,
  };
};

const checkOurs = async (d) => {
  const badImages = [...d.querySelectorAll("main img")]
    .filter((i) => i.currentSrc && i.complete && i.naturalWidth === 0)
    .map((i) => i.getAttribute("src"));
  const links = [...new Set([...d.querySelectorAll("a[href^='/']")].map((a) => a.getAttribute("href").split("#")[0]).filter(Boolean))];
  return { badImages, links };
};

window.__siteCompare = async (paths, concurrency = 3, settle = 2500) => {
  const results = (window.__siteCompareResults = []);
  const allLinks = new Set();
  const one = async (p) => {
    const row = { path: p, widths: {} };
    try {
      // a fresh load per width: the old site sets some sizes with JavaScript on load only
      for (const W of WIDTHS) {
        const live = await frame("/__proxy?u=" + encodeURIComponent("https://threesinha.lk/" + p), W);
        const ours = await frame("/" + p, W);
        await sleep(settle);
        const a = await measure(live, true);
        const b = await measure(ours, false);
        row.widths[W] = { live: a.height, ours: b.height, diff: b.height - a.height, mainLive: a.main, mainOurs: b.main };
        if (W === WIDTHS[0]) {
          const lw = words(a.text), ow = words(b.text);
          row.missingWords = missing(lw, ow).slice(0, 25);
          row.extraWords = missing(ow, lw).slice(0, 25);
          const c = await checkOurs(b.d);
          row.badImages = c.badImages;
          c.links.forEach((l) => allLinks.add(l));
        }
        live.remove();
        ours.remove();
      }
    } catch (e) {
      row.error = String(e);
    }
    results.push(row);
  };
  const q = [...paths];
  await Promise.all(Array.from({ length: concurrency }, async () => { while (q.length) await one(q.shift()); }));

  // every internal link must open a page (or a file) on our site
  const brokenLinks = [];
  for (const l of allLinks) {
    try {
      const r = await fetch(l, { method: "HEAD" });
      if (!r.ok) brokenLinks.push(`${l} (${r.status})`);
    } catch (e) {
      brokenLinks.push(`${l} (${e})`);
    }
  }
  results.sort((a, b) => a.path.localeCompare(b.path));
  const report = { results, brokenLinks, checkedLinks: allLinks.size };
  await fetch("/__save-extract?name=site-compare", { method: "POST", body: JSON.stringify(report) });
  return `${results.length} pages, ${brokenLinks.length} broken links of ${allLinks.size}`;
};
