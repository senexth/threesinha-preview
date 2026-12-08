/**
 * About page content. The data lives in src/data/content/about.json — edit it there.
 */
import aboutJson from "./content/about.json";

export interface Testimonial {
  text: string;
  name: string;
  job: string;
}

export const aboutIntro: { heading: string; left: string[]; image: string; right: string } = aboutJson.aboutIntro;
export const visionMission: { title: string; text: string }[] = aboutJson.visionMission;
/** Three columns, same order as the live page (the first column also holds the heading) */
export const testimonialColumns: Testimonial[][] = aboutJson.testimonialColumns;
/** YouTube channel on the About page; fallbackVideos are used if the feed can't be fetched at build time */
export interface Video {
  id: string;
  title: string;
}
export const youtubeChannel: { id: string; url: string; fallbackVideos: Video[] } = aboutJson.youtubeChannel;
