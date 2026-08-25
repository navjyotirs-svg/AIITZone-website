import type { Metadata } from "next";
import { IndustriesPage } from "@/components/industries/IndustriesPage";
import { createPageMetadata } from "@/lib/seo";
import "@/components/industries/industry-card.css";

export const metadata: Metadata = createPageMetadata({
  title: "Industries",
  description:
    "Industry software for restaurants, hotels, schools, colleges, universities, hospitals, clinics, and manufacturing built around real operating workflows.",
  path: "/industries",
});

export default function IndustriesPageRoute() {
  return <IndustriesPage />;
}
