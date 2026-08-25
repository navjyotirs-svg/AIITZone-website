import { redirect } from "next/navigation";
import { ServicePageData } from "./serviceTypes";
import { coreDevelopmentServices } from "./coreDevelopment";
import { businessSoftwareServices } from "./businessSoftware";
import { aiAutomationServices } from "./aiAutomation";
import { digitalGrowthServices } from "./digitalGrowth";
import { cloudTechnologyServices } from "./cloudTechnology";
import { industrySoftwareServices } from "./industrySoftware";

export const allServicePageData: ServicePageData[] = [
  ...coreDevelopmentServices,
  ...businessSoftwareServices,
  ...aiAutomationServices,
  ...digitalGrowthServices,
  ...cloudTechnologyServices,
  ...industrySoftwareServices,
];

// Alternate slugs that resolve to a canonical service page. This keeps
// older URLs working without duplicating page content.
export const serviceSlugAliases: Record<string, string> = {
  "clinic-management-software": "clinic-management",
  "clinic-software": "clinic-management",
  "hotel-software": "hotel-management-software",
  "hospital-management-software": "hospital-management-system",
  "school-management-software": "school-erp",
  "college-management-software": "college-erp",
  "university-management-software": "university-erp",
};

export function getServiceBySlug(slug: string): ServicePageData | undefined {
  const canonicalSlug = serviceSlugAliases[slug] ?? slug;
  return allServicePageData.find((s) => s.slug === canonicalSlug);
}

export function resolveServiceSlug(slug: string): string {
  const alias = serviceSlugAliases[slug];
  return alias ?? slug;
}

// Called from the dynamic route to keep old links compatible. Returns true
// when a redirect was issued for an alias slug.
export function redirectServiceAlias(slug: string): boolean {
  const alias = serviceSlugAliases[slug];
  if (alias) {
    redirect(`/services/${alias}`);
    return true;
  }
  return false;
}
