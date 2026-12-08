/**
 * Branches. The data lives in src/data/content/branches.json — edit it there.
 *   branchRows         rows on the About and Contact Us pages (text + Google map)
 *   branchCardsRight   cards on the right of the Branch Network page
 *   branchCardsBottom  cards under the map on the Branch Network page
 *   branchMap          map centre, zoom and markers (was WP Go Maps)
 */
import branchesJson from "./content/branches.json";

export type IconName = "marker" | "phone" | "fax" | "email";
export interface ContactLine {
  icon: IconName;
  /** may contain <br> like the WordPress content */
  html: string;
}
export interface Branch {
  name: string;
  lines: ContactLine[];
  /** address searched by the Google Maps embed (same as the Elementor widget) */
  mapQuery?: string;
}

/** Cards on the Branch Network page (text + photo) */
export interface BranchCard extends Branch {
  image: string;
  /** small per-card differences from the original Elementor widgets */
  fontSize?: string;
  iconColor?: string;
  /** extra empty space under the details (the Welimada card had a spacer) */
  extraSpace?: number;
}

export const branchRows = branchesJson.branchRows as Branch[];
export const branchCardsRight = branchesJson.branchCardsRight as BranchCard[];
export const branchCardsBottom = branchesJson.branchCardsBottom as BranchCard[];
export const branchMap = branchesJson.branchMap as {
  center: [number, number];
  zoom: number;
  markers: [number, number][];
};

export const googleMapEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=m&z=15&output=embed&iwloc=near`;
