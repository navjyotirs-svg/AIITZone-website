import { redirect } from "next/navigation";
import type { ServicePageData } from "@/data/services/serviceTypes";
import { industryPages } from "./industryPages";

export const allIndustryPageData: ServicePageData[] = industryPages;

// Alternate slugs that resolve to a canonical industry page. Keeps older or
// broader labels pointing to the closest matching industry page.
export const industrySlugAliases: Record<string, string> = {
  education: "school",
  healthcare: "hospital",
  hospitality: "hotel",
  nonprofits: "ngo",
  "non-profit": "ngo",
};

export function getIndustryBySlug(slug: string): ServicePageData | undefined {
  const canonicalSlug = industrySlugAliases[slug] ?? slug;
  return allIndustryPageData.find((s) => s.slug === canonicalSlug);
}

export function resolveIndustrySlug(slug: string): string {
  return industrySlugAliases[slug] ?? slug;
}

export function redirectIndustryAlias(slug: string): boolean {
  const alias = industrySlugAliases[slug];
  if (alias) {
    redirect(`/industries/${alias}`);
    return true;
  }
  return false;
}
