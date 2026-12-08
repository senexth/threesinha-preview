/**
 * Converts the product-page snapshot (extracted from the live WordPress site)
 * into one JSON file per page in src/data/pages/.
 *
 *   node scripts/import-pages.mjs path/to/products-extract.json [output folder]
 *   (default output folder: src/data/pages)
 *
 * Each output file has: path, title, description, ogImage, html, css.
 * html  = the page content markup, with every element given a class "nX"
 * css   = desktop rules + tablet (<=1024px) and mobile (<=767px) overrides
 */
import fs from "node:fs";
import path from "node:path";

const input = process.argv[2];
if (!input) {
  console.error("Usage: node scripts/import-pages.mjs <extract.json> [output folder]");
  process.exit(1);
}
const OUT_DIR = path.resolve(process.argv[3] || "src/data/pages");
fs.mkdirSync(OUT_DIR, { recursive: true });

const SITE = "https://threesinha.lk";

// value to use when a breakpoint removes a property that desktop had set
const RESET = {
  display: "block", width: "auto", "max-width": "none", "min-height": "0px",
  "padding-top": "0px", "padding-right": "0px", "padding-bottom": "0px", "padding-left": "0px",
  "margin-top": "0px", "margin-right": "0px", "margin-bottom": "0px", "margin-left": "0px",
  "background-color": "transparent", "background-image": "none", "background-size": "auto",
  "background-position": "0% 0%", "background-repeat": "repeat",
  "border-top-width": "0px", "border-right-width": "0px", "border-bottom-width": "0px", "border-left-width": "0px",
  "border-top-style": "none", "border-right-style": "none", "border-bottom-style": "none", "border-left-style": "none",
  "border-top-left-radius": "0px", "border-top-right-radius": "0px", "border-bottom-left-radius": "0px", "border-bottom-right-radius": "0px",
  "box-shadow": "none", "flex-direction": "row", "flex-wrap": "nowrap", "justify-content": "normal",
  "align-items": "normal", "align-content": "normal", "align-self": "auto", "flex-grow": "0", "flex-shrink": "1",
  "flex-basis": "auto", "row-gap": "normal", "column-gap": "normal", order: "0", position: "static",
  top: "auto", right: "auto", bottom: "auto", left: "auto", "z-index": "auto", overflow: "visible",
  transform: "none", "object-fit": "fill", "vertical-align": "baseline", float: "none", clear: "none",
  height: "auto", "grid-template-columns": "none", "table-layout": "auto", "column-count": "auto",
};

const INLINE = /^inline(?!-block|-flex|-grid)/;

