import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Navjyoti Technology – AIITZone | Gurugram",
  description:
    "Contact Navjyoti Global Solutions Pvt. Ltd. (AIITZone.com) in Gurugram, Haryana for software development, AI, ERP, CRM, HRMS, web and mobile solutions. Book a demo or request a quote.",
  path: "/contact-us",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
