import type { Metadata } from "next";
import {
  createPackageMetadata,
  PackageDetailPage,
} from "@/components/packages/PackageDetailPage";
import "@/components/services/service-page.css";

export const metadata: Metadata = createPackageMetadata("hrms-package");

export default function HrmsPackagePage() {
  return <PackageDetailPage slug="hrms-package" />;
}