import type { Metadata } from "next";
import { ContactPageClient } from "@/components/contact/ContactPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us",
  description:
    "Get in touch with AIITZone (Navjyoti Global Solutions Pvt. Ltd.) in Gurugram, Haryana. Contact us for AI solutions, custom web development, ERP, CRM, mobile apps and digital growth.",
  path: "/contact-us",
});

export default function ContactPage() {
  return <ContactPageClient />;
}
