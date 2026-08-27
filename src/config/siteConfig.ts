/**
 * Centralized site configuration — Navjyoti Technology via AIITZone.com
 * Single source for canonical domain, brand, and SEO defaults.
 * Master brand: NAVJYOTI | Technology platform: AIITZone.com
 * All metadata, sitemap, robots, OG, and schema derive via `src/lib/seo.ts` and must match docs/seo/entity-fact-sheet.md
 */

export const siteConfig = {
  siteName: "AIITZone",
  siteUrl: "https://aiitzone.com",
  canonicalBase: "https://aiitzone.com",
  brandName: "Navjyoti",
  technologyBrand: "AIITZone",
  technologyDomain: "AIITZone.com",
  brandLegal: "Navjyoti Global Solutions Pvt. Ltd.",
  alternateNames: ["AI IT Zone", "AIITZone by Navjyoti", "aiitzone.com"],
  tagline: "Enterprise Software, AI & Digital Solutions",
  defaultTitle: "AIITZone by Navjyoti | Software, AI & Digital Solutions",
  defaultDescription:
    "AIITZone is Navjyoti's technology platform for custom software development, AI solutions, ERP, HRMS, web applications, mobile apps and business automation.",
  locale: "en_IN",
  ogImage: "/images/custom-software-development-premium.webp",
  themeColor: { light: "#ffffff", dark: "#020617" },
  contact: {
    legalName: "Navjyoti Global Solutions Pvt. Ltd.",
    phone: "+91 84485 55350",
    email: "future.navjyoti@gmail.com",
    address: "Gurugram, Haryana, India",
    city: "Gurugram",
    region: "Haryana",
    postalCode: "122003",
    country: "IN",
    geo: { latitude: 28.4595, longitude: 77.0266 },
  },
  social: {
    linkedin: "https://www.linkedin.com/in/gurusharan-khurana-20225730/",
    youtube: "https://www.youtube.com/@navjyotiglobalsolutionspri5023",
  },
} as const;

export type SiteConfig = typeof siteConfig;
