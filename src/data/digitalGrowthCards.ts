import { Search, Megaphone, Palette, LucideIcon } from "lucide-react";

export type DigitalGrowthCard = {
  id: string;
  slug: string;
  productSlug: string;
  route: string;
  category: string;
  title: string;
  tagline: string;
  supportingLine: string;
  description: string;
  chips: string[];
  pricingLabel: string;
  pricingNote: string;
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  accent: "search" | "marketing" | "brand";
  enquiryIntent: string;
  billing: "MONTHLY" | "ONE_TIME";
  billingLabel: string;
};

export const DIGITAL_GROWTH_CARDS: DigitalGrowthCard[] = [
  {
    id: "seo-optimization",
    slug: "seo-optimization",
    productSlug: "seo-optimization-starter",
    route: "/services/seo-optimization",
    category: "SEARCH GROWTH",
    title: "SEO Optimization",
    tagline: "Rank Your Business Globally",
    supportingLine: "Turn Search Visibility Into Business Opportunities.",
    description:
      "A focused SEO Starter package for businesses looking to strengthen search visibility, technical health and local/organic discovery.",
    chips: [
      "Technical SEO Audit",
      "On-Page SEO",
      "Keyword Research",
      "Local SEO / Google Business",
      "Basic Content Optimization",
      "Monthly Performance Report",
    ],
    pricingLabel: "₹4,999 / month",
    pricingNote: "SEO Starter Plan — 1 Month. Starter scope: technical audit, agreed core pages, starter keyword set, local optimization, metadata/on-page improvements & monthly monitoring. No #1 ranking guarantee.",
    primaryCta: "BUY NOW — ₹4,999",
    primaryHref: "/checkout?product=seo-optimization-starter",
    secondaryCta: "EXPLORE SEO",
    secondaryHref: "/services/seo-optimization",
    image: "/images/seo-services-premium.webp",
    imageAlt: "SEO analytics command center showing organic visibility, keyword opportunities and technical health",
    icon: Search,
    accent: "search",
    enquiryIntent: "SEO Optimization",
    billing: "MONTHLY",
    billingLabel: "1 Month",
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    productSlug: "digital-marketing-starter",
    route: "/services/digital-marketing",
    category: "GROWTH MARKETING",
    title: "Digital Marketing",
    tagline: "Generate Leads. Build Visibility. Grow Faster.",
    supportingLine: "Reach the right audience with performance-focused campaigns.",
    description:
      "Campaign Strategy + Google/Meta setup for 1-2 agreed channels. Management & Growth Service — ad spend billed separately.",
    chips: [
      "Campaign Strategy",
      "Google / Meta Campaign Setup",
      "Audience Targeting",
      "Lead Generation Setup",
      "Remarketing Setup",
      "Performance Optimization",
    ],
    pricingLabel: "₹6,999 / month",
    pricingNote: "Digital Growth Starter — 1 Month. Ad/media spend is separate and not included. Service fee covers strategy, setup & optimization. Monthly report included.",
    primaryCta: "BUY NOW — ₹6,999",
    primaryHref: "/checkout?product=digital-marketing-starter",
    secondaryCta: "EXPLORE DIGITAL MARKETING",
    secondaryHref: "/services/digital-marketing",
    image: "/images/digital-marketing-premium.webp",
    imageAlt: "Digital marketing campaign command center showing leads, funnels and channel performance",
    icon: Megaphone,
    accent: "marketing",
    enquiryIntent: "Digital Marketing",
    billing: "MONTHLY",
    billingLabel: "1 Month",
  },
  {
    id: "branding-digital-presence",
    slug: "branding-digital-presence",
    productSlug: "branding-digital-presence-starter",
    route: "/services/branding-digital-presence",
    category: "BRAND GROWTH",
    title: "Branding & Online Presence",
    tagline: "Build a Brand Customers Remember.",
    supportingLine: "Build a Powerful Digital Presence.",
    description:
      "Brand presence starter for core visual identity and digital touchpoints. One-time project — starter kit & guidelines included.",
    chips: [
      "Brand Direction",
      "Core Visual Identity",
      "Color & Typography System",
      "Social Profile Branding",
      "Google Business Presence Review",
      "Digital Brand Guidelines",
    ],
    pricingLabel: "₹8,999 one-time",
    pricingNote: "Brand Presence Starter — One-Time. Includes starter kit & guidelines. Complete rebranding available via custom plan.",
    primaryCta: "BUY NOW — ₹8,999",
    primaryHref: "/checkout?product=branding-digital-presence-starter",
    secondaryCta: "EXPLORE BRANDING",
    secondaryHref: "/services/branding-digital-presence",
    image: "/images/ui-ux-design-premium.webp",
    imageAlt: "Brand identity studio board showing typography, website, mobile and social creatives",
    icon: Palette,
    accent: "brand",
    enquiryIntent: "Branding & Online Presence",
    billing: "ONE_TIME",
    billingLabel: "One-Time",
  },
];

export function getDigitalGrowthCardBySlug(slug: string) {
  return DIGITAL_GROWTH_CARDS.find((c) => c.slug === slug || c.productSlug === slug || c.id === slug);
}
export function getDigitalGrowthCardByProductSlug(productSlug: string) {
  return DIGITAL_GROWTH_CARDS.find((c) => c.productSlug === productSlug);
}
