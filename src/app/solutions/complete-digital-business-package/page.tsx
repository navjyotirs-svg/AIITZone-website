import type { Metadata } from "next";
import {
  createPackageMetadata,
  PackageDetailPage,
} from "@/components/packages/PackageDetailPage";
import "@/components/services/service-page.css";

export const metadata: Metadata = createPackageMetadata("complete-digital-business-package");

export default function CompleteDigitalPackagePage() {
  return <PackageDetailPage slug="complete-digital-business-package" />;
}