/**
 * Centralized site configuration — AIITZone (STEP 2)
 * Single source for canonical domain, brand, and SEO defaults.
 * All metadata, sitemap, robots, OG, and schema should derive from here via `src/lib/seo.ts`.
 */

export const siteConfig = {
  siteName: "AIITZone",
  siteUrl: "https://aiitzone.com",
  canonicalBase: "https://aiitzone.com",
  brandName: "AIITZone",
  brandLegal: "Navjyoti Global Solutions Pvt. Ltd.",
  alternateNames: ["AI IT Zone", "AIIT Zone", "aiitzone"],
  tagline: "AI, Software & Digital Solutions",
  defaultTitle: "AIITZone | AI, Software Development & Digital Solutions",
  defaultDescription:
    "AIITZone delivers AI solutions, enterprise software, HRMS, ERP, custom web and app development, digital automation, SEO and technology services for businesses in India and globally.",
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
