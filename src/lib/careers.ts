/**
 * Fills the Careers / job page templates (src/data/templates/*.json)
 * with the jobs from src/data/content/jobs.json (or Strapi).
 */
import careersTemplate from "../data/templates/careers.json";
import jobTemplate from "../data/templates/job.json";
import { markdown, postedAgo, wpDate, type Job } from "./content";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function fill(template: string, job: Job, extra: Record<string, string> = {}): string {
  const type = job.jobType || "Full Time";
  const location = job.location || "";
  const values: Record<string, string> = {
    title: esc(job.title),
    slug: esc(job.slug),
    location: esc(location),
    locationUrl: encodeURIComponent(location),
    type: esc(type),
    typeSlug: slugOf(type),
    date: esc((job.postedDate || "").slice(0, 10)),
    dateLong: esc(wpDate(job.postedDate)),
    posted: esc(postedAgo(job.postedDate)),
    description: markdown(job.description),
    ...extra,
  };
  return template.replace(/\{\{(\w+)\}\}/g, (m, key) => values[key] ?? m);
}

export function careersPage(jobs: Job[]) {
  const items = jobs.map((job) => fill(careersTemplate.itemHtml, job)).join("");
  return {
    title: careersTemplate.title,
    description: careersTemplate.description,
    html: careersTemplate.html.replace("<!--JOB-LIST-->", items),
    css: careersTemplate.css,
    customCss: careersTemplate.customCss,
  };
}

/**
 * One job page. Previous / Next Job link to the jobs posted just before and after it
 * (the same order WordPress used).
 */
export function jobPage(job: Job, jobs: Job[]) {
  const byDate = [...jobs].sort((a, b) => String(a.postedDate ?? "").localeCompare(String(b.postedDate ?? "")));
  const i = byDate.findIndex((j) => j.slug === job.slug);
  const prev = byDate[i - 1];
  const next = byDate[i + 1];
  const nav = {
    prevNav: prev ? fill(jobTemplate.prevNavHtml, prev) : "",
    nextNav: next ? fill(jobTemplate.nextNavHtml, next) : "",
  };
  return {
    title: fill(jobTemplate.title, job),
    html: fill(jobTemplate.html, job, nav),
    // the old job pages only loaded Open Sans 400 and Montserrat 700 (see LegacyFonts.astro)
    css: jobTemplate.css.replace(/"Open Sans"/g, '"ip-open-sans"').replace(/Montserrat/g, "ip-montserrat"),
    customCss: jobTemplate.customCss,
  };
}
