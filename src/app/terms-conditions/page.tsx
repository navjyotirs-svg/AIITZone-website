import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Terms & Conditions",
  description:
    "Terms and conditions for using the AIITZone (Navjyoti Global Solutions Pvt. Ltd.) website and requesting software development services.",
  path: "/terms-conditions",
});

const sections = [
  {
    title: "Website use",
    body: [
      "This website is provided for information, inquiry, and consultation purposes. You agree to use the site lawfully and to not misuse forms, attempt unauthorized access to systems, or copy proprietary content without permission.",
    ],
  },
  {
    title: "Inquiries and quotations",
    body: [
      "Information you submit through forms is treated as an inquiry and does not by itself create a binding agreement. Pricing, scope, timelines, deliverables, support, and payment terms are confirmed separately in written proposals or agreements.",
    ],
  },
  {
    title: "Intellectual property",
    body: [
      "Website design, copy, graphics, and other materials on this site remain the property of Navjyoti Global Solution Pvt. Ltd. unless otherwise stated. Ownership of work products created for clients is defined in the applicable project agreement.",
    ],
  },
  {
    title: "Project delivery",
    body: [
      "Project-specific terms, including milestones, acceptance criteria, maintenance, and support, are governed by the written agreement signed for each engagement. Nothing on this website overrides the terms of a signed agreement.",
    ],
  },
  {
    title: "Limitations",
    body: [
      "We make reasonable efforts to keep website information accurate and current, but website content does not constitute a formal quote, guarantee, or contract. We are not liable for reliance on general website content without a written agreement.",
    ],
  },
  {
    title: "Changes",
    body: [
      "We may update these terms from time to time. The version posted on this page reflects the most current terms, and continued use of the website after changes are published means you accept the updated terms.",
    ],
  },
  {
    title: "Contact",
    body: [
      "For questions about these terms, contact us at future.navjyoti@gmail.com or Navjyoti Global Solution Pvt. Ltd., Gurugram, Haryana, India.",
    ],
  },
];

export default function TermsPage() {
  return (
    <MarketingPage
      eyebrow="Legal"
      title="Terms & Conditions"
      description="These terms outline general website usage and inquiry expectations. Project-specific terms are defined in formal proposals and agreements."
    >
      <MotionSection className="py-20">
        <div className="section-shell max-w-4xl">
          <p className="mb-10 text-sm text-[var(--text-muted)]">Last updated: 31 July 2026</p>
          <div className="flex flex-col gap-8">
            {sections.map((section) => (
              <section key={section.title} className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
                <h2 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {section.title}
                </h2>
                {section.body.map((paragraph, index) => (
                  <p key={index} className="mt-3 text-base leading-8 text-[var(--text-secondary)]">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </div>
      </MotionSection>
    </MarketingPage>
  );
}
