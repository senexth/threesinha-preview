import { media } from "./site";

/** Hero slider (was Slider Revolution). Order and text match the live site. */
interface Slide {
  title: string;
  text: string;
  button: { label: string; href: string };
  image: string;
  divider: boolean;
  panel: boolean;
  hotspots?: { label: string; x: number; y: number }[];
}

export const heroSlides: Slide[] = [
  {
    title: "Best after sale services",
    text: "24 hrs after sale services to offer to you the best services at your convenience.",
    button: { label: "View Promotions", href: "/" },
    image: media("2021/01/threesinha-slide-3.jpg"),
    divider: true,
    panel: true,
    // positions on the 1180 x 840 design canvas
    hotspots: [
      { label: "roller door", x: 808, y: 458 },
      { label: "wicket gate", x: 1087, y: 450 },
    ],
  },
  {
    title: "Sri Lanka’s premier roller door makers",
    text: "The perfect roller doors for your dream homes",
    button: { label: "Learn More", href: "/" },
    image: media("2021/01/threesinha-slide-1.jpg"),
    divider: false,
    panel: true,
  },
  {
    title: "Professional Team",
    text: "50 years of legacy partnership with customers.",
    button: { label: "View Project", href: "/" },
    image: media("2022/03/Required-Size-After-Sales.png"),
    divider: true,
    panel: true,
  },
  {
    title: "Professional Team",
    text: "50 years of legacy partnership with customers.",
    button: { label: "View Project", href: "/" },
    image: media("2021/01/three-sinha-slider-2.jpg"),
    divider: true,
    panel: false,
  },
];

/** "Three Sinha Group" company logos */
export const groupCompanies = [
  { name: "Three Sinha Roller Door", logo: media("2020/05/Roller-Door.png"), width: 189, href: "/products/roller-doors/" },
  { name: "Iklo Industries", logo: media("2020/05/iklo.png"), width: 189, href: "https://iklo.lk/" },
  { name: "Three Sinha Aluminium", logo: media("2020/05/Aluminum.png"), width: 189, href: "/products/aluminium-fabrications-and-sensor-doors/" },
  { name: "Three Sinha Agromac", logo: media("2025/06/Three-Sinha-Agromac.webp"), width: 189, href: "https://www.threesinhaagromac.lk/" },
];

/** Client logo strips (each image holds 3 logos stacked vertically) */
export const clientStrips = Array.from({ length: 11 }, (_, i) => ({
  src: media(`2020/05/clients-${i + 1}-91x300.png`),
  alt: `Clients ${i + 1}`,
}));

/** Product gallery (was Visual Portfolio "Main" list). */
export const productFilters = [
  { label: "All", value: "all" },
  { label: "Roller Doors", value: "roller_doors" },
  { label: "Roller Shutters", value: "roller_shutters" },
  { label: "Pantry", value: "pantry" },
  { label: "Swing Gates", value: "swing_gates" },
  { label: "Sliding Gates", value: "sliding_gates" },
];

const g = (path: string, category?: string, title = "") => ({ src: media(path), category, title });
export const productGallery = [
  g("2020/05/products-all-10.jpg"),
  g("2020/05/Untitled-1-1-1920x1187.jpg", undefined, "Untitled-1"),
  g("2020/05/products-all-4.jpg"),
  g("2020/05/products-all-7.jpg", undefined, "Roller Doors"),
  g("2020/05/products-all-8.jpg"),
  g("2020/05/products-all-12.jpg"),
  g("2020/05/products-all-14.jpg"),
  g("2020/05/products-all-1-e1589168313938.jpg"),
  g("2020/05/products-all-5.jpg"),
  g("2020/05/products-all-11.jpg"),
  g("2020/05/products-all-9.jpg"),
  g("2020/05/products-all-2.jpg"),
  g("2020/05/products-all-3.jpg"),
  g("2020/05/products-all-6.jpg"),
  g("2020/03/OP1C5513.jpg", "roller_doors"),
  g("2020/05/roller-shutters-8.jpg", "roller_shutters"),
  g("2020/05/pantry3.jpg", "pantry"),
  g("2020/05/pantry2.jpg", "pantry"),
  g("2020/05/pantry4.jpg", "pantry"),
  g("2020/05/OP1C5524-scaled-1.jpg", "swing_gates"),
  g("2020/05/OP1C5540-scaled-1.jpg", "swing_gates"),
  g("2020/03/swing-gates-4.jpg", "swing_gates"),
  g("2020/03/swing-gates-6.jpg"),
  g("2020/05/swing-gates-13.jpg", "swing_gates"),
  g("2020/05/sliding-gates-1.jpg", "sliding_gates"),
  g("2020/03/sliding-gates-11.jpg", "sliding_gates"),
  g("2020/05/sliding-gates-8.jpg", "sliding_gates"),
  g("2020/05/sliding-gates-4.jpg", "sliding_gates"),
  g("2020/03/A56A2374.jpg", "roller_doors"),
  g("2020/03/IMG_6672.jpg", "roller_doors"),
  g("2020/03/IMG_6649.jpg", "roller_doors"),
  g("2020/03/IMG_6488.jpg", "roller_doors"),
  g("2020/05/roller-shutters-1.jpg", "roller_shutters"),
  g("2020/05/roller-shutters-2.jpg", "roller_shutters"),
  g("2020/05/roller-shutter-6.jpg", "roller_shutters"),
  g("2020/03/IMG_6984.jpg", undefined, "IMG_6984"),
];

export const awards = [
  "Entrepreneur of the Year (COYLE) - 2025",
  "Best Inquiry Management (INCO) - 2025",
  "Sri Lanka Entrepreneur Award - Provincial (FCCISL) - 2025",
  "Sri Lanka Entrepreneur Award - National (FCCISL) - 2025",
  "CNCI Achiever Awards 2026",
  "NCCSL Best Entrepreneur Award - (NCCSL) - 2025",
  "NCCSL Runners-up in Industry/Manufacturing (Large Category) - 2025",
  "FCCISL Sri Lankan Entrepreneur of the Year Awards 2025",
  "NCCSL Best Entrepreneur in Financial Performance - 2025",
  "National Business Excellence Awards 2026",
];
