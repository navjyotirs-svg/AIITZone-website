import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Hospitality Software",
  description:
    "Connected platforms for restaurant and hotel operations covering POS, kitchen, reservations, rooms, guests, inventory, billing and reporting.",
  path: "/services/hospitality-software",
});

const childLinks = [
  { label: "Restaurant Software", href: "/services/restaurant-software" },
  { label: "Hotel Management Software", href: "/services/hotel-management-software" },
];

export default function HospitalitySoftwarePage() {
  return (
    <>
      <MarketingPage
        eyebrow="Hospitality Software"
        title="Connected platforms for restaurant and hotel operations"
        description="Build hospitality software covering POS, kitchen operations, reservations, room management, guest CRM and multi-branch reporting."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our hospitality software services"
              description="Every service is designed for the operational requirements of restaurants and hotels."
            />
            <div className="mt-10 flex flex-wrap gap-3">
              {childLinks.map((link) => (
                <OptimizedLink
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-white px-4 py-2 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-white dark:bg-slate-800"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </OptimizedLink>
              ))}
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}