"use client";

import React from "react";
import {
  BarChart4,
  Brain,
  Building2,
  CheckCircle2,
  Cloud,
  Code2,
  GraduationCap,
  HeartPulse,
  Search,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Utensils,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { CompactCategoryCard } from "@/components/CompactCategoryCard";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import type { RichCard } from "@/data/siteData";

type CardGridProps = {
  eyebrow: string;
  title: string;
  description: string;
  items: Omit<RichCard, "icon">[];
  ctaHref?: string;
  ctaLabel?: string;
  limit?: number;
  detailHrefBase?: string;
  variant?: "default" | "landing";
};

function getCategoryIcon(slug?: string, title?: string): LucideIcon {
  const str = `${slug ?? ""} ${title ?? ""}`.toLowerCase();
  if (str.includes("web") || str.includes("site") || str.includes("code")) return Code2;
  if (str.includes("e-commerce") || str.includes("ecommerce") || str.includes("store") || str.includes("shop")) return ShoppingCart;
  if (str.includes("hospitality") || str.includes("restaurant") || str.includes("hotel")) return Utensils;
  if (str.includes("education") || str.includes("school") || str.includes("college") || str.includes("university")) return GraduationCap;
  if (str.includes("health") || str.includes("hospital") || str.includes("clinic") || str.includes("medical")) return HeartPulse;
  if (str.includes("ai") || str.includes("bot") || str.includes("automation")) return Brain;
  if (str.includes("cloud") || str.includes("devops")) return Cloud;
  if (str.includes("mobile") || str.includes("app")) return Smartphone;
  if (str.includes("billing") || str.includes("pos")) return Store;
  if (str.includes("erp") || str.includes("crm") || str.includes("business") || str.includes("enterprise")) return Building2;
  if (str.includes("seo") || str.includes("marketing") || str.includes("search")) return Search;
  if (str.includes("design") || str.includes("ui")) return Sparkles;
  if (str.includes("security") || str.includes("qa") || str.includes("test")) return ShieldCheck;
  if (str.includes("analytics") || str.includes("data") || str.includes("report")) return BarChart4;
  return CheckCircle2;
}

export function CardGrid({
  eyebrow,
  title,
  description,
  items,
  ctaHref,
  ctaLabel,
  limit,
  detailHrefBase,
}: CardGridProps) {
  const visibleItems = typeof limit === "number" ? items.slice(0, limit) : items;

  return (
    <MotionSection className="py-16 sm:py-20">
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <SectionHeader eyebrow={eyebrow} title={title} description={description} />
          {ctaHref && ctaLabel ? (
            <ButtonLink href={ctaHref} variant="secondary" className="shrink-0">
              {ctaLabel}
            </ButtonLink>
          ) : null}
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 align-stretch">
          {visibleItems.map((item) => {
            const cardHref = detailHrefBase ? `${detailHrefBase}/${item.slug}` : "/request-quote";
            const ctaHrefTarget = item.ctaHref ?? cardHref;
            const ctaLabelTarget = item.ctaLabel ?? `Explore ${item.title.split(" ")[0]}`;
            const IconComp = getCategoryIcon(item.slug, item.title);

            return (
              <CompactCategoryCard
                key={item.slug}
                id={item.slug}
                title={item.title}
                description={item.description}
                image={item.image}
                imageAlt={item.alt ?? item.title}
                icon={<IconComp className="h-6 w-6" aria-hidden="true" />}
                capabilities={item.features}
                childSolutions={item.childLinks}
                cta={{
                  label: ctaLabelTarget,
                  href: ctaHrefTarget,
                }}
              />
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}