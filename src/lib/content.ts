/**
 * Content for Blogs, Events, Promotions and Careers.
 *
 * Where it comes from:
 *   - By default: the JSON files in src/data/content/ (blogs.json, events.json, ...).
 *     Edit those files to change the content.
 *   - Strapi: set STRAPI_URL (and STRAPI_TOKEN for the real server) in .env.
 *     The pages then read the same content from Strapi at build time.
 *
 * The JSON files use the same field names as the Strapi collections,
 * so switching later needs no page changes.
 */
import { marked } from "marked";
import blogsJson from "../data/content/blogs.json";
import eventsJson from "../data/content/events.json";
import promotionsJson from "../data/content/promotions.json";
import jobsJson from "../data/content/jobs.json";

export const STRAPI_URL = (import.meta.env.STRAPI_URL || "").replace(/\/+$/, "");
const STRAPI_TOKEN = import.meta.env.STRAPI_TOKEN || "";

export interface StrapiImage {
  url: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  formats?: Record<string, { url: string; width: number; height: number }>;
}

export interface Blog {
  title: string;
  source: string;
  publishedDate: string;
  excerpt?: string | null;
  image?: StrapiImage | null;
  imageUrl?: string | null;
  link: string;
}

export interface Event {
  title: string;
  slug: string;
  date: string;
  summary?: string | null;
  cover?: StrapiImage | null;
  /** show the cover image at the top of the event page (false = only on the card) */
  showCover?: boolean | null;
  /** false = no space between the date and the content (as on a few old posts) */
  headerSpace?: boolean | null;
  gallery?: StrapiImage[] | null;
  content?: string | null;
}

export interface Promotion {
  title: string;
  slug: string;
  /** position on the Promotions page (1 = first) */
  order?: number | null;
  /** optional page the promotion image links to */
  link?: string | null;
  description?: string | null;
  image?: StrapiImage | null;
  validUntil?: string | null;
  content?: string | null;
}

export interface Job {
  title: string;
  slug: string;
  location?: string | null;
  jobType?: string | null;
  /** when the job was posted, e.g. "2026-12-01T12:09:24" */
  postedDate?: string | null;
  closingDate?: string | null;
  summary?: string | null;
  description?: string | null;
}

const LOCAL: Record<string, unknown[]> = {
  blogs: blogsJson,
  events: eventsJson,
  promotions: promotionsJson,
  jobs: jobsJson,
};

// one request per collection per build, even when several pages need it
const cache = new Map<string, Promise<unknown[]>>();

/**
 * Get every entry of a collection, newest first by the given field.
 * e.g. fetchAll<Blog>("blogs", "publishedDate")
 */
export function fetchAll<T>(collection: string, sortBy?: string): Promise<T[]> {
  const key = `${collection}:${sortBy ?? ""}`;
  if (!cache.has(key)) {
    const load = STRAPI_URL ? fromStrapi(collection, sortBy) : Promise.resolve([...(LOCAL[collection] ?? [])]);
    cache.set(key, load.then((items) => (sortBy ? sortDesc(items, sortBy) : items)));
  }
  return cache.get(key) as Promise<T[]>;
}

function sortDesc(items: unknown[], field: string): unknown[] {
  const value = (item: unknown) => String((item as Record<string, unknown>)[field] ?? "");
  return [...items].sort((a, b) => value(b).localeCompare(value(a)));
}

/** Published entries from Strapi; empty (with a warning) if Strapi can't be reached */
async function fromStrapi(collection: string, sortBy?: string): Promise<unknown[]> {
  const items: unknown[] = [];
  const headers: Record<string, string> = STRAPI_TOKEN ? { Authorization: `Bearer ${STRAPI_TOKEN}` } : {};
  try {
    for (let page = 1; ; page++) {
      const sort = sortBy ? `&sort=${sortBy}:desc` : "";
      const url = `${STRAPI_URL}/api/${collection}?populate=*&pagination[page]=${page}&pagination[pageSize]=100${sort}`;
      const res = await fetch(url, { headers });
      if (!res.ok) throw new Error(`${res.status} ${res.statusText}`);
      const json = await res.json();
      items.push(...json.data);
      if (page >= (json.meta?.pagination?.pageCount ?? 1)) break;
    }
  } catch (err) {
    console.warn(`[strapi] could not load "${collection}" from ${STRAPI_URL}: ${err}`);
    return [];
  }
  return items;
}

/** Image address (optionally a smaller Strapi size: "small" | "medium" | "large") */
export function imageUrl(img?: StrapiImage | null, size?: "thumbnail" | "small" | "medium" | "large"): string {
  if (!img) return "";
  const url = (size && img.formats?.[size]?.url) || img.url;
  if (url.startsWith("http")) return url;
  // Strapi gives "/uploads/..." on its own server; the JSON files use our own /uploads
  return STRAPI_URL ? `${STRAPI_URL}${url}` : url;
}

/** "2026-11-02" -> "02 November 2026" */
export function longDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** "2025-11-27" -> "November 27, 2025" (the format WordPress used on posts) */
export function wpDate(iso?: string | null): string {
  if (!iso) return "";
  return new Date(`${iso.slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Long text fields: Markdown (same as Strapi "Rich text"), or HTML for
 * posts copied from the old WordPress site.
 */
export function markdown(md?: string | null): string {
  if (!md) return "";
  if (md.trimStart().startsWith("<")) return md;
  return marked.parse(md, { async: false }) as string;
}

/** Old WordPress post address: /2025/11/27/slug/ */
export function eventPath(e: Pick<Event, "date" | "slug">): string {
  const [y, m, d] = e.date.slice(0, 10).split("-");
  return `/${y}/${m}/${d}/${e.slug}/`;
}

/** "Posted 6 days ago" (same wording as the old WordPress job board) */
export function postedAgo(iso?: string | null, now = Date.now()): string {
  if (!iso) return "";
  const secs = Math.max(1, Math.round((now - new Date(iso).getTime()) / 1000));
  const steps: [number, string][] = [
    [60 * 60, "min"],
    [24 * 60 * 60, "hour"],
    [7 * 24 * 60 * 60, "day"],
    [30 * 24 * 60 * 60, "week"],
    [365 * 24 * 60 * 60, "month"],
  ];
  const sizes = [60, 60 * 60, 24 * 60 * 60, 7 * 24 * 60 * 60, 30 * 24 * 60 * 60];
  for (let i = 0; i < steps.length; i++) {
    if (secs < steps[i][0]) {
      const n = Math.max(1, Math.round(secs / sizes[i]));
      return `Posted ${n} ${steps[i][1]}${n > 1 ? "s" : ""} ago`;
    }
  }
  const years = Math.max(1, Math.round(secs / (365 * 24 * 60 * 60)));
  return `Posted ${years} year${years > 1 ? "s" : ""} ago`;
}
