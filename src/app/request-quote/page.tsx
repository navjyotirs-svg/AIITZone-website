import type { Metadata } from "next";
import { LeadFormLoader } from "@/components/LeadFormLoader";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Request a Software Quote",
  description:
    "Request a quote for website development, ecommerce, ERP, CRM, restaurant software, school ERP, hospital management, apps, SEO, or automation.",
  path: "/request-quote",
});

export default function RequestQuotePage() {
  return (
    <MarketingPage
      eyebrow="Request Quote"
      title="Get a practical project estimate"
      description="Tell us about your business, modules, timeline, integrations, and must-have features. We will respond with a structured next step."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            eyebrow="How quoting works"
            title="Discovery first, proposal second"
            description="We clarify your process, users, data, integrations, reports, and launch priorities before finalizing scope. That keeps the budget realistic and the product useful."
          />
          <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
            <LeadFormLoader source="request-quote" />
          </div>
        </div>
      </MotionSection>
    </MarketingPage>
  );
}
