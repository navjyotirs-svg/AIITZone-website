import type { Metadata } from "next";
import { BookDemoPageClient } from "@/components/book-demo/BookDemoPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Book a Software Demo",
  description:
    "Book a personalised demonstration of AIITZone software — ERP, CRM, HRMS, hospitality, education, healthcare and automation platforms for India and global businesses.",
  path: "/book-demo",
});

export default function BookDemoPage() {
  return <BookDemoPageClient />;
}
