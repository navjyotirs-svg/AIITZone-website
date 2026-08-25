import type { Metadata } from "next";
import {
  createPackageMetadata,
  PackageDetailPage,
} from "@/components/packages/PackageDetailPage";
import "@/components/services/service-page.css";

export const metadata: Metadata = createPackageMetadata("hrms-digital-gatepass");

export default function HrmsGatePassPage() {
  return <PackageDetailPage slug="hrms-digital-gatepass" />;
}