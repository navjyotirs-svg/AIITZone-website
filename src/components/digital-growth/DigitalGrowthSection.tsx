"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { DIGITAL_GROWTH_CARDS } from "@/data/digitalGrowthCards";
import { DigitalGrowthCard } from "@/components/digital-growth/DigitalGrowthCard";

export function DigitalGrowthSection() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let observer: IntersectionObserver | null = null;
    const run = () => {
      const ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.fromTo("[data-dg-eyebrow]", { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 })
          .fromTo("[data-dg-heading]", { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.25")
          .fromTo("[data-dg-copy]", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.3")
          .fromTo("[data-dg-card]", { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.12 }, "-=0.3")
          .add(() => {
            gsap.set(section.querySelectorAll("[data-dg-eyebrow],[data-dg-heading],[data-dg-copy],[data-dg-card]"), {
              clearProps: "all",
            });
          }, "+=0.05");
      }, section);
      return () => ctx.revert();
    };
    observer = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        observer?.disconnect();
        const cleanup = run();
        window.setTimeout(cleanup, 1600);
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    observer.observe(section);
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      aria-labelledby="digital-growth-heading"
      className="relative overflow-hidden bg-[#f5f9fe] py-16 sm:py-20 dark:bg-[#05162c]"
    >
      {/* subtle pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
        aria-hidden="true"
        style={{
          backgroundImage: "radial-gradient(circle, #0D83DD 0 1px, transparent 1.6px)",
          backgroundSize: "32px 32px",
        }}
      />

      <div className="section-shell relative">
        <div className="mx-auto max-w-3xl text-center">
          <p
            data-dg-eyebrow
            className="mb-3 inline-flex items-center justify-center gap-2 text-sm font-extrabold uppercase tracking-[0.18em] text-[#0D83DD] dark:text-cyan-400"
          >
            <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#0D83DD] to-[#19B89F]" aria-hidden="true" />
            DIGITAL GROWTH SERVICES
            <span className="h-[2px] w-8 rounded-full bg-gradient-to-r from-[#19B89F] to-[#0D83DD]" aria-hidden="true" />
          </p>
          <h2
            data-dg-heading
            id="digital-growth-heading"
            className="font-display text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-[2.6rem]"
          >
            Turn Visibility Into Leads. Turn Leads Into Growth.
          </h2>
          <p data-dg-copy className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
            Search, campaigns and brand — three growth levers designed to multiply your digital reach, build recognition and create more business opportunities.
          </p>
          <p data-dg-copy className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
            Built to help accelerate growth — actual results vary by industry, competition, budget and execution.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 xl:grid-cols-3">
          {DIGITAL_GROWTH_CARDS.map((card) => (
            <div key={card.id} data-dg-card className="h-full">
              <DigitalGrowthCard card={card} />
            </div>
          ))}
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          Growth multipliers like 2X/5X shown on destination pages are illustrative targets, not guaranteed outcomes. Performance depends on competition, website condition, content quality, budget and market dynamics.
        </p>
      </div>
    </section>
  );
}
