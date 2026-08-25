import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { SectionHeader } from "@/components/SectionHeader";
import { createPageMetadata } from "@/lib/seo";
import { resourcesMenu } from "@/data/navigation/resourcesMenu";

export const metadata: Metadata = createPageMetadata({
  title: "Resources",
  description:
    "Case studies, FAQs, blog insights, pricing, engagement models, support and documentation from AIITZone — Navjyoti Global Solutions Pvt. Ltd.",
  path: "/resources",
});

export default function ResourcesPage() {
  return (
    <MarketingPage
      eyebrow="Resources"
      title="Everything you need to plan your software project"
      description="Case studies, guides, pricing and engagement models, FAQs, and support information to help you decide, plan, and launch with confidence."
    >
      <MotionSection className="py-20">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Explore resources"
            title="Start with the section that matches your question"
            description="Each resource helps you move one step closer to a clear, practical software decision."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {resourcesMenu.items.map((item) => {
              const Icon = item.icon;
              return (
                <OptimizedLink
                  key={item.id}
                  href={item.href}
                  className="group flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[var(--accent-primary)] dark:bg-blue-500/15">
                    {Icon ? <Icon className="h-6 w-6" aria-hidden="true" /> : null}
                  </span>
                  <h2 className="mt-4 font-display text-lg font-bold text-[var(--text-primary)]">{item.label}</h2>
                  <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">{item.description}</p>
                  <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[var(--accent-primary)]">
                    Open
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </OptimizedLink>
              );
            })}
          </div>
        </div>
      </MotionSection>
    </MarketingPage>
  );
}