/** turn one element's captured values into CSS declarations (ps = parent's values) */
function toDecls(n, s, tag, ps, attrs, empty) {
  if (!s) return {};
  const d = {};
  for (const [k, v] of Object.entries(s)) {
    if (k.startsWith("__")) continue;
    d[k] = v;
  }
  const disp = s.display ?? "";
  const abs = /absolute|fixed/.test(s.position || "");
  const gridItem = !abs && /grid/.test(ps?.display || "");
  const flexItem = !abs && /flex/.test(ps?.display || "");
  const floated = s.float && s.float !== "none";
  // boxes that would shrink to their content unless told their width
  const shrinks = flexItem || floated || /^(inline-(block|flex|grid)|table)$/.test(disp);
  const maxPx = /px$/.test(s["max-width"] || "") ? parseFloat(s["max-width"]) : null;
  const stretchedAbs = abs && s.left && s.left !== "auto" && s.right && s.right !== "auto";
  // widths
  if (tag === "svg") {
    if (s.__wpx != null) d.width = `${s.__wpx}px`;
    if (s.__h != null) d.height = `${s.__h}px`;
  } else if (tag === "img" || tag === "video") {
    if (s.__w != null) d.width = `${s.__w}%`;
    // keep the live height when the theme forces one (cropped / stretched images)
    const ratio = attrs && attrs.w && attrs.h ? attrs.h / attrs.w : null;
    const forced = s.__h != null && s.__wpx && (ratio ? Math.abs(s.__wpx * ratio - s.__h) > 2 : (s["object-fit"] && s["object-fit"] !== "fill"));
    d.height = forced ? `${s.__h}px` : "auto";
  } else if (tag === "iframe") {
    if (s.__w != null) d.width = `${s.__w}%`;
    if (s.__h != null) d.height = `${s.__h}px`;
  } else if (attrs?.textless && /^pre/.test(s["white-space"] || "") && s.__wpx != null) {
    // Google Docs "tab spans": their tab characters were lost, so keep the space they took
    d.display = "inline-block";
    d.width = `${s.__wpx}px`;
  } else if (INLINE.test(disp) || stretchedAbs || gridItem) {
    // width comes from content / offsets / grid columns
  } else if (flexItem && tag === "span" && !attrs?.textless && s.__w != null && Math.abs(s.__w - 100) > 0.5) {
    // text inside a flex box (icon list text, button text): a rounded percentage can be a
    // fraction of a pixel too narrow and wrap the text, so allow 1px more
    d.width = `calc(${s.__w}% + 1px)`;
  } else if (s.__w != null && s.__wpx === 0) {
    // measured 0 wide (e.g. an image that hadn't loaded yet): let the content decide
  } else if (s.__w == null || Math.abs(s.__w - 100) <= 0.5 || (maxPx && Math.abs(s.__wpx - maxPx) < 1)) {
    // form controls don't stretch on their own, even as blocks
    if (shrinks || abs || /^(input|select|textarea|button)$/.test(tag)) d.width = "100%";
  } else {
    d.width = `${s.__w}%`;
  }
  // tables: keep the measured column widths
  if (disp === "table") d["table-layout"] = "fixed";
  // boxes whose height was fixed by the old site's CSS
  if (s.__hfix != null && !/^(img|svg|iframe|video)$/.test(tag)) d.height = `${s.__hfix}px`;
  // empty boxes (colour swatches, spacers) keep their height
  if (!/^(img|svg|iframe|video)$/.test(tag) && empty && s.__h != null && !INLINE.test(disp)) d.height = `${s.__h}px`;
  // centred boxes: equal px margins on both sides -> auto
  const ml = d["margin-left"], mr = d["margin-right"];
  if (ml && ml === mr && parseFloat(ml) > 0 && (d["max-width"] && d["max-width"] !== "none" || (s.__w != null && s.__w < 99.5))) {
    d["margin-left"] = "auto";
    d["margin-right"] = "auto";
  }
  // absolute URLs inside background images stay absolute
  return d;
}

const declString = (d) =>
  Object.entries(d)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");

