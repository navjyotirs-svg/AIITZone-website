import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Business Software & ERP",
  description:
    "Connected enterprise applications for finance, employees, sales, inventory, approvals, billing and operational reporting.",
  path: "/services/business-software-erp",
});

const childLinks = [
  { label: "ERP Development", href: "/services/erp-software" },
  { label: "CRM Development", href: "/services/crm-development" },
  { label: "HRMS Development", href: "/services/hrms-development" },
  { label: "Inventory Software", href: "/services/inventory-management" },
  { label: "Billing & POS", href: "/services/billing-pos-software" },
];

export default function BusinessSoftwareErpPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Business Software & ERP"
        title="Connected enterprise applications"
        description="Build connected enterprise software for finance, HR, sales, inventory, billing and approvals with workflow automation and operational reporting."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our business software and ERP services"
              description="Every service is designed for connected, scalable enterprise operations."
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