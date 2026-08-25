"use client";

import { useLayoutEffect, useRef } from "react";
import { CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";
import { gsap } from "@/lib/gsap";

type ServiceHeroProps = {
  category: string;
  eyebrow: string;
  headline: string;
  description: string;
  primaryCTA: string;
  secondaryCTA: string;
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  breadcrumbParent?: { label: string; href: string };
  ctaParam?: "service" | "solution";
};

const responsiveWidths = [480, 768, 1080, 1440, 1920];
const heroAssetVersion = "20260729-4k";

function getResponsiveBase(src: string) {
  const match = src.match(/^\/images\/(.+?)(?:-premium)?\.webp$/);
  return match ? `/images/responsive/${match[1]}` : null;
}

const withVersion = (src: string) => `${src}?v=${heroAssetVersion}`;

function heroSrcSet(base: string, format: "avif" | "webp" | "jpg") {
  return responsiveWidths
    .map((width) => `${withVersion(`${base}-${width}.${format}`)} ${width}w`)
    .join(", ");
}

const TRUST_ITEMS = ["Custom Deployment", "SLA Technical Support", "Full IP Ownership", "Secure Architecture"];

export function ServiceHero({
  category,
  eyebrow,
  headline,
  description,
  primaryCTA,
  secondaryCTA,
  image,
  imageAlt,
  imagePosition,
  breadcrumbParent = { label: "Services", href: "/services" },
  ctaParam = "service",
}: ServiceHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const encodedService = encodeURIComponent(eyebrow);
  const words = headline.split(" ");

  const responsiveBase = image ? getResponsiveBase(image) : null;
  const fallbackSrc = image
    ? responsiveBase
      ? withVersion(`${responsiveBase}-1920.jpg`)
      : image
    : null;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const eyebrowElements = gsap.utils.toArray<HTMLElement>("[data-hero-eyebrow]", section);
    const wordElements = gsap.utils.toArray<HTMLElement>("[data-hero-word]", section);
    const descriptionElement = section.querySelector<HTMLElement>("[data-hero-description]");
    const ctaElements = gsap.utils.toArray<HTMLElement>("[data-hero-cta]", section);
    const trustElement = section.querySelector<HTMLElement>("[data-hero-trust]");
    const visualElement = section.querySelector<HTMLElement>("[data-hero-visual]");
    const labelElements = gsap.utils.toArray<HTMLElement>("[data-hero-label]", section);

    const context = gsap.context(() => {
      if (reducedMotion) {
        gsap.set(
          [
            ...eyebrowElements,
            ...wordElements,
            descriptionElement,
            ...ctaElements,
            trustElement,
            visualElement,
            ...labelElements,
          ].filter(Boolean),
          { clearProps: "all" },
        );
        return;
      }

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      timeline.fromTo(
        eyebrowElements,
        { autoAlpha: 0, y: 18 },
        { autoAlpha: 1, y: 0, duration: 0.55, stagger: 0.07 },
        0.05,
      );

      timeline.fromTo(
        wordElements,
        { autoAlpha: 0, y: 34, rotateX: -12 },
        {
          autoAlpha: 1,
          y: 0,
          rotateX: 0,
          duration: 0.65,
          stagger: 0.045,
        },
        0.14,
      );

      if (descriptionElement) {
        timeline.fromTo(
          descriptionElement,
          { autoAlpha: 0, y: 18 },
          { autoAlpha: 1, y: 0, duration: 0.6 },
          "-=0.25",
        );
      }

      timeline.fromTo(
        ctaElements,
        { autoAlpha: 0, y: 16 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.1 },
        "-=0.3",
      );

      if (trustElement) {
        timeline.fromTo(
          trustElement,
          { autoAlpha: 0, y: 14 },
          { autoAlpha: 1, y: 0, duration: 0.5 },
          "-=0.2",
        );
      }

      if (visualElement) {
        timeline.fromTo(
          visualElement,
          { autoAlpha: 0, scale: 0.96, y: 18 },
          { autoAlpha: 1, scale: 1, y: 0, duration: 0.85, ease: "power2.out" },
          0.2,
        );
      }

      timeline.fromTo(
        labelElements,
        { autoAlpha: 0, y: 10, scale: 0.94 },
        { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, stagger: 0.09 },
        "-=0.4",
      );

      timeline.add(() => {
        gsap.set(
          [
            ...eyebrowElements,
            ...wordElements,
            descriptionElement,
            ...ctaElements,
            trustElement,
            visualElement,
            ...labelElements,
          ].filter(Boolean),
          { clearProps: "all" },
        );
      }, "+=0.05");
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className="detail-hero">
      <div className="detail-hero__grid" aria-hidden="true" />

      <div className="detail-hero__inner">
        {/* Left: content */}
        <div className="detail-hero__content">
          <nav className="detail-hero__breadcrumb" aria-label="Breadcrumb" data-hero-eyebrow>
            <OptimizedLink href="/">Home</OptimizedLink>
            <span className="detail-hero__breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <OptimizedLink href={breadcrumbParent.href}>{breadcrumbParent.label}</OptimizedLink>
            <span className="detail-hero__breadcrumb-sep" aria-hidden="true">
              /
            </span>
            <span className="detail-hero__breadcrumb-current">{category}</span>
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

          <div className="detail-hero__actions">
            <ButtonLink
              href={`/request-quote?${ctaParam}=${encodedService}`}
              className="w-full sm:w-auto"
              data-hero-cta
            >
              {primaryCTA}
            </ButtonLink>
            <ButtonLink
              href={`/book-demo?${ctaParam}=${encodedService}`}
              variant="secondary"
              className="w-full sm:w-auto"
              data-hero-cta
            >
              {secondaryCTA}
            </ButtonLink>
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

        {/* Right: visual */}
        <div className="detail-hero__visual">
          <div className="detail-hero__glow" aria-hidden="true" />
          <div className="detail-hero__visual-inner" data-hero-visual>
            <div className="detail-hero__image-frame">
              <div className="detail-hero__media">
                {image && fallbackSrc ? (
                  <picture>
                    {responsiveBase ? (
                      <>
                        <source type="image/avif" srcSet={heroSrcSet(responsiveBase, "avif")} sizes="(min-width: 1024px) 46vw, 100vw" />
                        <source type="image/webp" srcSet={heroSrcSet(responsiveBase, "webp")} sizes="(min-width: 1024px) 46vw, 100vw" />
                      </>
                    ) : null}
                    <img
                      src={fallbackSrc}
                      srcSet={responsiveBase ? heroSrcSet(responsiveBase, "jpg") : undefined}
                      sizes="(min-width: 1024px) 46vw, 100vw"
                      alt={imageAlt}
                      width={1280}
                      height={960}
                      decoding="async"
                      fetchPriority="high"
                      style={imagePosition ? { objectPosition: imagePosition } : undefined}
                    />
                  </picture>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-sm font-semibold text-[var(--text-muted)]">
                    Visual asset processing
                  </div>
                )}
                <div className="detail-hero__shade" aria-hidden="true" />
                <div className="detail-hero__edge" aria-hidden="true" />
              </div>

              <span className="detail-hero__label detail-hero__label--top" data-hero-label>
                <Sparkles aria-hidden="true" />
                Verified Production
              </span>
              <span className="detail-hero__label detail-hero__label--bottom" data-hero-label>
                <ShieldCheck aria-hidden="true" />
                Secure Architecture
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