function buildCss(styles, tags, parents, info) {
  const rules = { d: [], t: [], m: [] };
  const state = { d: {}, t: {}, m: {} };
  for (const n of Object.keys(styles.d)) {
    const tag = tags[n];
    const dRaw = styles.d[n] || {};
    const tRaw = { ...dRaw, ...(styles.t[n] || {}) };
    const mRaw = { ...dRaw, ...(styles.m[n] || {}) };
    for (const raw of [tRaw, mRaw]) for (const k of Object.keys(raw)) if (raw[k] === null) delete raw[k];
    const pn = parents[n];
    const pick = (bp) => (pn == null ? null : { ...styles.d[pn], ...(bp === "d" ? {} : styles[bp][pn] || {}) });
    const a = info[n] || {};
    state.d[n] = toDecls(n, dRaw, tag, pick("d"), a, a.empty);
    state.t[n] = toDecls(n, tRaw, tag, pick("t"), a, a.empty);
    state.m[n] = toDecls(n, mRaw, tag, pick("m"), a, a.empty);
  }
  // grids: the snapshot has no column template, so work it out from the first child's width
  const kids = {};
  for (const [c, p] of Object.entries(parents)) if (p != null) (kids[p] ||= []).push(c);
  for (const n of Object.keys(state.d)) {
    for (const bp of ["d", "t", "m"]) {
      const own = bp === "d" ? styles.d[n] : { ...styles.d[n], ...(styles[bp][n] || {}) };
      if (!own || !/grid/.test(own.display || "")) continue;
      const first = (kids[n] || []).map((c) => (bp === "d" ? styles.d[c] : { ...styles.d[c], ...(styles[bp][c] || {}) })).find((k) => k && k.display !== "none");
      let cols = own.__cols || 1;
      if (!own.__cols && first && first.__w != null && first.__w > 0) {
        const gap = parseFloat(own["column-gap"]) || 0;
        const pw = first.__wpx / (first.__w / 100);
        cols = Math.max(1, Math.round((pw + gap) / (first.__wpx + gap)));
      }
      state[bp][n]["grid-template-columns"] = `repeat(${cols}, minmax(0, 1fr))`;
    }
  }
  const diff = (from, to) => {
    const out = {};
    for (const [k, v] of Object.entries(to)) if (from[k] !== v) out[k] = v;
    for (const k of Object.keys(from)) if (!(k in to)) out[k] = RESET[k] ?? "initial";
    return out;
  };
  for (const n of Object.keys(state.d)) {
    const sel = `.ip .n${n}`;
    const d = state.d[n];
    if (Object.keys(d).length) rules.d.push(`${sel}{${declString(d)}}`);
    const t = diff(d, state.t[n]);
    if (Object.keys(t).length) rules.t.push(`${sel}{${declString(t)}}`);
    const m = diff(state.t[n], state.m[n]);
    if (Object.keys(m).length) rules.m.push(`${sel}{${declString(m)}}`);
  }
  return [
    rules.d.join(""),
    rules.t.length ? `@media (max-width:1024px){${rules.t.join("")}}` : "",
    rules.m.length ? `@media (max-width:767px){${rules.m.join("")}}` : "",
  ].join("");
}

function convertHtml(html, styles) {
  const tags = {};
  for (const m of html.matchAll(/<([a-zA-Z0-9]+)[^>]*?\sdata-n="(\d+)"/g)) tags[m[2]] = m[1].toLowerCase();
  // width/height attributes, and whether the element is empty
  const info = {};
  for (const m of html.matchAll(/<([a-zA-Z0-9]+)([^>]*?)\sdata-n="(\d+)"([^>]*)>(\s*)<\/\1>|<([a-zA-Z0-9]+)([^>]*?)\sdata-n="(\d+)"([^>]*)>/g)) {
    const n = m[3] ?? m[8];
    const attrs = (m[2] ?? m[7]) + (m[4] ?? m[9]);
    const w = attrs.match(/\swidth="(\d+)"/), h = attrs.match(/\sheight="(\d+)"/);
    info[n] = { w: w ? +w[1] : null, h: h ? +h[1] : null, empty: m[3] != null };
  }
  // parent element number of every numbered element
  const parents = {};
  const VOID = /^(img|br|hr|input|source|wbr|meta|link|area|col|embed|track)$/i;
  const stack = [];
  const hasText = new Set();
  let last = 0;
  for (const m of html.matchAll(/<(\/?)([a-zA-Z0-9]+)([^>]*?)(\/?)>/g)) {
    const [, close, tag, attrs, self] = m;
    // text since the previous tag belongs to every element still open
    if (html.slice(last, m.index).replace(/&nbsp;/g, "x").trim()) for (const x of stack) if (x.n != null) hasText.add(x.n);
    last = m.index + m[0].length;
    if (/^img$/i.test(tag)) for (const x of stack) if (x.n != null) hasText.add(x.n);
    if (close) {
      const i = stack.map((x) => x.tag).lastIndexOf(tag.toLowerCase());
      if (i >= 0) stack.length = i;
      continue;
    }
    const nm = attrs.match(/\sdata-n="(\d+)"/);
    if (nm) {
      const up = [...stack].reverse().find((x) => x.n != null);
      parents[nm[1]] = up ? up.n : null;
    }
    if (!self && !VOID.test(tag)) stack.push({ tag: tag.toLowerCase(), n: nm ? nm[1] : null });
  }
  for (const n of Object.keys(info)) info[n].textless = !hasText.has(n);
  let out = html
    // data-n -> class (merge with Font Awesome classes when present)
    .replace(/<([a-zA-Z0-9]+)([^>]*?)\sdata-n="(\d+)"/g, (all, tag, attrs, n) => {
      const cls = attrs.match(/\sclass="([^"]*)"/);
      if (cls) return `<${tag}${attrs.replace(cls[0], ` class="n${n} ${cls[1]}"`)}`;
      return `<${tag}${attrs} class="n${n}"`;
    })
    // images come from our own copy of wp-content/uploads
    .replace(/(?:https?:\/\/threesinha\.lk)?\/wp-content\/uploads\//g, "/uploads/")
    // internal page links become relative
    .replace(/href="https:\/\/threesinha\.lk(\/(?!wp-content)[^"]*)"/g, 'href="$1"')
    .replace(/<!--[\s\S]*?-->/g, "");
  return { html: out, tags, parents, info };
}

