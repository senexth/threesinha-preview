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

function fill(template: string, job: Job): string {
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

export function jobPage(job: Job) {
  return {
    title: fill(jobTemplate.title, job),
    html: fill(jobTemplate.html, job),
    css: jobTemplate.css,
    customCss: jobTemplate.customCss,
  };
}
