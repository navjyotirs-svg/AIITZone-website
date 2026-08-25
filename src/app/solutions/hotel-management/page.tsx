import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { Hotel } from "lucide-react";
import { createPageMetadata } from "@/lib/seo";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";

export const metadata: Metadata = createPageMetadata({
  title: "Hotel Management Platform",
  description:
    "A configurable hotel operations platform for reservations, rooms, guests, housekeeping, billing and management reporting.",
  path: "/solutions/hotel-management",
});

const modules = [
  "Reservations",
  "Room status",
  "Guest CRM",
  "Housekeeping",
  "Billing",
  "Reports",
];

export default function HotelManagementPage() {
  return (
    <>
      <MarketingPage
        eyebrow="Hotel Management"
        title="A configurable platform for hotel operations"
        description="Launch with proven modules for reservations, rooms, guests, housekeeping and billing, then configure workflows and reporting around your property."
      >
        <MotionSection className="py-20">
          <div className="section-shell">
            <SectionHeader
              eyebrow="Modules"
              title="Core modules included in the platform"
              description="Every hotel management deployment includes the modules needed to run reservations, room operations, guest services and billing."
            />
            <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {modules.map((module) => (
                <div key={module} className="flex items-center gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-4">
                  <Hotel className="h-5 w-5 shrink-0 text-brand" />
                  <span className="text-sm font-medium text-[var(--text-primary)]">{module}</span>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>
      </MarketingPage>
    </>
  );
}