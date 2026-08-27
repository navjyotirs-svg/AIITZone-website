import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { FAQSection } from "@/components/faq/FAQSection";
import { JsonLd } from "@/components/JsonLd";
import { createPageMetadata, siteUrl } from "@/lib/seo";
import { globalFAQCategories } from "@/data/faqs/globalFAQs";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development FAQs | Navjyoti Technology – AIITZone",
  description:
    "FAQs about Navjyoti software development via AIITZone — pricing, AI and automation, ERP, HRMS, support and engagement models for businesses in India.",
  path: "/resources/faqs",
});

export default function FAQsPage() {
  const allFaqs = globalFAQCategories.flatMap((c) => c.items).slice(0, 12);
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/resources/faqs#faq`,
    mainEntity: allFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <>
      <JsonLd data={faqSchema} />
      <MarketingPage
        eyebrow="FAQs"
        title="Answers to common questions"
        description="Explore answers about our software development process, pricing, integrations, timelines, support, and technology solutions."
        heroClassName="pt-20 pb-10"
      >
        <FAQSection hideHeading className="faq-section--page" />
      </MarketingPage>
    </>
  );
}
