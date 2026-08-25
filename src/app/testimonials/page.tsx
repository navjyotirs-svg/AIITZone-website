import type { Metadata } from "next";
import { Star } from "lucide-react";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { createPageMetadata } from "@/lib/seo";
import { testimonials } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Client Testimonials",
  description:
    "Read client testimonials for AIITZone software — ERP, CRM, POS and website development services.",
  path: "/testimonials",
});

export default function TestimonialsPage() {
  return (
    <MarketingPage
      eyebrow="Testimonials"
      title="Client feedback from software that works in daily operations"
      description="We focus on practical adoption, clear dashboards, and business outcomes clients can feel after launch."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <article key={item.name} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-slate-900">
              <div className="mb-4 flex gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
              </div>
              <p className="leading-7 text-slate-700 dark:text-slate-200">&ldquo;{item.quote}&rdquo;</p>
              <p className="mt-5 font-semibold text-brand">{item.name}</p>
            </article>
          ))}
        </div>
      </MotionSection>
    </MarketingPage>
  );
}
