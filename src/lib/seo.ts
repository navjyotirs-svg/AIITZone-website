const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

/** Single canonical Production hostname (non-www). All canonicals, sitemap, robots and OG URLs derive from this. */
export const siteUrl = stripTrailingSlashUrl(envUrlOrFallback(envUrl));

export const brand = "Navjyoti";

export const technologyBrand = "AIITZone";
export const technologyDomain = "AIITZone.com";

export const brandLegal = "Navjyoti Global Solutions Pvt. Ltd.";

export const brandShort = "Navjyoti";

export const tagline = "Enterprise Software, AI & Digital Solutions";
export const technologyTagline = "AI, Software & Digital Solutions";

export const defaultOgImage = "/images/custom-software-development-premium.webp";
export const defaultOgImageAlt = `AIITZone by Navjyoti — Enterprise Software, AI & Digital Solutions`;

// Centralized site configuration — single source for domain/brand
// MASTER BRAND: Navjyoti | TECHNOLOGY PROPERTY: AIITZone (distinct brand, aiitzone.com)
// WebSite = AIITZone (distinct), Organization = Navjyoti Global Solutions Pvt. Ltd. with brand AIITZone
export const siteConfig = {
  siteName: "AIITZone",
  siteUrl,
  brandName: brand,
  technologyBrand,
  technologyDomain,
  brandLegal,
  canonicalBase: siteUrl,
  defaultTitle: `AIITZone by Navjyoti | Software, AI & Digital Solutions`,
  defaultDescription:
    "AIITZone is Navjyoti's technology platform for custom software development, AI solutions, ERP, HRMS, web applications, mobile apps and business automation.",
} as const;

export const companyContact = {
  legalName: brandLegal,
  phone: "+91 84485 55350",
  email: "future.navjyoti@gmail.com",
  streetAddress: "Gurugram, Haryana, India",
  city: "Gurugram",
  region: "Haryana",
  postalCode: "122003",
  country: "IN",
  geoLatitude: 28.4595,
  geoLongitude: 77.0266,
};

function envUrlOrFallback(v?: string): string {
  if (v) return /^https?:\/\//.test(v) ? v : `https://${v}`;
  return "https://aiitzone.com";
}

function stripTrailingSlashUrl(url: string) {
  return url.replace(/\/+$/, "");
}

// Helpers used by createMetadata across the app.
export function absoluteUrl(path = "/") {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${siteUrl}${p === "/" ? "" : p}`;
}

function ensureTrailingSlash(p: string): string {
  if (p === "/") return p;
  // Do not add slash to file-like paths (.xml, .txt, .ico, etc) or api
  if (/\.[a-z0-9]+$/i.test(p)) return p;
  return p.endsWith("/") ? p : `${p}/`;
}

export type PageSeoOptions = {
  title: string;
  description: string;
  /** Canonical path, e.g. "/services/erp-software". Resolved against siteUrl. */
  path: string;
  /** Absolute or root-relative OG image URL. */
  ogImage?: string;
  ogType?: "website" | "article";
  noIndex?: boolean;
};

/**
 * Builds consistent Metadata for a public page: unique title (template adds the
 * brand suffix once), unique description, self canonical, robots, OG and Twitter.
 */
export function createPageMetadata({
  title,
  description,
  path,
  ogImage = defaultOgImage,
  ogType = "website",
  noIndex = false,
}: PageSeoOptions): import("next").Metadata {
  const rawPath = path === "/" ? "/" : path.startsWith("/") ? path : `/${path}`;
  // Trailing slash canonical strategy (matches next.config trailingSlash:true + Apache DirectoryIndex)
  const canonicalPath = ensureTrailingSlash(rawPath);
  const canonical = absoluteUrl(canonicalPath);
  const image = ogImage.startsWith("http") ? ogImage : absoluteUrl(ogImage);

  return {
    title,
    description,
    alternates: { canonical: canonicalPath },
    robots: noIndex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "AIITZone",
      locale: "en_IN",
      type: ogType,
      images: [{ url: image, width: 1200, height: 630, alt: defaultOgImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}