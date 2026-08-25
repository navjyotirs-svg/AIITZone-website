"use client";

import React from "react";
import { CompactCategoryCard } from "@/components/CompactCategoryCard";
import { MotionSection } from "@/components/MotionSection";
import { SectionHeader } from "@/components/SectionHeader";
import { solutionCategories } from "@/data/services/solutionCategories";

type SolutionCategorySectionProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
};

/**
 * Compact top-level solution category cards matching Image 3 design proportions.
 * Merged platforms remain accessible as compact child-solution links with a +N more popover.
 */
export function SolutionCategorySection({
  eyebrow = "Solutions",
  title = "Digital solutions in every department and industry",
  description =
    "From high-performance websites to industry-specific ERP and healthcare platforms, explore major solution categories.",
}: SolutionCategorySectionProps) {
  return (
    <MotionSection className="py-16 sm:py-20">
      <div className="section-shell">
        <SectionHeader eyebrow={eyebrow} title={title} description={description} align="center" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 align-stretch">
          {solutionCategories.map((category) => {
            const IconComp = category.icon;
            return (
              <CompactCategoryCard
                key={category.id}
                id={category.id}
                title={category.title}
                description={category.description}
                image={category.image}
                imageAlt={category.imageAlt}
                icon={IconComp ? <IconComp className="h-6 w-6" aria-hidden="true" /> : null}
                capabilities={category.capabilities}
                childSolutions={category.subSolutions}
                cta={category.primaryCTA}
              />
            );
          })}
        </div>
      </div>
    </MotionSection>
  );
}