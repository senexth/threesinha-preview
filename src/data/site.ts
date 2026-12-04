/**
 * Media base URL.
 * Images still load from the live WordPress uploads folder for now.
 * Once we have the wp-content/uploads zip, copy it to /public/uploads
 * and change this to "/uploads".
 */
export const MEDIA_BASE = "https://threesinha.lk/wp-content/uploads";

/** Build a media URL from a path relative to wp-content/uploads */
export const media = (path: string) => `${MEDIA_BASE}/${path.replace(/^\/+/, "")}`;

export const contact = {
  company: "Three Sinha Industries (Pvt) Ltd ,",
  address: ["448, Nawala Road,", "Koswatte,", "Rajagiriya."],
  hotlines: [
    { label: "+94 76 865 6565 - Sales", tel: "+94768656565" },
    { label: "+94 77 070 8708 - After Sales", tel: "+94770708708" },
    { label: "+94 76 876 8283 - Head of Operations", tel: "+94768768283" },
  ],
  fax: "+94 11 207 8058",
  email: "loyalty@threesinha.lk",
  whatsapp: "94768656565",
  social: [
    { name: "Facebook", href: "https://www.facebook.com/threesinhaindustries" },
    { name: "Instagram", href: "https://www.instagram.com/three_sinha_industries" },
    { name: "Twitter", href: "https://twitter.com/threesinhaind" },
    { name: "Youtube", href: "https://www.youtube.com/channel/UCDwg0CG_WOTJJ2T8LFxRikA" },
  ],
};
