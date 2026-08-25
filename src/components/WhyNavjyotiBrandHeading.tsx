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

import { ThemeAwareNavjyotiLogo } from "@/components/ThemeAwareNavjyotiLogo";

function splitHeading(title: string) {
  const marker = " with ";
  const index = title.indexOf(marker);
  if (index === -1) return [title, null] as const;
  return [title.slice(0, index + marker.length), title.slice(index + marker.length)] as const;
}

type WhyNavjyotiBrandHeadingProps = {
  title: string;
  description: string;
};

export function WhyNavjyotiBrandHeading({
  title,
  description,
}: WhyNavjyotiBrandHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    ensureScrollTrigger();

    const ctx = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reducedMotion) {
        gsap.set(".why-navjyoti-brand__label", { autoAlpha: 1, y: 0 });
        gsap.set(".why-navjyoti-brand__line", { scaleX: 1 });
        gsap.set(".theme-logo", { autoAlpha: 1, scale: 1 });
        gsap.set(".why-navjyoti__heading", { autoAlpha: 1, y: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 78%",
          once: true,
        },
      });

      tl.fromTo(
        ".why-navjyoti-brand__label",
        { autoAlpha: 0, y: 8 },
        { autoAlpha: 1, y: 0, duration: 0.45, ease: "power3.out" },
      )
        .fromTo(
          ".why-navjyoti-brand__line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: "power3.out" },
          "-=0.2",
        )
        .fromTo(
          ".theme-logo",
          { autoAlpha: 0, scale: 0.97 },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power3.out" },
          "-=0.5",
        )
        .fromTo(
          ".why-navjyoti__heading",
          { autoAlpha: 0, y: 10 },
          { autoAlpha: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.2",
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const [headingLineOne, headingLineTwo] = splitHeading(title);

  return (
    <section
      ref={containerRef}
      className="why-navjyoti-brand"
    >
      <p className="why-navjyoti-brand__label">WHY</p>

      <div className="why-navjyoti-brand__identity-row">
        <span className="why-navjyoti-brand__line why-navjyoti-brand__line--left" aria-hidden="true" />
        <ThemeAwareNavjyotiLogo variant="section" className="why-navjyoti-brand__logo" />
        <span className="why-navjyoti-brand__line why-navjyoti-brand__line--right" aria-hidden="true" />
      </div>

      <h2 className="why-navjyoti__heading">
        {headingLineOne}
        {headingLineTwo ? <span className="why-navjyoti__heading-line-two">{headingLineTwo}</span> : null}
      </h2>

      <p className="why-navjyoti__description">
        {description}
      </p>
    </section>
  );
}
