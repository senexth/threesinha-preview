/**
 * Awards. The data lives in src/data/content/awards.json — edit it there.
 * Same order and titles as the live Awards page (typos kept as they are on the site).
 */
import awardsJson from "./content/awards.json";

export interface Award {
  image: string;
  title: string;
  /** false = only on the Awards page, not in "Our Achievements" on About */
  onAbout?: boolean;
}
export interface AwardGroup {
  title: string;
  awards: Award[];
  onAbout?: boolean;
}

export const awardGroups: AwardGroup[] = awardsJson;

/** Groups shown in "Our Achievements" on the About page */
export const aboutAwardGroups: AwardGroup[] = awardGroups
  .filter((g) => g.onAbout !== false)
  .map((g) => ({ ...g, awards: g.awards.filter((x) => x.onAbout !== false) }));
