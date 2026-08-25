"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ChevronUp } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { cn } from "@/lib/cn";

export type CompactCategoryCardProps = {
  id?: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  icon?: LucideIcon | React.ReactNode;
  capabilities: string[];
  childSolutions?: { label: string; href: string }[];
  cta: { label: string; href: string };
  className?: string;
};

export function CompactCategoryCard({
  id,
  title,
  description,
  image,
  imageAlt,
  icon,
  capabilities,
  childSolutions = [],
  cta,
  className,
}: CompactCategoryCardProps) {
  const [popoverOpen, setPopoverOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Maximum 4 primary capabilities shown
  const primaryCapabilities = capabilities.slice(0, 4);

  // Handle outside click & Escape key for popover
  useEffect(() => {
    if (!popoverOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setPopoverOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setPopoverOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [popoverOpen]);

  return (
    <article
      id={id || title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
      data-category-card=""
      className={cn(
        "group relative flex flex-col h-full min-w-0 overflow-hidden rounded-[22px] border border-slate-200/80 bg-white dark:bg-[#061f36] shadow-lg shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-500/50 hover:shadow-xl hover:shadow-cyan-500/10 dark:border-cyan-500/30 dark:bg-gradient-to-br dark:from-[#061f36]/98 dark:to-[#03172a]/98 dark:shadow-xl dark:shadow-slate-950/40 dark:hover:border-cyan-400/60 dark:hover:shadow-2xl dark:hover:shadow-cyan-500/15",
        className
      )}
    >
      {/* 1. Category Media Header */}
      {image && imageAlt ? (
        <div className="relative aspect-[16/8.7] w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
          <PremiumCardImage
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      ) : null}

      {/* 2. Floating Icon Badge */}
      <div className="relative z-10 -mt-7 ml-6 flex h-13 w-13 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-[15px] border border-cyan-300/80 bg-cyan-50 dark:bg-[#082d4b] text-cyan-800 shadow-md shadow-cyan-500/10 backdrop-blur-md dark:border-cyan-400/50 dark:bg-gradient-to-br dark:from-[#082d4b] dark:to-[#041a30] dark:text-cyan-400 dark:shadow-lg dark:shadow-cyan-500/20">
        {React.isValidElement(icon)
          ? icon
          : icon
          ? (() => {
              const IconComp = icon as LucideIcon;
              return <IconComp className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />;
            })()
          : null}
      </div>

      {/* 3. Compact Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6 pt-3.5 sm:pt-4">
        {/* Title */}
        <h3 className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl leading-tight">
          {title}
        </h3>

        {/* Concise Description (Max 3 lines desktop) */}
        <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3">
          {description}
        </p>

        {/* 4. Primary Capabilities (Max 4 pills in 2x2 grid) */}
        {primaryCapabilities.length > 0 ? (
          <ul className="mt-4 sm:mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2 p-0 list-none">
            {primaryCapabilities.map((cap, index) => (
              <li
                key={`${cap}-${index}`}
                className="flex items-center gap-1.5 min-h-[36px] rounded-xl border border-slate-200/90 bg-slate-100/90 dark:bg-[#08253e] px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:border-cyan-500/20 dark:text-slate-200"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-600 dark:text-cyan-400" aria-hidden="true" />
                <span className="truncate">{cap}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {/* 5. Anchored Bottom Action Row (CTA + Optional Solutions Popover) */}
        <div className="mt-auto pt-5 flex items-center justify-between gap-2 border-t border-slate-100 dark:border-cyan-500/10">
          <OptimizedLink
            href={cta.href}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-cyan-700 transition-[color,transform] duration-100 hover:text-cyan-800 active:scale-[0.985] dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            <span>{cta.label}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </OptimizedLink>

          {/* Child Solutions Popover Trigger */}
          {childSolutions.length > 0 ? (
            <div className="relative">
              <button
                ref={buttonRef}
                type="button"
                onClick={() => setPopoverOpen((prev) => !prev)}
                aria-expanded={popoverOpen}
                aria-haspopup="true"
                aria-label={`View ${childSolutions.length} platforms in ${title}`}
                className={cn(
                  "inline-flex items-center gap-1 rounded-lg border border-slate-300/80 bg-slate-100/90 px-2.5 py-1 text-[11px] font-semibold text-slate-700 transition-all hover:bg-slate-200/80 dark:border-cyan-500/25 dark:bg-cyan-500/10 dark:text-cyan-300 dark:hover:border-cyan-400 dark:hover:bg-cyan-500/20",
                  popoverOpen && "border-cyan-500 bg-cyan-50 text-cyan-800 dark:border-cyan-400 dark:bg-cyan-500/25 dark:text-white"
                )}
              >
                <span>{childSolutions.length} platforms</span>
                <ChevronUp
                  className={cn("h-3 w-3 transition-transform duration-200", !popoverOpen && "rotate-180")}
                />
              </button>

              {/* Popover Dropdown */}
              {popoverOpen ? (
                <div
                  ref={popoverRef}
                  className="absolute bottom-full right-0 mb-2 z-30 w-64 sm:w-72 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-2xl dark:border-cyan-500/40 dark:bg-slate-900/95 backdrop-blur-xl"
                >
                  <div className="mb-2 border-b border-slate-100 dark:border-slate-800 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
                    Available Platforms
                  </div>
                  <div className="grid gap-1.5 max-h-48 overflow-y-auto">
                    {childSolutions.map((sub) => (
                      <OptimizedLink
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setPopoverOpen(false)}
                        className="group flex items-center justify-between rounded-xl p-2 text-xs font-semibold text-slate-800 dark:text-slate-200 transition-colors hover:bg-cyan-50 hover:text-cyan-800 dark:hover:bg-cyan-500/15 dark:hover:text-cyan-300"
                      >
                        <span>{sub.label}</span>
                        <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-400" />
                      </OptimizedLink>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
