"use client";

import { ArrowRight } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import type { DigitalGrowthCard } from "@/data/digitalGrowthCards";

const ACCENT_MAP: Record<
  DigitalGrowthCard["accent"],
  { bar: string; badge: string; icon: string }
> = {
  search: {
    bar: "from-cyan-500 via-sky-500 to-teal-400",
    badge: "border-cyan-200 bg-cyan-50/95 text-cyan-700 dark:border-cyan-400/30 dark:bg-cyan-500/15 dark:text-cyan-300",
    icon: "border-cyan-300/70 bg-gradient-to-br from-cyan-50 to-teal-50 text-cyan-700 dark:from-cyan-500/20 dark:to-teal-500/20 dark:border-cyan-400/40 dark:text-cyan-300",
  },
  marketing: {
    bar: "from-violet-600 via-fuchsia-500 to-indigo-500",
    badge: "border-violet-200 bg-violet-50/95 text-violet-700 dark:border-fuchsia-400/30 dark:bg-fuchsia-500/15 dark:text-fuchsia-300",
    icon: "border-violet-300/70 bg-gradient-to-br from-violet-50 to-indigo-50 text-violet-700 dark:from-violet-500/20 dark:to-indigo-500/20 dark:border-fuchsia-400/40 dark:text-fuchsia-300",
  },
  brand: {
    bar: "from-amber-500 via-orange-500 to-rose-500",
    badge: "border-amber-200 bg-amber-50/95 text-amber-800 dark:border-orange-400/30 dark:bg-orange-500/15 dark:text-orange-300",
    icon: "border-amber-300/70 bg-gradient-to-br from-amber-50 to-orange-50 text-orange-700 dark:from-amber-500/20 dark:to-orange-500/20 dark:border-orange-400/40 dark:text-orange-300",
  },
};

export function DigitalGrowthCard({ card }: { card: DigitalGrowthCard }) {
  const Icon = card.icon;
  const accent = ACCENT_MAP[card.accent];

  return (
    <article
      className="group relative flex h-full flex-col rounded-[22px] border border-slate-200/80 bg-white shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-[5px] hover:border-cyan-500/50 hover:shadow-[0_18px_54px_rgba(13,131,221,0.18)] dark:border-cyan-500/25 dark:bg-[#061f36] dark:shadow-xl dark:shadow-slate-950/40 dark:hover:border-cyan-400/60 dark:hover:shadow-[0_18px_60px_rgba(13,131,221,0.22)]"
    >


      {/* Image */}
      <div className="relative aspect-[16/8.5] w-full shrink-0 overflow-hidden rounded-t-[22px] bg-slate-100 dark:bg-slate-900">
        <OptimizedLink href={card.route} aria-label={`Explore ${card.title}`} tabIndex={-1}>
          <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.025]">
            <PremiumCardImage
              src={card.image}
              alt={card.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>
        </OptimizedLink>

        {/* Badge */}
        <p className={`absolute left-4 top-3 z-20 inline-flex max-w-[calc(100%-2rem)] items-center rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] shadow-sm backdrop-blur ${accent.badge}`}>
          {card.category}
        </p>
      </div>

      {/* Floating icon */}
      <div className={`relative z-10 -mt-7 ml-6 flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] border shadow-md backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 ${accent.icon}`}>
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5 pt-3 sm:p-6 sm:pt-3">
        <h3 className="font-display text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
          <OptimizedLink href={card.route} className="transition-colors hover:text-[#0D83DD] dark:hover:text-cyan-300">
            {card.title}
          </OptimizedLink>
        </h3>
        
        {/* Concise description */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300" title={card.description}>
          {card.description}
        </p>

        {/* Compact highlight chips */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {card.chips.slice(0, 3).map((chip) => (
            <span
              key={chip}
              className="rounded-lg border border-slate-200/90 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 dark:border-cyan-500/20 dark:bg-[#08253e] dark:text-slate-200"
            >
              {chip}
            </span>
          ))}
          {card.chips.length > 3 && (
            <span className="rounded-lg border border-slate-200/90 bg-slate-100/90 px-2 py-1 text-[11px] font-semibold text-slate-600 dark:border-cyan-500/20 dark:bg-[#08253e] dark:text-slate-300">
              +{card.chips.length - 3}
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mt-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-display text-lg font-bold text-slate-900 dark:text-white">{card.pricingLabel}</p>
          </div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400" title={card.pricingNote}>
            {card.pricingNote}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-auto flex flex-col items-stretch gap-2.5 pt-5">
          <OptimizedLink
            href={card.primaryHref}
            className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-4 py-2 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)] transition hover:shadow-[0_6px_20px_rgba(255,138,0,0.45)] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            {card.primaryCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </OptimizedLink>
          <OptimizedLink
            href={card.secondaryHref}
            className="inline-flex w-full min-h-10 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white/40 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm transition-all hover:bg-slate-50 hover:text-cyan-700 dark:border-cyan-500/20 dark:bg-[#061f36]/40 dark:text-slate-300 dark:hover:border-cyan-500/40 dark:hover:bg-[#08253e] dark:hover:text-cyan-300"
          >
            <span>{card.secondaryCta}</span>
            <ArrowRight className="h-3.5 w-3.5 opacity-70 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
          </OptimizedLink>
        </div>
      </div>
    </article>
  );
}
