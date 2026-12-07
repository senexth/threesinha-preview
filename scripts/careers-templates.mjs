/**
 * Turns the Careers page and one job page (snapshots of the old WordPress site)
 * into templates the Astro pages fill with the jobs from src/data/content/jobs.json.
 *
 *   node scripts/import-pages.mjs scripts/careers-snapshot.json scripts/.careers-raw
 *   node scripts/careers-templates.mjs scripts/.careers-raw scripts/jobs-extract.json
 *
 * Writes src/data/templates/careers.json and src/data/templates/job.json:
 *   { title, html, css, customCss, [itemHtml] }
 * Placeholders in the HTML: {{title}} {{slug}} {{location}} {{type}} {{typeSlug}}
 * {{date}} {{dateLong}} {{posted}} {{description}} and <!--JOB-LIST-->.
 */
import fs from "node:fs";
import path from "node:path";

const [rawDir, extractFile] = process.argv.slice(2);
if (!rawDir || !extractFile) {
  console.error("Usage: node scripts/careers-templates.mjs <converted folder> <jobs-extract.json>");
  process.exit(1);
}
const OUT = path.resolve("src/data/templates");
fs.mkdirSync(OUT, { recursive: true });

const careers = JSON.parse(fs.readFileSync(path.join(rawDir, "careers.json"), "utf8"));
const job = JSON.parse(fs.readFileSync(path.join(rawDir, "job__helper.json"), "utf8"));
const extract = JSON.parse(fs.readFileSync(extractFile, "utf8"));

/** index just after the element that starts at `start` (balances nested tags of the same name) */
function elementEnd(html, start) {
  const tag = html.slice(start + 1).match(/^[a-zA-Z0-9]+/)[0];
  const re = new RegExp(`<(/?)${tag}\\b[^>]*>`, "g");
  re.lastIndex = start;
  let depth = 0;
  for (let m; (m = re.exec(html)); ) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return re.lastIndex;
  }
  throw new Error(`no end for <${tag}> at ${start}`);
}

/** CSS from <style> tags of the old page that only these templates need */
function styleTag(html, id) {
  const m = html.match(new RegExp(`<style[^>]*id="${id}"[^>]*>([\\s\\S]*?)</style>`));
  return m ? m[1] : "";
}

// The old Careers pages loaded the full font set (unlike the product pages),
// so the normal site fonts are used as they are.
const fontAliases = (css) => css;

// ---------- Careers page ----------
let html = careers.html;
const ulStart = html.search(/<ul class="n\d+ job_listings"/);
const ulOpenEnd = html.indexOf(">", ulStart) + 1;
const ulEnd = elementEnd(html, ulStart);
const firstLi = html.indexOf("<li", ulOpenEnd);
let item = html.slice(firstLi, elementEnd(html, firstLi));

item = item
  .replace(/class="(n\d+) post-\d+ job_listing[^"]*"/, 'class="$1 job_listing type-job_listing job-type-{{typeSlug}}"')
  .replace(/href="\/job\/[^"]+\/"/, 'href="/job/{{slug}}/"')
  .replace(/<h3([^>]*)>[^<]*<\/h3>/, "<h3$1>{{title}}</h3>")
  .replace(/(<div class="n\d+ location">)[^<]*(<\/div>)/, "$1 {{location}} $2")
  .replace(/(<li class="n\d+ job-type) [^"]*">[^<]*</, '$1 {{typeSlug}}">{{type}}<')
  .replace(/<time([^>]*)>[^<]*<\/time>/, (m, a) => `<time${a.replace(/\s*datetime="[^"]*"/, "")} datetime="{{date}}" data-posted>{{posted}}</time>`)
  // the company logo is hidden on the old site
  .replace(/<img class="n\d+ company_logo"[^>]*>/, "");

html = html.slice(0, ulOpenEnd) + "<!--JOB-LIST-->" + html.slice(ulEnd - "</ul>".length);

// the page's own CSS: every <style> inside the page content
const contentStart = extract.careersHtml.indexOf('class="entry-content');
const contentEnd = extract.careersHtml.indexOf("</article>", contentStart);
const careersCss = extract.careersHtml.slice(contentStart, contentEnd).match(/<style[^>]*>[\s\S]*?<\/style>/g) || [];
fs.writeFileSync(
  path.join(OUT, "careers.json"),
  JSON.stringify({
    title: careers.title,
    description: careers.description,
    html,
    itemHtml: item,
    css: fontAliases(careers.css),
    customCss: fontAliases(
      careersCss.map((s) => s.replace(/^<style[^>]*>|<\/style>$/g, "")).join("\n") + "\n" + styleTag(extract.careersHtml, "wp-custom-css"),
    ),
  }),
);

// ---------- Job page ----------
let jh = job.html;
jh = jh
  .replace(/(<article class="n\d+) post-\d+ job_listing[^"]*" id="post-\d+"/, '$1 job_listing type-job_listing job-type-{{typeSlug}}"')
  .replace(/(<h1 class="n\d+ entry-title">)[^<]*(<\/h1>)/, "$1{{title}}$2")
  .replace(/(<span class="n\d+ published">)[^<]*(<\/span>)/, "$1 {{dateLong}} $2")
  .replace(/(<li class="n\d+ job-type) [^"]*">[^<]*</, '$1 {{typeSlug}}">{{type}}<')
  .replace(/(<a class="n\d+ google_map_link" href=")[^"]*("[^>]*>)[^<]*</, "$1https://maps.google.com/maps?q={{locationUrl}}&amp;zoom=14&amp;size=512x512&amp;maptype=roadmap&amp;sensor=false$2{{location}}<")
  .replace(/<time([^>]*) datetime="[^"]*"([^>]*)>[^<]*<\/time>/, '<time$1 datetime="{{date}}"$2 data-posted>{{posted}}</time>')
  .replace(/(<div class="n\d+ job_description">)(<\/div>)/, "$1{{description}}$2")
  .replace(/data-position="[^"]*"/, 'data-position="{{title}}"')
  .replace(/Apply for HELPER/g, "Apply for {{title}}")
  .replace(/(<strong id="ts-selected-position"[^>]*>)[^<]*(<\/strong>)/, "$1{{title}}$2")
  .replace(/(name="position"[^>]*value=")[^"]*"/, '$1{{title}}"')
  .replace(/(value=")[^"]*("[^>]*name="position")/, '$1{{title}}$2')
  // WordPress form plumbing that isn't needed (the team will connect the form later)
  .replace(/<fieldset class="n\d+ hidden-fields-container">[\s\S]*?<\/fieldset>/, "")
  .replace(/ id="wpcf7-[^"]*"/g, "")
  .replace(/\bHELPER\b/g, "{{title}}");

fs.writeFileSync(
  path.join(OUT, "job.json"),
  JSON.stringify({
    title: "{{title}} - Three Sinha",
    html: jh,
    css: fontAliases(job.css),
    customCss: fontAliases(styleTag(extract.jobHtml, "wp-custom-css")),
  }),
);

console.log("Wrote src/data/templates/careers.json and job.json");
console.log("Job card template:\n" + item);
