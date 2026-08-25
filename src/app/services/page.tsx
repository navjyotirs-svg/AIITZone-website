import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { createPageMetadata } from "@/lib/seo";
import { services } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Software Development Services",
  description:
    "Website development, ecommerce, ERP, CRM, POS, HRMS, inventory, mobile app, AI, automation, SEO, and custom software services.",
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
