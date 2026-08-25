import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "E-Commerce Solutions",
  description:
    "Secure online commerce platforms with catalogues, checkout, payments, inventory integrations, CRM and order workflows.",
  path: "/services/ecommerce-solutions",
});

const childLinks = [
  { label: "E-Commerce Development", href: "/services/ecommerce-development" },
];

export default function EcommerceSolutionsPage() {
  return (
    <>
      <MarketingPage
        eyebrow="E-Commerce Solutions"
        title="Secure online commerce platforms"
        description="Build product catalogues, checkout flows, payment integrations, inventory sync and CRM connections that convert browsers into buyers."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our e-commerce services"
              description="Every service is designed for secure, scalable online commerce."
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