import React from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { cn } from "@/lib/cn";

interface CompanyCTAGroupProps {
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  className?: string;
}

export function CompanyCTAGroup({
  primaryLabel = "Book Free Consultation",
  primaryHref = "/book-demo",
  secondaryLabel = "Request Quote",
  secondaryHref = "/request-quote",
  className,
}: CompanyCTAGroupProps) {
  return (
    <div className={cn("mt-8 flex flex-wrap items-center gap-4 sm:gap-5", className)}>
      {primaryLabel && primaryHref ? (
        <ButtonLink
          href={primaryHref}
          className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 px-6 font-semibold text-white shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-cyan-500/35 hover:-translate-y-0.5"
        >
          <span>{primaryLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </ButtonLink>
      ) : null}

      {secondaryLabel && secondaryHref ? (
        <ButtonLink
          href={secondaryHref}
          variant="secondary"
          className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 transition-all duration-300 hover:border-cyan-600 hover:text-slate-900 dark:border-white/15 dark:bg-white/5 dark:text-slate-200 dark:hover:border-cyan-400/40 dark:hover:text-white"
        >
          <span>{secondaryLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </ButtonLink>
      ) : null}
    </div>
  );
}
