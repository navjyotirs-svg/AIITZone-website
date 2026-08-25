"use client";

import { ArrowLeft, ArrowRight, Sparkles } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { OptimizedLink } from "@/components/OptimizedLink";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Keyboard, Mousewheel } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { ProcessDetailPanel } from "@/components/development-process/ProcessDetailPanel";
import { ProcessStep } from "@/components/development-process/ProcessStep";
import { developmentProcessSteps } from "@/components/development-process/developmentProcessData";
import "swiper/css";

const AUTOPLAY_DELAY = 5400;
const RESUME_DELAY = 4200;

export function DevelopmentProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const resumeTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [entered, setEntered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeStep = developmentProcessSteps[activeIndex];
  const progress = useMemo(
    () => `${(activeIndex / (developmentProcessSteps.length - 1)) * 100}%`,
    [activeIndex],
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting);
        if (entry.isIntersecting) setEntered(true);
      },
      { threshold: 0.32 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleVisibility = () => setPaused(document.hidden);

    document.addEventListener("visibilitychange", handleVisibility);
    return () => document.removeEventListener("visibilitychange", handleVisibility);
  }, []);

  useEffect(() => {
    if (!visible || paused || reducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => {
        const next = (current + 1) % developmentProcessSteps.length;
        swiperRef.current?.slideTo(next);
        return next;
      });
    }, AUTOPLAY_DELAY);

    return () => window.clearInterval(timer);
  }, [paused, reducedMotion, visible]);

  useEffect(() => {
    return () => {
      if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    };
  }, []);

  const pauseForInteraction = () => {
    setPaused(true);
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
  };

  const resumeAfterInteraction = () => {
    if (resumeTimerRef.current) window.clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = window.setTimeout(() => {
      if (!document.hidden) setPaused(false);
    }, RESUME_DELAY);
  };

  const setStep = (index: number) => {
    pauseForInteraction();
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
    resumeAfterInteraction();
  };

  const goToPrevious = () => {
    const previous = (activeIndex - 1 + developmentProcessSteps.length) % developmentProcessSteps.length;
    setStep(previous);
  };

  const goToNext = () => {
    const next = (activeIndex + 1) % developmentProcessSteps.length;
    setStep(next);
  };

  return (
    <section
      ref={sectionRef}
      id="development-process"
      className={`development-process-section ${entered ? "development-process-entered" : ""} ${!visible || paused ? "development-process-paused" : ""}`}
      aria-labelledby="development-process-title"
      style={{ "--process-progress": progress } as CSSProperties}
      onMouseEnter={pauseForInteraction}
      onMouseLeave={resumeAfterInteraction}
      onFocusCapture={pauseForInteraction}
      onBlurCapture={resumeAfterInteraction}
    >
      <div className="section-shell">
        <div className="development-process-heading">
          <p className="development-process-eyebrow">
            <span aria-hidden="true" />
            Our Development Process
          </p>
          <h2 id="development-process-title">From Idea to Impact</h2>
          <p>
            A transparent, collaborative, and result-driven development process designed to transform your idea into a secure,
            scalable, and high-performing digital product.
          </p>
        </div>

        <div className="process-carousel-shell">
          <div className="process-timeline-line" aria-hidden="true">
            <span />
          </div>
          <Swiper
            className="process-swiper"
            modules={[A11y, Keyboard, Mousewheel]}
            slidesPerView={1.12}
            spaceBetween={16}
            grabCursor
            keyboard={{ enabled: true }}
            mousewheel={{ forceToAxis: true, sensitivity: 0.55 }}
            breakpoints={{
              640: { slidesPerView: 2.15, spaceBetween: 18 },
              768: { slidesPerView: 3, spaceBetween: 20 },
              1024: { slidesPerView: 5, spaceBetween: 22 },
              1280: { slidesPerView: 7, spaceBetween: 20 },
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.activeIndex);
            }}
            onTouchStart={pauseForInteraction}
            onSliderMove={pauseForInteraction}
            onTouchEnd={resumeAfterInteraction}
          >
            {developmentProcessSteps.map((step, index) => (
              <SwiperSlide key={step.id}>
                <ProcessStep
                  step={step}
                  active={index === activeIndex}
                  complete={index <= activeIndex}
                  onSelect={() => setStep(index)}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        <div className="process-mobile-progress" aria-live="polite">
          Step {activeStep.step} of {developmentProcessSteps.length}
        </div>

        <div className="process-controls" aria-label="Development process carousel controls">
          <button type="button" onClick={goToPrevious} aria-label="Previous development process step">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="process-dots">
            {developmentProcessSteps.map((step, index) => (
              <button
                key={step.id}
                type="button"
                className={index === activeIndex ? "process-dot-active" : undefined}
                aria-label={`Go to step ${step.step}: ${step.title}`}
                aria-current={index === activeIndex ? "step" : undefined}
                onClick={() => setStep(index)}
              />
            ))}
          </div>
          <button type="button" onClick={goToNext} aria-label="Next development process step">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ProcessDetailPanel step={activeStep} />

        <div className="process-cta">
          <div>
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <h3>Have an idea? Let&apos;s turn it into a scalable digital solution.</h3>
          </div>
          <div className="process-cta-actions">
            <OptimizedLink href="/request-quote" className="process-cta-primary">
              Start Your Project <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </OptimizedLink>
            <OptimizedLink href="/contact-us" className="process-cta-secondary">
              Talk to Our Experts
            </OptimizedLink>
          </div>
        </div>
      </div>
    </section>
  );
}
