import type { Metadata } from "next";
import { IndustriesPage } from "@/components/industries/IndustriesPage";
import { createPageMetadata } from "@/lib/seo";
import "@/components/industries/industry-card.css";

export const metadata: Metadata = createPageMetadata({
  title: "Industry Software Solutions | Navjyoti Technology – AIITZone",
  description:
    "Navjyoti delivers industry software through AIITZone.com for restaurants, hotels, schools, colleges, universities, hospitals, clinics and manufacturing — built around real operational workflows in Gurugram and beyond.",
  path: "/industries",
});

export default function IndustriesPageRoute() {
  return <IndustriesPage />;
}
