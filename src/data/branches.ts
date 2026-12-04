import { media } from "./site";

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

const line = (icon: IconName, html: string): ContactLine => ({ icon, html });

/** Rows on the About and Contact Us pages (text + Google map, alternating sides) */
export const branchRows: Branch[] = [
  {
    name: "Concept Center - Colombo",
    mapQuery: "Three Sinha Industries, Sri Jayawardenepura Kotte",
    lines: [
      line("marker", "448, Nawala Road, <br/> Koswatta , <br/> Rajagiriya,"),
      line("phone", "+94  11 7 65 65 65"),
      line("fax", "+94 11 2 07 80 58"),
      line("email", "marketing@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Kottawa",
    mapQuery: "Three Sinha Industries - Kottawa Branch",
    lines: [
      line("marker", "318/A, Highlevel Road,<br>Mahalwarawa, Pannipitiya"),
      line("phone", "+94 76 0 65 65 65"),
      line("phone", "+94 76 8 76 85 05"),
      line("fax", "+94 11 2 86 36 08"),
      line("email", "kottawa@threesinha.lk"),
    ],
  },
  {
    name: "Factory & After Sales Department",
    mapQuery: "Three Sinha Factory and After Sales",
    lines: [
      line("marker", "M.D.H.Jayawardana Mawatha, <br>Madinnagoda, <br/> Rajagiriya."),
      line("phone", "+94 11 7 70 87 08"),
      line("fax", "+94 11 2 79 50 08"),
      line("email", "service@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Kandy",
    mapQuery: "Three Sinha Industries - Kandy Branch",
    lines: [
      line("marker", "506 Wathuwala, Katugastota"),
      line("phone", "+94 81 7 65 65 65"),
      line("fax", "+94 81 4 54 52 40"),
      line("email", "kandy@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Negombo",
    mapQuery: "Three Sinha Industries Negombo 32, Katunayake",
    lines: [
      line("marker", "504/1,  Colombo Road Kurana, <br/> Katunayake."),
      line("phone", "+94 31 7 65 65 65"),
      line("fax", "+94 31 7 63 40 00"),
      line("email", "negambo@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Matara",
    mapQuery: "Three Sinha Industries - Matara Branch, Matara",
    lines: [
      line("marker", "769, Galle Road, Madiha, Walgama, Matara."),
      line("phone", "+94 81 7 65 65 65"),
      line("fax", "+94 41 2 23 80 06"),
      line("email", "matara@threesinha.lk"),
    ],
  },
];

export const googleMapEmbed = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&t=m&z=15&output=embed&iwloc=near`;

/** Cards on the Branch Network page (text + photo) */
export interface BranchCard extends Branch {
  image: string;
  /** small per-card differences from the original Elementor widgets */
  fontSize?: string;
  iconColor?: string;
  /** extra empty space under the details (the Welimada card had a spacer) */
  extraSpace?: number;
}

export const branchCardsRight: BranchCard[] = [
  {
    name: "Concept Center - Colombo",
    image: media("2021/10/Three-Sinha-Colombo.png"),
    iconColor: "#f80000",
    lines: branchRows[0].lines,
  },
  {
    name: "Three Sinha - Kandy",
    image: media("2021/10/Three-Sinha-Kandy.png"),
    fontSize: "12px",
    iconColor: "#ea0808",
    lines: [
      line("marker", "506, Wathuwala, Katugastota"),
      line("phone", "+94 81 7 65 65 65"),
      line("fax", "+94 81 4 54 52 40"),
      line("email", "kandy@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Negombo",
    image: media("2021/10/Three-Sinha-Negombo.png"),
    iconColor: "#ff0000",
    lines: branchRows[4].lines,
  },
  {
    name: "Three Sinha - Kottawa",
    image: media("2021/10/Three-Sinha-Kottawa.png"),
    lines: [
      line("marker", "318/A, Highlevel Road,Mahalwarawa, Pannipitiya"),
      line("phone", "+94 76 0 65 65 65"),
      line("phone", "+94 76 8 76 85 05"),
      line("fax", "+94 11 2 86 36 08"),
      line("email", "kottawa@threesinha.lk"),
    ],
  },
];

export const branchCardsBottom: BranchCard[] = [
  {
    name: "Three Sinha - Welimada",
    image: media("2024/06/welimada.jpeg"),
    extraSpace: 26,
    lines: [
      line("marker", "No.63,AMP Building, Nuwara-Eliya Road, Welimada."),
      line("fax", "0577 65 65 65"),
      line("email", "welimada@threesinha.lk"),
    ],
  },
  {
    name: "Three Sinha - Matara",
    image: media("2021/10/Three-Sinha-Matara.png"),
    lines: [
      line("marker", "769, Galle Road, Madiha, Walgama, Matara."),
      line("phone", "+94 41 7 65 65 65"),
      line("fax", "+94 41 2 23 80 06"),
      line("email", "matara@threesinha.lk"),
    ],
  },
  {
    name: "After Sales Service",
    image: media("2021/10/After-Sales-Service.png"),
    lines: [
      line("marker", "M.D.H Jayawardana Mawatha, Madinnagoda, Rajagiriya"),
      line("phone", "+94 (11) 7 708 708"),
      line("fax", "+94 (11) 2 795 008"),
      line("email", "service@threesinha.lk"),
    ],
  },
];

/** Branch map markers (WP Go Maps, OpenStreetMap tiles) */
export const branchMap = {
  center: [6.1202461, 80.1137343] as [number, number],
  zoom: 10,
  markers: [
    [6.9208511, 79.9240138],
    [6.8988565, 79.8913191],
    [7.2832068, 80.6228777],
    [7.1915425, 79.8560158],
    [6.1202461, 80.1137343],
    [6.8416404, 79.9625723],
    [6.9228436, 80.8280138],
  ] as [number, number][],
};
