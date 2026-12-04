import { media } from "./site";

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

const a = (path: string, title: string, onAbout = true): Award => ({ image: media(path), title, onAbout });

/** Same order and titles as the live Awards page (typos kept as they are on the site). */
export const awardGroups: AwardGroup[] = [
  {
    title: "FCCISL Awards",
    onAbout: false,
    awards: [a("2026/12/Group-5-300x189.avif", "Gold Award - National Level - 2025")],
  },
  {
    title: "National Business Excellence Awards",
    onAbout: false,
    awards: [a("2026/12/Group-4-300x152.avif", "Gold Award - 2026")],
  },
  {
    title: "COYLE Awards",
    awards: [a("2025/11/SLent-300x180.avif", "Gold Award - Extra Large Category - 2025")],
  },
  {
    title: "INCO Awards",
    awards: [
      a("2025/11/INCO-300x180.avif", "Silver Award - Best Inquiry Management System - 2025"),
      a("2023/04/1-300x200.jpeg", "Gold Award - Best Inquiry Management System - 2023"),
    ],
  },
  {
    title: "Entrepreneur of the Year",
    awards: [
      a("2025/11/FCCISL-300x180.avif", "Entrepreneur of the Year 2025"),
      a("2020/05/entrepreneur-2018-300x159.png", "Entrepreneur of the Year 2018"),
      a("2020/05/entrepreneur-2017-300x193.png", "Entrepreneur of the Year 2016"),
      a("2020/05/entrepreneur-2016-300x162.png", "Entrepreneur of the Year 2016"),
      a("2020/05/entrepreneur-2015-300x190.png", "Entrepreneur of the Year 2015"),
      a("2020/05/entrepreneur-2014-1-300x181.png", "Entrepreneur of the Year 2014"),
      a("2020/05/entrepreneur-2013-300x183.png", "Entrepreneur of the Year 2013"),
    ],
  },
  {
    title: "CNCI Achiever Awards",
    awards: [
      a("2026/11/Screenshot-2026-11-12-at-12.38.20-300x205.avif", "CNCI Achiever Awards 2026", false),
      a("2025/11/CNCIEdited-300x180.avif", "CNCI Achiever Awards 2025"),
      a("2020/05/cnci-2019-300x181.png", "CNCI Achiever Awards 2019"),
      a("2020/05/cnci-2018-300x172.png", "CNCI Achiever Awards 2018"),
      a("2020/05/cnci-2017-300x181.png", "CNCI Achiever Awards 2017"),
      a("2020/05/CNCI-2015-300x192.png", "CNCI Achiever Awards 2016"),
      a("2020/05/cnci-2016-300x173.png", "CNCI Achiever Awards 2015"),
      a("2020/05/CNCI-2014-300x202.png", "CNCI Achiever Awards 2014"),
      a("2020/05/CNCI-2013-300x199.png", "CNCI Achiever Awards 2013"),
    ],
  },
  {
    title: "NCCSL Awards",
    awards: [
      a("2025/11/NCCSL-300x180.avif", "Bronze Award - Entrepreneur of the Year - 2025"),
      a("2025/11/NCCSLSilver-300x180.avif", "Silver Award - Runners-up in Industry/ Manufacturing (Large Category) -2025"),
      a("2025/11/NCCSLGold-300x180.avif", "Gold Award - Best Entrepreneur in Financial Performance -2025"),
    ],
  },
  {
    title: "Product Award – SLIA",
    awards: [
      a("2025/11/SLIA-300x180.avif", "Product Award – SLIA 2025"),
      a("2020/05/SLIA-2018-300x152.png", "Product Award – SLIA 2018"),
      a("2020/05/SLAI-2016-300x187.png", "Product Award – SLIA 2016"),
      a("2020/05/SLIA-2013-300x174.png", "Product Award – SLIA 2013"),
    ],
  },
  {
    title: "Sri Lanka Institute of Architects Awards",
    awards: [a("2023/04/2-300x200.jpg", "Best Awarded Door Supplier - 2023")],
  },
];

/** Groups shown in "Our Achievements" on the About page */
export const aboutAwardGroups: AwardGroup[] = awardGroups
  .filter((g) => g.onAbout !== false)
  .map((g) => ({ ...g, awards: g.awards.filter((x) => x.onAbout !== false) }));
