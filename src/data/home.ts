/**
 * Home page content. The data lives in src/data/content/home.json — edit it there.
 *   heroSlides      hero slider (was Slider Revolution); hotspot x/y are on the 1180 x 840 design canvas
 *   groupCompanies  "Three Sinha Group" logos
 *   clientStrips    client logo strips (each image holds 3 logos stacked vertically)
 *   productFilters  product gallery filter buttons (was the Visual Portfolio "Main" list)
 *   productGallery  product gallery images; "category" must match a filter value
 *   awards          award names in the awards section
 *   popup           announcement popup (was Popup Maker #6883)
 */
import homeJson from "./content/home.json";

export interface Slide {
  title: string;
  text: string;
  button: { label: string; href: string };
  image: string;
  divider: boolean;
  panel: boolean;
  hotspots?: { label: string; x: number; y: number }[];
}

export interface GalleryItem {
  src: string;
  category?: string;
  title: string;
}

export interface Popup {
  enabled: boolean;
  image: string;
  alt: string;
  width: number;
  height: number;
  link?: string | null;
  /** wait this long after the page loads before opening */
  openDelayMs: number;
  /** once closed, stay hidden this many days */
  hideForDays: number;
}

export const heroSlides: Slide[] = homeJson.heroSlides;
export const groupCompanies: { name: string; logo: string; width: number; href: string }[] = homeJson.groupCompanies;
export const clientStrips: { src: string; alt: string }[] = homeJson.clientStrips;
export const productFilters: { label: string; value: string }[] = homeJson.productFilters;
export const productGallery: GalleryItem[] = homeJson.productGallery;
export const awards: string[] = homeJson.awards;
export const popup: Popup = homeJson.popup;
