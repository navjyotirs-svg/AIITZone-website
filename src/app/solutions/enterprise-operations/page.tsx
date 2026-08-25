import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight, Building2 } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Enterprise Operations Suite",
  description:
    "Connected business applications for finance, employees, customers, inventory, billing and approvals.",
  path: "/solutions/enterprise-operations",
});

const modules = [
  "ERP",
  "CRM",
  "HRMS",
  "Inventory",
  "Billing",
  "Approvals",
];

const childSolutions = [
  { label: "ERP", href: "/products/erp" },
  { label: "CRM", href: "/products/crm" },
  { label: "HRMS", href: "/products/hrms" },
  { label: "Inventory", href: "/products/inventory" },
  { label: "Billing", href: "/products/billing" },
];

export default function EnterpriseOperationsPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Enterprise Operations"
        title="Connected business applications for modern enterprises"
        description="Launch with a connected suite covering finance, employees, customers, inventory, billing and approvals, then configure workflows and permissions around your operations."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Modules"
              title="Core modules included in the suite"
              description="Every enterprise operations deployment includes the modules needed to run finance, HR, sales, inventory and approvals."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                  <Building2 className="h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">{module}</span>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <SectionHeader
                eyebrow="Available solutions"
                title="Individual modules you can configure"
                description="Each module is available as a standalone solution or as part of the integrated suite."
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