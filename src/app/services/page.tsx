import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { createPageMetadata } from "@/lib/seo";
import { services } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Services in Gurugram | Navjyoti Technology",
  description:
    "Navjyoti delivers software development services through AIITZone.com — website, e-commerce, ERP, CRM, HRMS, POS, mobile apps, AI automation and custom software for businesses in Gurugram, Delhi NCR and across India.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <MarketingPage
      eyebrow="Services"
      title="Complete software development services for modern businesses"
      description="Choose a focused service or combine website, ERP, CRM, mobile, automation, and marketing systems into one connected digital growth platform."
      items={services}
      detailHrefBase="/services"
    />
  );
}
