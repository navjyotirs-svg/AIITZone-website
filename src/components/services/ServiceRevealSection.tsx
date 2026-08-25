"use client";

import type { ReactNode } from "react";
import { useSectionReveal } from "@/lib/useSectionReveal";

type ServiceRevealSectionProps = {
  children: ReactNode;
  className?: string;
};

export function ServiceRevealSection({ children, className = "" }: ServiceRevealSectionProps) {
  const sectionRef = useSectionReveal<HTMLElement>();

  return (
    <section ref={sectionRef} className={className}>
      {children}
    </section>
  );
}
