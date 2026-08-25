import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { ArrowRight } from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { OptimizedLink } from "@/components/OptimizedLink";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Cloud, Growth & Support",
  description:
    "Cloud infrastructure, deployment, security, search visibility and ongoing technical support for reliable digital operations.",
  path: "/services/cloud-growth-support",
});

const childLinks = [
  { label: "Cloud Solutions", href: "/services/cloud-solutions" },
  { label: "SEO Optimization", href: "/services/seo" },
  { label: "Digital Marketing", href: "/services/digital-marketing" },
  { label: "Website Maintenance", href: "/services/website-maintenance" },
];

export default function CloudGrowthSupportPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Cloud, Growth & Support"
        title="Cloud infrastructure, growth and ongoing support"
        description="Deploy on reliable cloud infrastructure, improve search visibility, run digital marketing campaigns and maintain your digital operations with ongoing support."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Available solutions"
              title="Explore our cloud, growth and support services"
              description="Every service is designed for reliable, scalable digital operations."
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