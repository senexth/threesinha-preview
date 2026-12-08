/**
 * Main navigation (was the WordPress menu).
 * The data lives in src/data/content/navigation.json — edit it there.
 */
import navigationJson from "./content/navigation.json";

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const mainNav: NavItem[] = navigationJson;
