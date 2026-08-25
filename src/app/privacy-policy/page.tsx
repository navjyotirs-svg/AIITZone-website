import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy policy for AIITZone (Navjyoti Global Solutions Pvt. Ltd.) — website inquiries, lead forms, demo requests and project communication.",
  path: "/privacy-policy",
});

const sections = [
  {
    title: "Information we collect",
    body: [
      "When you use our website, we may collect information you provide directly through forms, such as your name, email address, phone number, company name, service interest, and the message you send with an inquiry.",
      "We may also collect limited technical data, such as browser type, device type, pages visited, and general location, to keep the website secure, measure performance, and improve the experience.",
    ],
  },
  {
    title: "How we use information",
    body: [
      "Your information is used to respond to inquiries, schedule demos, prepare quotations, deliver services, provide support, and send updates you have requested.",
      "We use website usage data in aggregate to understand what content is useful and to keep the site secure. We do not use your data for automated decision-making that significantly affects you.",
    ],
  },
  {
    title: "Data sharing",
    body: [
      "We do not sell or rent personal information. Data may be shared with trusted service providers only when necessary for communication, hosting, analytics, payment processing, or project delivery, and only to the extent required for those services.",
      "We may disclose information where required by law or to protect the rights, property, or safety of the company, our clients, or the public.",
    ],
  },
  {
    title: "Data retention and security",
    body: [
      "Lead and project records are retained only as long as required for business, legal, and support purposes, and are then deleted or anonymized.",
      "We apply reasonable administrative and technical safeguards, including access controls and secure storage, to protect personal information against unauthorized access or loss.",
    ],
  },
  {
    title: "Your choices",
    body: [
      "You may ask us to access, correct, or delete the personal information we hold about you, or to stop processing it for specific purposes, by contacting us at the address below.",
      "If you receive email updates from us, you can request to be removed from future communications at any time.",
    ],
  },
  {
    title: "Contact",
    body: [
      "For any privacy-related question or request, contact us at future.navjyoti@gmail.com or Navjyoti Global Solution Pvt. Ltd., Gurugram, Haryana, India.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <MarketingPage
      eyebrow="Privacy"
      title="Privacy Policy"
      description="We collect only the information needed to respond to inquiries, provide demos, prepare proposals, and deliver services."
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
