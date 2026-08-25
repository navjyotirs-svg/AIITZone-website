import type { Metadata } from "next";
import { MarketingPage } from "@/components/MarketingPage";
import { MotionSection } from "@/components/MotionSection";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { createPageMetadata } from "@/lib/seo";
import { portfolioItems } from "@/data/siteData";

export const metadata: Metadata = createPageMetadata({
  title: "Portfolio & Software Work",
  description:
    "Explore software, website, ERP, CRM, app and UI design work delivered by AIITZone — Navjyoti Global Solutions Pvt. Ltd.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <MarketingPage
      eyebrow="Portfolio"
      title="A showcase of practical, high-impact digital work"
      description="Our portfolio spans websites, apps, ERP, CRM, and UI design projects built for measurable outcomes."
    >
      <MotionSection className="py-20">
        <div className="section-shell grid gap-5 md:grid-cols-2">
          {portfolioItems.map((item) => (
            <article key={item.title} className="premium-visual-card group rounded-lg border border-slate-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-slate-900">
              <PremiumCardImage src={item.image} alt={item.title} />
              <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-aqua">{item.category}</p>
              <h2 className="mt-2 font-display text-2xl font-bold">{item.title}</h2>
              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
              <p className="mt-4 font-semibold text-brand">{item.result}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {item.stack.map((tech) => (
                  <span key={tech} className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-300">
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </MotionSection>
    </MarketingPage>
  );
}
