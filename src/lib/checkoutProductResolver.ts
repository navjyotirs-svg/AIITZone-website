import { BUSINESS_PACKAGES, getBusinessPackageById, getBusinessPackageBySlug, type BusinessPackage } from "@/data/businessPackages";
import { getDigitalGrowthCardBySlug } from "@/data/digitalGrowthCards";

/**
 * Central resolver for checkout product mapping.
 * Single source of truth bridging frontend BusinessPackage.id/slug aliases
 * to canonical MySQL product.slug (authoritative for payments).
 *
 * Canonical backend slugs (authoritative in MySQL):
 *  - hrms-digital-gatepass → ₹15,000 FIXED
 *  - complete-digital-package → ₹20,000 FIXED
 *
 * Frontend aliases that MUST resolve to canonical:
 *  hrms-gatepass → hrms-digital-gatepass
 *  complete-digital → complete-digital-package
 *  complete-digital-business-package → complete-digital-package
 */

export const CANONICAL_CHECKOUT_SLUGS = {
  "hrms-package": "hrms-package", // CUSTOM - no direct payment
  "hrms-gatepass": "hrms-digital-gatepass",
  "hrms-digital-gatepass": "hrms-digital-gatepass",
  "complete-digital": "complete-digital-package",
  "complete-digital-package": "complete-digital-package",
  "complete-digital-business-package": "complete-digital-business-package", // alias row that maps to canonical in backend; but prefer canonical
} as const;

// Explicit canonical mapping for frontend → backend
export const CHECKOUT_ALIAS_TO_CANONICAL: Record<string, string> = {
  "hrms-gatepass": "hrms-digital-gatepass",
  "hrms-digital-gatepass": "hrms-digital-gatepass",
  "complete-digital": "complete-digital-package",
  "complete-digital-business-package": "complete-digital-package",
  "complete-digital-package": "complete-digital-package",
  "hrms-package": "hrms-package",
  // Digital Growth Starter packages — canonical FIXED starters
  "seo-optimization": "seo-optimization-starter",
  "seo-optimization-starter": "seo-optimization-starter",
  "digital-marketing": "digital-marketing-starter",
  "digital-marketing-starter": "digital-marketing-starter",
  "branding-digital-presence": "branding-digital-presence-starter",
  "branding-digital-presence-starter": "branding-digital-presence-starter",
};

/**
 * Resolve any incoming frontend product identifier (id, slug, or query param)
 * to canonical backend slug used in MySQL + create-order.php
 */
export function resolveCanonicalCheckoutSlug(input: string | null | undefined): string | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (CHECKOUT_ALIAS_TO_CANONICAL[trimmed]) return CHECKOUT_ALIAS_TO_CANONICAL[trimmed];
  return trimmed;
}

/**
 * Get BusinessPackage for checkout query param.
 * Supports: package id (complete-digital, hrms-gatepass), frontend slug, and canonical slug.
 * Prefers id lookup, then slug lookup, then canonical alias resolution.
 * Extended to support Digital Growth Starter packages (seo-optimization-starter etc)
 * For digital growth, returns a synthetic BusinessPackage adaptor for checkout UI.
 */
