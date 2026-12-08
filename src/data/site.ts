/**
 * Site-wide contact details. The data lives in src/data/content/site.json — edit it there.
 */
import siteJson from "./content/site.json";

/**
 * Media base URL.
 * Images are copies of the old WordPress wp-content/uploads files, kept in
 * /public/uploads with the same folder structure.
 */
export const MEDIA_BASE = "/uploads";

/** Build a media URL from a path relative to wp-content/uploads */
export const media = (path: string) => `${MEDIA_BASE}/${path.replace(/^\/+/, "")}`;

export const contact = siteJson.contact;
