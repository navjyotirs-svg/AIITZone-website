"use client";

import { useEffect, useRef } from "react";
import { ButtonLink } from "@/components/Buttons";
import { BusinessPackageCard } from "@/components/packages/BusinessPackageCard";
import { gsap } from "@/lib/gsap";
import { BUSINESS_PACKAGES } from "@/data/businessPackages";

/**
 * Homepage "Business Packages" section. Placed directly after the
 * Ready-to-Deploy Solutions section. Reveals sequentially on scroll
 * (eyebrow -> heading -> description -> cards) using the existing GSAP
 * setup, respecting prefers-reduced-motion.
 */
export function BusinessPackagesSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let observer: IntersectionObserver | null = null;

    const runReveal = () => {
      const context = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .fromTo(
            "[data-pkg-eyebrow]",
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.5 },
          )
          .fromTo(
            "[data-pkg-heading]",
            { autoAlpha: 0, y: 24 },
            { autoAlpha: 1, y: 0, duration: 0.6 },
            "-=0.25",
          )
          .fromTo(
            "[data-pkg-copy]",
            { autoAlpha: 0, y: 18 },
            { autoAlpha: 1, y: 0, duration: 0.5 },
            "-=0.3",
          )
          .fromTo(
            "[data-pkg-cta]",
            { autoAlpha: 0, y: 16 },
            { autoAlpha: 1, y: 0, duration: 0.5 },
            "-=0.3",
          )
          .fromTo(
            "[data-pkg-card]",
            { autoAlpha: 0, y: 22 },
            { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.1 },
            "-=0.35",
          )
          .add(() => {
            gsap.set(
              section.querySelectorAll("[data-pkg-eyebrow],[data-pkg-heading],[data-pkg-copy],[data-pkg-cta],[data-pkg-card]"),
              { clearProps: "all" },
            );
          }, "+=0.05");
      }, section);

      return () => context.revert();
    };

    observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer?.disconnect();
        const cleanup = runReveal();
        section.dataset.pkgAnimated = "true";
        if (cleanup) {
          // Keep context alive briefly so clearProps runs after the timeline.
          window.setTimeout(cleanup, 1600);
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    observer.observe(section);
    return () => {
      observer?.disconnect();
      delete section.dataset.pkgAnimated;
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="business-packages-heading"
      className="bg-white py-16 sm:py-20 dark:bg-slate-950/50"
    >
      <div className="section-shell">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl min-w-0">
            <p data-pkg-eyebrow className="mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-400">
              Software &amp; Business Systems
            </p>
            <h2
              data-pkg-heading
              id="business-packages-heading"
              className="break-words font-display text-2xl font-bold leading-tight tracking-normal text-slate-900 dark:text-white sm:text-3xl md:text-5xl"
            >
              Choose the right digital operations package for your business
            </h2>
            <p data-pkg-copy className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
              Start with HR management or combine HRMS, visitor management and custom digital
              experiences in one connected solution. Configure modules according to your
              organisation size, workflows and growth requirements.
            </p>
            <p data-pkg-copy className="mt-2 text-sm font-semibold text-cyan-700 dark:text-cyan-300">
              Start focused. Add capabilities as your business grows.
            </p>
          </div>

          <div data-pkg-cta className="flex shrink-0 flex-col gap-3 sm:flex-row md:flex-col lg:flex-row">
            <ButtonLink href="/request-quote?package=business-packages" className="w-full sm:w-auto">
              Discuss Your Requirements
            </ButtonLink>
            <ButtonLink href="/book-demo" variant="secondary" className="w-full sm:w-auto">
              Book a Demo
            </ButtonLink>
          </div>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {BUSINESS_PACKAGES.map((pkg) => (
            <div key={pkg.id} data-pkg-card>
              <BusinessPackageCard pkg={pkg} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}