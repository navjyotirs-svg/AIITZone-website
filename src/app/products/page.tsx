import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { createPageMetadata } from "@/lib/seo";
import { products } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Software Products & Ready Platforms",
  description:
    "Explore Restaurant POS, School ERP, College ERP, University ERP, Hospital Management, Clinic Software, HRMS, CRM, Inventory, Payroll, Billing, and Custom ERP products.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <MarketingPage
      eyebrow="Products"
      title="Ready-to-demo software products with room to customize"
      description="Start from proven modules for common business needs, then adapt fields, workflows, reports, and integrations to your organization."
      items={products}
    />
  );
}
