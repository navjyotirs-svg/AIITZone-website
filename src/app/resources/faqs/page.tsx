import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { FAQSection } from "@/components/faq/FAQSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development FAQs",
  description:
    "Frequently asked questions about AIITZone' software development process, pricing, AI and automation, ERP, support, and engagement models.",
  path: "/resources/faqs",
});

export default function FAQsPage() {
  return (
    <MarketingPage
      eyebrow="FAQs"
      title="Answers to common questions"
      description="Explore answers about our software development process, pricing, integrations, timelines, support, and technology solutions."
      heroClassName="pt-20 pb-10"
    >
      <FAQSection hideHeading className="faq-section--page" />
    </MarketingPage>
  );
}
