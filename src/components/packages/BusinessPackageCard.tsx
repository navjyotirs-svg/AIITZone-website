import { ArrowRight } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { PurchaseButton } from "@/components/ui/PurchaseButton";
import { DemoDropdown } from "@/components/navigation/DemoDropdown";
import { getCanonicalSlugForPackage } from "@/lib/checkoutProductResolver";
import type { BusinessPackage } from "@/data/businessPackages";

type BusinessPackageCardProps = {
  pkg: BusinessPackage;
  className?: string;
};

/**
 * Compact, premium package card used on the homepage Business Packages
 * section. Deliberately a short summary — detailed content lives on the
 * destination page. Hover intent uses transform/opacity only (no layout
 * animation) and routes are prefetched on hover/focus via OptimizedLink.
 */
export function BusinessPackageCard({ pkg, className = "" }: BusinessPackageCardProps) {
  const Icon = pkg.icon;

  return (
    <article
      data-package-card=""
      className={`group relative flex h-full flex-col rounded-[22px] border border-slate-200/80 bg-white shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-[5px] hover:border-cyan-500/50 hover:shadow-[0_18px_54px_rgba(13,131,221,0.18)] dark:border-cyan-500/25 dark:bg-[#061f36] dark:shadow-xl dark:shadow-slate-950/40 dark:hover:border-cyan-400/60 dark:hover:shadow-[0_18px_60px_rgba(13,131,221,0.22)] ${className}`}
    >
      {/* Floating Demo Button (positioned relative to the card so it doesn't get clipped by the image wrapper's overflow-hidden) */}
      <div className="absolute right-4 top-3 z-30">
        <DemoDropdown packageId={pkg.id} variant="circular" />
      </div>

      {/* Image */}
      <div className="relative aspect-[16/8.5] w-full shrink-0 overflow-hidden rounded-t-[22px] bg-slate-100 dark:bg-slate-900">
        <OptimizedLink href={pkg.route} aria-label={`Explore ${pkg.title}`} tabIndex={-1}>
          <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.025]">
            <PremiumCardImage
              src={pkg.image}
              alt={pkg.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </OptimizedLink>

        {/* Badge */}
        <p className="absolute left-4 top-3 z-20 inline-flex max-w-[calc(100%-2rem)] items-center rounded-full border border-cyan-200 bg-cyan-50/95 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-cyan-700 shadow-sm backdrop-blur dark:border-cyan-400/40 dark:bg-[#041a30]/90 dark:text-cyan-300">
          {pkg.badge}
        </p>
      </div>

      {/* Floating icon */}
      <div className="relative z-10 -mt-7 ml-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border border-cyan-300/80 bg-cyan-50 text-cyan-800 shadow-md shadow-cyan-500/10 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 dark:border-cyan-400/50 dark:bg-gradient-to-br dark:from-[#082d4b] dark:to-[#041a30] dark:text-cyan-400 dark:shadow-lg dark:shadow-cyan-500/20">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 pt-3 sm:p-6 sm:pt-3">
        <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
          <OptimizedLink href={pkg.route} className="transition-colors hover:text-cyan-700 dark:hover:text-cyan-300">
            {pkg.title}
          </OptimizedLink>
        </h3>

        {/* Concise description */}
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2" title={pkg.card.description}>
          {pkg.card.description}
        </p>

        {/* Price / custom pricing */}
        <div className="mt-4">
          {pkg.price.type === "range" ? (
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {pkg.price.min} – {pkg.price.max}
            </p>
          ) : pkg.price.type === "fixed" ? (
            <p className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {pkg.price.amount}
            </p>
          ) : (
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">
              {pkg.price.label}
            </p>
          )}
          <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            {pkg.price.note}
          </p>
        </div>

        {/* Compact highlight chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {pkg.card.chips.slice(0, 3).map((chip) => (
            <span
              key={chip}
              className="rounded-lg border border-slate-200/90 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-cyan-500/20 dark:bg-[#08253e] dark:text-slate-200"
            >
              {chip}
            </span>
          ))}
          {pkg.card.chips.length > 3 && (
            <span className="rounded-lg border border-slate-200/90 bg-slate-100/90 px-2 py-1 text-[11px] font-semibold text-slate-600 dark:border-cyan-500/20 dark:bg-[#08253e] dark:text-slate-300">
              +{pkg.card.chips.length - 3}
            </span>
          )}
        </div>

        {pkg.card.addonLine ? (
          <p className="mt-2.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
            {pkg.card.addonLine}
          </p>
        ) : null}

        {/* Footer: Primary CTA + Explore Link */}
        <div className="mt-auto flex flex-col items-stretch gap-2.5 pt-5">
          <PurchaseButton 
            href={pkg.price.type === "fixed" ? `/checkout?product=${getCanonicalSlugForPackage(pkg)}` : `/request-quote?package=${pkg.id}`} 
            label={pkg.price.type === "fixed" ? `BUY NOW — ${pkg.price.amount}` : "Configure & Pricing"}
            className="w-full text-sm min-h-10 shadow-glow transition-all hover:shadow-[var(--shadow-lg)]"
          />
          
          <OptimizedLink
            href={pkg.route}
            className="inline-flex w-full min-h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/40 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-cyan-700 dark:border-cyan-500/20 dark:bg-[#061f36]/40 dark:text-slate-300 dark:hover:border-cyan-500/40 dark:hover:bg-[#08253e] dark:hover:text-cyan-300"
          >
            <span>{pkg.card.ctaLabel}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </OptimizedLink>
        </div>
      </div>
    </article>
  );
}