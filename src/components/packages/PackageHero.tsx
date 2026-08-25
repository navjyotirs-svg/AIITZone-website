"use client";

import { useLayoutEffect, useRef } from "react";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";
import { PremiumCardImage } from "@/components/PremiumCardImage";
import { PurchaseButton } from "@/components/ui/PurchaseButton";
import { gsap } from "@/lib/gsap";
import { getCanonicalSlugForPackage } from "@/lib/checkoutProductResolver";
import type { BusinessPackage } from "@/data/businessPackages";

const TRUST_ITEMS = ["Configurable Modules", "Role-Based Access", "Structured Support", "Secure Architecture"];

type PackageHeroProps = {
  pkg: BusinessPackage;
  eyebrow: string;
  description: string;
};

export function PackageHero({ pkg, eyebrow, description }: PackageHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const words = pkg.seo.h1.split(" ");

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eyebrowEls = gsap.utils.toArray<HTMLElement>("[data-hero-eyebrow]", section);
    const wordEls = gsap.utils.toArray<HTMLElement>("[data-hero-word]", section);
    const descriptionEl = section.querySelector<HTMLElement>("[data-hero-description]");
    const priceEl = section.querySelector<HTMLElement>("[data-hero-price]");
    const ctaEls = gsap.utils.toArray<HTMLElement>("[data-hero-cta]", section);
    const trustEl = section.querySelector<HTMLElement>("[data-hero-trust]");
    const visualEl = section.querySelector<HTMLElement>("[data-hero-visual]");
    const labelEls = gsap.utils.toArray<HTMLElement>("[data-hero-label]", section);

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [...eyebrowEls, ...wordEls, descriptionEl, priceEl, ...ctaEls, trustEl, visualEl, ...labelEls].filter(Boolean),
          { clearProps: "all" },
        );
        return;
      }

      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(eyebrowEls, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.07 }, 0.05)
        .fromTo(
          wordEls,
          { autoAlpha: 0, y: 34, rotateX: -12 },
          { autoAlpha: 1, y: 0, rotateX: 0, duration: 0.65, stagger: 0.045 },
          0.14,
        );
      if (descriptionEl) {
        timeline.fromTo(descriptionEl, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.6 }, "-=0.25");
      }
      if (priceEl) {
        timeline.fromTo(priceEl, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.55 }, "-=0.25");
      }
      timeline.fromTo(ctaEls, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.3");
      if (trustEl) {
        timeline.fromTo(trustEl, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.5 }, "-=0.2");
      }
      if (visualEl) {
        timeline.fromTo(visualEl, { autoAlpha: 0, scale: 0.96, y: 18 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.85, ease: "power2.out" }, 0.2);
      }
      timeline.fromTo(labelEls, { autoAlpha: 0, y: 10, scale: 0.94 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.09 }, "-=0.4");
      timeline.add(() => {
        gsap.set([...eyebrowEls, ...wordEls, descriptionEl, priceEl, ...ctaEls, trustEl, visualEl, ...labelEls].filter(Boolean), {
          clearProps: "all",
        });
      }, "+=0.05");
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className="detail-hero">
      <div className="detail-hero__grid" aria-hidden="true" />

      <div className="detail-hero__inner">
        <div className="detail-hero__content">
          <nav className="detail-hero__breadcrumb" aria-label="Breadcrumb" data-hero-eyebrow>
            <OptimizedLink href="/">Home</OptimizedLink>
            <span className="detail-hero__breadcrumb-sep" aria-hidden="true">/</span>
            <OptimizedLink href="/solutions">Solutions</OptimizedLink>
            <span className="detail-hero__breadcrumb-sep" aria-hidden="true">/</span>
            <span className="detail-hero__breadcrumb-current">{pkg.title}</span>
          </nav>

          <p className="detail-hero__badge" data-hero-eyebrow>
            <span className="detail-hero__badge-dot" aria-hidden="true" />
            {eyebrow}
          </p>

          <h1 className="detail-hero__title">
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className="detail-hero__title-word" data-hero-word>
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </h1>

          <p className="detail-hero__description" data-hero-description>
            {description}
          </p>

          <div className="mt-5" data-hero-price>
            <div className="inline-flex max-w-full flex-col gap-1 rounded-xl border border-cyan-400/30 bg-white/70 px-4 py-3 backdrop-blur dark:bg-[#0a2239]/70">
              {pkg.price.type === "range" ? (
                <>
                  <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {pkg.price.min} – {pkg.price.max}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyan-700 dark:text-cyan-300">
                    {pkg.price.label}
                  </span>
                </>
              ) : pkg.price.type === "fixed" ? (
                <>
                  <span className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {pkg.price.amount}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-cyan-700 dark:text-cyan-300">
                    {pkg.price.label}
                  </span>
                </>
              ) : (
                <span className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {pkg.price.label}
                </span>
              )}
              <span className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {pkg.price.note}
              </span>
            </div>
          </div>

          <div className="detail-hero__actions">
            <ButtonLink
              href={`/request-quote?package=${pkg.id}`}
              className="w-full sm:w-auto"
              data-hero-cta
            >
              Request Pricing
            </ButtonLink>
            <ButtonLink
              href={`/book-demo?solution=${pkg.id}`}
              variant="secondary"
              className="w-full sm:w-auto"
              data-hero-cta
            >
              Book a Demo
            </ButtonLink>
            <div data-hero-cta className="w-full sm:w-auto">
              <PurchaseButton 
                href={`/checkout?product=${getCanonicalSlugForPackage(pkg)}`} 
                isConfigurable={pkg.price.type === "custom"}
                className="w-full sm:w-auto" 
              />
            </div>
          </div>

          <div className="detail-hero__trust" data-hero-trust>
            {TRUST_ITEMS.map((item) => (
              <span className="detail-hero__trust-item" key={item}>
                <CheckCircle2 aria-hidden="true" />
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="detail-hero__visual">
          <div className="detail-hero__glow" aria-hidden="true" />
          <div className="detail-hero__visual-inner" data-hero-visual>
            <div className="detail-hero__image-frame">
              <div className="detail-hero__media">
                <PremiumCardImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  className="h-full w-full object-cover"
                  priority
                />
                <div className="detail-hero__shade" aria-hidden="true" />
                <div className="detail-hero__edge" aria-hidden="true" />
              </div>

              <span className="detail-hero__label detail-hero__label--top" data-hero-label>
                <Sparkles aria-hidden="true" />
                Configurable Setup
              </span>
              <span className="detail-hero__label detail-hero__label--bottom" data-hero-label>
                <ShieldCheck aria-hidden="true" />
                Role-Based Access
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}