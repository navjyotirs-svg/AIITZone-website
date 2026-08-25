import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight, Utensils } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Restaurant Management Platform",
  description:
    "An integrated restaurant platform covering POS, billing, kitchen orders, menu management, inventory and daily reporting for restaurants and food-service operations.",
  path: "/solutions/restaurant-management",
});

const modules = [
  "POS",
  "Billing",
  "Kitchen display",
  "Inventory",
  "Menu management",
  "Reports",
];

const childSolutions = [
  { label: "Restaurant POS", href: "/products/restaurant-pos" },
  { label: "Restaurant Billing", href: "/products/restaurant-billing" },
  { label: "Restaurant Inventory", href: "/products/restaurant-inventory" },
];

export default function RestaurantManagementPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Restaurant Management"
        title="An integrated platform for restaurant operations"
        description="Launch with proven POS, billing, kitchen and inventory modules, then configure workflows, menus and reporting around your restaurant operations."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Modules"
              title="Core modules included in the platform"
              description="Every restaurant management deployment includes the modules needed to run counter billing, kitchen operations, menu control and inventory."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                  <Utensils className="h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">{module}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <SectionHeader
                eyebrow="Available solutions"
                title="Individual modules you can configure"
                description="Each module is available as a standalone solution or as part of the integrated platform."
              />
              <div className="mt-6 flex flex-wrap gap-3">
                {childSolutions.map((solution) => (
                  <OptimizedLink
                    key={solution.href}
                    href={solution.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white dark:bg-slate-800"
                  >
                    {solution.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </OptimizedLink>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}