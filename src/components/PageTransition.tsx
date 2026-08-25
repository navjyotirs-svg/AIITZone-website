"use client";

import { useLayoutEffect, useRef } from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "@/lib/gsap";

export function PageTransition({ children }: { children: ReactNode }) {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const pathname = usePathname();

  useLayoutEffect(() => {
    const element = pageRef.current;
    if (!element) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      gsap.set(element, { autoAlpha: 1, clearProps: "transform" });
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        element,
        { autoAlpha: 0.2, y: 10, scale: 0.997 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.26,
          ease: "power2.out",
          clearProps: "transform",
        },
      );
    }, element);

    return () => context.revert();
  }, [pathname]);

  return (
    <div ref={pageRef} className="route-transition-surface">
      {children}
    </div>
  );
}
