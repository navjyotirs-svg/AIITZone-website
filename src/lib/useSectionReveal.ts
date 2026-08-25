"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let scrollTriggerRegistered = false;

function ensureScrollTrigger() {
  if (scrollTriggerRegistered) return;
  gsap.registerPlugin(ScrollTrigger);
  scrollTriggerRegistered = true;
}

/**
 * Subtle scroll-reveal for a section. Any child element carrying a
 * `data-reveal` attribute is faded/scaled in as a single timeline with a
 * small stagger. Respects prefers-reduced-motion and cleans up on unmount.
 */
export function useSectionReveal<T extends HTMLElement = HTMLElement>() {
  const sectionRef = useRef<T | null>(null);

  useLayoutEffect(() => {
    ensureScrollTrigger();
    const section = sectionRef.current;
    if (!section) return;

    const items = gsap.utils.toArray<HTMLElement>("[data-reveal]", section);
    if (items.length === 0) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(items, { clearProps: "all" });
        return;
      }

      gsap.set(items, { autoAlpha: 0, y: 26 });

      gsap
        .timeline({
          defaults: { ease: "power3.out", duration: 0.7 },
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        })
        .to(items, {
          autoAlpha: 1,
          y: 0,
          stagger: 0.09,
          clearProps: "all",
        });
    }, section);

    return () => context.revert();
  }, []);

  return sectionRef;
}