const pages = JSON.parse(fs.readFileSync(input, "utf8"));

// Scroll animations, number counters and carousels found on the old pages
// (scripts/animations.json, keyed by page path). Each entry points at an element
// number; the element gets data-* markers that src/components/ui/Animations.astro uses.
const ANIM_FILE = path.resolve("scripts/animations.json");
const animations = fs.existsSync(ANIM_FILE) ? JSON.parse(fs.readFileSync(ANIM_FILE, "utf8")) : {};

function addMarkers(html, info, pagePath) {
  if (!info) return html;
  let skipped = 0;
  const mark = (n, tag, attrs) => {
    if (n == null) return;
    const re = new RegExp(`<([a-zA-Z0-9]+)([^>]*?)\\sdata-n="${n}"`);
    const m = html.match(re);
    if (!m || (tag && m[1].toLowerCase() !== tag)) {
      skipped++;
      return;
    }
    html = html.replace(re, `<${m[1]}${m[2]} ${attrs} data-n="${n}"`);
  };
  for (const [n, tag, name, delay, speed] of info.anim || []) {
    mark(n, tag, `data-anim="${name}"${delay ? ` data-anim-delay="${delay}"` : ""}${speed ? ` data-anim-speed="${speed}"` : ""}`);
  }
  for (const [n, tag, to, from, duration, delimiter] of info.counter || []) {
    mark(n, tag, `data-counter="${to}" data-counter-from="${from}" data-counter-duration="${duration}" data-counter-delimiter="${delimiter}"`);
  }
  for (const o of info.owl || []) {
    mark(o.root, null, `data-owl="${o.perRow.join(",")}"`);
    mark(o.outer, null, "data-owl-outer");
    mark(o.stage, null, "data-owl-stage");
    for (const i of o.items) mark(i, null, "data-owl-item");
    mark(o.prev, null, "data-owl-prev");
    mark(o.next, null, "data-owl-next");
  }
  if (skipped) console.warn(`${pagePath}: ${skipped} animation markers did not match and were skipped`);
  return html;
}
let ok = 0;
for (const p of pages) {
  if (p.error) {
    console.warn("skipped", p.url, p.error);
    continue;
  }
  const urlPath = new URL(p.url).pathname.replace(/^\/|\/$/g, "");
  const { html, tags, parents, info } = convertHtml(addMarkers(p.html, animations[urlPath], urlPath), p.styles);
  const css = buildCss(p.styles, tags, parents, info).replace(/(?:https?:\/\/threesinha\.lk)?\/wp-content\/uploads\//g, "/uploads/");
  const file = path.join(OUT_DIR, urlPath.replace(/\//g, "__") + ".json");
  fs.writeFileSync(
    file,
    JSON.stringify(
      {
        path: urlPath,
        title: p.title,
        description: p.description,
        ogImage: (p.ogImage || "").replace(/^https?:\/\/threesinha\.lk\/wp-content\/uploads\//, "/uploads/"),
        html,
        css,
      },
      null,
      0,
    ),
  );
  ok++;
}
console.log(`Wrote ${ok} pages to ${path.relative(process.cwd(), OUT_DIR)}`);
