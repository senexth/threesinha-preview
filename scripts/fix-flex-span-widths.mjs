/**
 * One-off fix for the imported pages (src/data/pages/*.json and src/data/templates/*.json).
 *
 * A <span> inside a flex box (e.g. the text of an Elementor icon list) takes its width from
 * its text. The importer saved that width as a percentage, and the rounding can make the box
 * a fraction of a pixel too narrow for the same text, so it wraps onto a second line.
 * This adds 1px to the percentage width of those spans (only spans that hold text), so the
 * text fits on the same lines as before. Spans without text (icons, dividers) are left alone.
 * scripts/import-pages.mjs now adds the 1px itself, so new imports don't need this.
 *
 * Usage: node scripts/fix-flex-span-widths.mjs
 */
import fs from "node:fs";
import path from "node:path";

const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const files = [
  ...fs.readdirSync("src/data/pages").map((f) => path.join("src/data/pages", f)),
  ...fs.readdirSync("src/data/templates").map((f) => path.join("src/data/templates", f)),
].filter((f) => f.endsWith(".json"));

/** class names nN that have display:flex / inline-flex in any rule */
const flexClasses = (css) => {
  const out = new Set();
  for (const m of css.matchAll(/\.ip \.(n\d+)\{([^}]*)\}/g)) if (/display:(inline-)?flex/.test(m[2])) out.add(m[1]);
  return out;
};

/** span classes (nN) that hold text and whose parent element is a flex box */
const flexSpans = (html, flex) => {
  const stack = [];
  const candidates = new Set();
  const withText = new Set();
  const re = /<(\/?)([a-zA-Z][\w-]*)([^>]*)>|([^<]+)/g;
  for (const m of html.matchAll(re)) {
    const [, close, tagRaw, attrs, text] = m;
    if (text !== undefined) {
      // text inside a span: mark every open span above it
      if (text.trim()) for (const e of stack) if (e.tag === "span" && e.cls) withText.add(e.cls);
      continue;
    }
    const tag = tagRaw.toLowerCase();
    if (close) {
      const i = stack.map((e) => e.tag).lastIndexOf(tag);
      if (i >= 0) stack.length = i;
      continue;
    }
    const cls = (attrs.match(/class="([^"]*)"/)?.[1] || "").match(/(?:^| )(n\d+)(?= |$)/)?.[1];
    if (tag === "span" && cls) {
      const parent = stack[stack.length - 1];
      if (parent?.cls && flex.has(parent.cls)) candidates.add(cls);
    }
    if (!VOID.has(tag) && !attrs.trim().endsWith("/")) stack.push({ tag, cls });
  }
  return new Set([...candidates].filter((c) => withText.has(c)));
};

let changed = 0;
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, "utf8"));
  let total = 0;
  for (const [htmlKey, cssKey] of [["html", "css"]]) {
    if (typeof data[htmlKey] !== "string" || typeof data[cssKey] !== "string") continue;
    const html = data[htmlKey] + (data.itemHtml || "");
    const spans = flexSpans(html, flexClasses(data[cssKey]));
    if (!spans.size) continue;
    data[cssKey] = data[cssKey].replace(/\.ip \.(n\d+)\{([^}]*)\}/g, (all, cls, body) => {
      if (!spans.has(cls) || !/(^|;)width:[\d.]+%/.test(body)) return all;
      total++;
      return `.ip .${cls}{${body.replace(/(^|;)width:([\d.]+)%/g, "$1width:calc($2% + 1px)")}}`;
    });
  }
  if (total) {
    fs.writeFileSync(file, JSON.stringify(data));
    changed++;
    console.log(`${file}: ${total} rules`);
  }
}
console.log(`${changed} files changed`);
