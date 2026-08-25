"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { TestimonialShowcase } from "./TestimonialShowcase";
import { TestimonialsStats } from "./TestimonialsStats";

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const q = gsap.utils.selector(sectionRef);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.from(q(".testimonial-entrance"), {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [q]);

  return (
    <section ref={sectionRef} aria-labelledby="testimonials-heading" className="pt-20 pb-12 sm:pt-24 sm:pb-16 bg-slate-50 dark:bg-[#050b14] overflow-hidden">
      <div className="mx-auto max-w-[1536px] px-4 sm:px-6 lg:px-8">
        <header className="text-center mb-12 testimonial-entrance">
          <p className="section-eyebrow text-cyan-600 dark:text-cyan-400 font-semibold tracking-wider text-sm mb-3">TESTIMONIALS</p>
          <h2 id="testimonials-heading" className="font-display text-4xl font-bold text-slate-900 dark:text-white mb-4">
            Trusted by businesses that build with Navjyoti
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 dark:text-slate-300">
            From growing businesses to established organisations, our clients rely on Navjyoti for dependable software, digital platforms and practical technology solutions.
          </p>
        </header>

        <div className="testimonial-entrance">
          <TestimonialsStats />
        </div>

        <div className="testimonial-entrance">
          <TestimonialShowcase />
        </div>

      </div>
    </section>
  );
}
