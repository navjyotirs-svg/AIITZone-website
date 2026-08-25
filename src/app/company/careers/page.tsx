import type { Metadata } from "next";
import { CareersPageClient } from "@/components/company/CareersPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Careers",
  description:
    "Explore open software engineering, UI/UX design, QA and delivery roles at AIITZone — Navjyoti Global Solutions Pvt. Ltd. in Gurugram.",
  path: "/company/careers",
});

export default function CareersPage() {
  return <CareersPageClient />;
}