export function getCheckoutPackage(input: string | null | undefined): BusinessPackage | undefined {
  if (!input) return undefined;
  // Direct id match
  const byId = getBusinessPackageById(input);
  if (byId) return byId;

  // Direct slug match
  const bySlug = getBusinessPackageBySlug(input);
  if (bySlug) return bySlug;

  // Digital Growth lookup (supports productSlug, slug, id)
  const dgCard = getDigitalGrowthCardBySlug(input);
  if (dgCard) {
    // Synthesize a BusinessPackage-like object for checkout display
    const priceMap: Record<string, { amount: string; note: string }> = {
      "seo-optimization-starter": { amount: "₹4,999", note: "Per month — 1 Month starter. Ad? N/A" },
      "digital-marketing-starter": { amount: "₹6,999", note: "Per month — 1 Month starter. Ad spend separate" },
      "branding-digital-presence-starter": { amount: "₹8,999", note: "One-time starter project" },
    };
    const priceInfo = priceMap[dgCard.productSlug] ?? { amount: dgCard.pricingLabel, note: dgCard.pricingNote };
    // Map DigitalGrowthCard to BusinessPackage shape
    const synthetic: BusinessPackage = {
      id: dgCard.productSlug,
      slug: dgCard.productSlug,
      route: dgCard.route,
      badge: dgCard.category,
      title: dgCard.title,
      shortTitle: dgCard.title,
      description: dgCard.description,
      price: { type: "fixed", amount: priceInfo.amount, label: priceInfo.amount, note: priceInfo.note },
      card: { description: dgCard.description, chips: dgCard.chips, ctaLabel: dgCard.primaryCta },
      image: dgCard.image,
      imageAlt: dgCard.imageAlt,
      icon: dgCard.icon,
      benefits: dgCard.chips,
      coreFeatures: dgCard.chips,
      comparison: {},
      ctaLabel: dgCard.primaryCta,
      ctaHref: dgCard.route,
      ctaSecondaryLabel: dgCard.secondaryCta,
      ctaSecondaryHref: dgCard.route,
      bookDemoService: dgCard.enquiryIntent,
      quoteService: dgCard.enquiryIntent,
      seo: { title: dgCard.title, description: dgCard.description, path: dgCard.route, h1: dgCard.tagline },
    };
    return synthetic;
  }

  // Alias → canonical → try to find package whose backend slug maps via alias
  const canonical = resolveCanonicalCheckoutSlug(input);
  if (canonical) {
    // Also try digital growth canonical
    const dgCanonical = getDigitalGrowthCardBySlug(canonical);
    if (dgCanonical) {
      // Recurse with canonical productSlug
      return getCheckoutPackage(dgCanonical.productSlug);
    }
    // Find package whose checkout canonical equals this canonical
    // For complete-digital, canonical is complete-digital-package but package slug is complete-digital-business-package
    // So we need to search by package id alias as well
    const aliased = BUSINESS_PACKAGES.find((p) => CHECKOUT_ALIAS_TO_CANONICAL[p.id] === canonical);
    if (aliased) return aliased;
    const byCanonicalSlug = getBusinessPackageBySlug(canonical);
    if (byCanonicalSlug) return byCanonicalSlug;
    // Fallback search by alias mapping values
    const byCanonicalId = BUSINESS_PACKAGES.find((p) => CHECKOUT_ALIAS_TO_CANONICAL[p.slug] === canonical);
    if (byCanonicalId) return byCanonicalId;
  }

  // Final fallback: try alias reverse lookup
  for (const pkg of BUSINESS_PACKAGES) {
    if (resolveCanonicalCheckoutSlug(pkg.id) === canonical) return pkg;
    if (resolveCanonicalCheckoutSlug(pkg.slug) === canonical) return pkg;
  }
  return undefined;
}

/**
 * Get canonical backend slug to send to create-order.php for a given BusinessPackage.
 * Use this for all checkout URLs and payload product_slug.
 */
export function getCanonicalSlugForPackage(pkg: BusinessPackage): string {
  return CHECKOUT_ALIAS_TO_CANONICAL[pkg.id] ?? CHECKOUT_ALIAS_TO_CANONICAL[pkg.slug] ?? pkg.slug;
}

/**
 * Build canonical checkout URL for a package id
 */
export function getCheckoutUrl(packageId: string, configParam?: string): string {
  const canonical = CHECKOUT_ALIAS_TO_CANONICAL[packageId] ?? packageId;
  // For complete-digital and hrms-gatepass we expose canonical backend slug directly
  const url = `/checkout?product=${canonical}`;
  if (configParam) return `${url}&config=${configParam}`;
  return url;
}
