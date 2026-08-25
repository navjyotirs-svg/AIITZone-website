"use client";

import React, { useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  ShieldCheck,
} from "lucide-react";
import gsap from "gsap";
import { AnimatedDemoDashboard } from "@/components/book-demo/AnimatedDemoDashboard";
import { BookDemoForm } from "@/components/book-demo/BookDemoForm";
import { DemoTrustSection } from "@/components/book-demo/DemoTrustSection";
import type { ProductOption } from "@/components/book-demo/ProductDemoSelector";
import { ProductDemoSelector } from "@/components/book-demo/ProductDemoSelector";
import { OptimizedLink } from "@/components/OptimizedLink";
import { defaultPresetKey } from "@/data/demoPresets";
import { BUSINESS_PACKAGES } from "@/data/businessPackages";

export function BookDemoPageClient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePresetKey, setActivePresetKey] = useState<string>(defaultPresetKey);
  const [selectedService, setSelectedService] = useState<string>("Custom Software Development");

  // Preselect a package/service passed via query params (?solution= / ?service=)
  // without making the page dynamic (reads window.location at runtime).
  useLayoutEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const solution = params.get("solution");
      const service = params.get("service");
      let nextService: string | null = null;

      if (solution) {
        const pkg = BUSINESS_PACKAGES.find((p) => p.id === solution || p.slug === solution);
        if (pkg) {
          nextService = pkg.bookDemoService;
          setActivePresetKey(pkg.id === "hrms" || pkg.id === "hrms-gatepass" ? "hrms" : "more-solutions");
        }
      } else if (service) {
        nextService = decodeURIComponent(service);
      }

      if (nextService) {
        setSelectedService(nextService);
        const formElem = document.getElementById("book-demo-form");
        if (formElem) {
          window.setTimeout(() => {
            formElem.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 120);
        }
      }
    } catch {
      // ignore malformed query strings
    }
  }, []);

  // GSAP Entrance Reveal Animation
  useLayoutEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>("[data-reveal]");

      gsap.fromTo(
        elements,
        { autoAlpha: 0, y: 35, scale: 0.98 },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power2.out",
          clearProps: "opacity,visibility,transform",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleProductSelect = (option: ProductOption) => {
    setActivePresetKey(option.presetKey);
    setSelectedService(option.serviceName);
  };

  const scrollToForm = (customService?: string) => {
    if (customService) {
      setSelectedService(customService);
    }
    const formElem = document.getElementById("book-demo-form");
    if (formElem) {
      formElem.scrollIntoView({ behavior: "smooth", block: "start" });
      const nameInput = document.getElementById("demo-name");
      nameInput?.focus();
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative isolate min-h-screen bg-[#031322] dark:text-slate-100 dark:bg-[#031322] bg-slate-50 text-slate-900 transition-colors duration-300 py-12 sm:py-16 overflow-hidden"
    >
      {/* Background Radial Glow & Fine Technical Grid */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.08)_0%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        aria-hidden="true"
      />

      <div className="section-shell relative z-10 max-w-[1440px] mx-auto space-y-16">
        {/* ==========================================
            1. HERO SECTION (56% Dashboard / 44% Copy)
           ========================================== */}
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Hero Column */}
          <div data-reveal="" className="lg:col-span-5">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700">
              BOOK DEMO
            </p>

            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight dark:text-white dark:text-white text-slate-900">
              See the software flow before you decide
            </h1>

            <p className="mt-4 text-sm sm:text-base leading-relaxed dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-xl">
              Experience a personalised walkthrough of the solutions most relevant to your business
              and see how Navjyoti Global Solutions can simplify your operations.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToForm()}
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-400 px-6 py-3.5 font-display text-sm font-bold dark:text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:-translate-y-0.5 cursor-pointer"
              >
                <span>Book Free Consultation</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <OptimizedLink
                href="/request-quote"
                className="inline-flex items-center gap-2 rounded-xl border dark:border-slate-700/80 dark:bg-slate-800/60 px-6 py-3.5 font-display text-sm font-semibold dark:text-slate-200 transition-all duration-300 hover:border-cyan-400 hover:dark:bg-slate-800 hover:dark:text-white dark:border-slate-700/80 dark:bg-slate-800/60 border-slate-300 bg-slate-100 text-slate-800"
              >
                <span>Request Quote</span>
                <ArrowRight className="h-4 w-4" />
              </OptimizedLink>
            </div>

            {/* 3 Reassurance Items */}
            <div className="mt-10 grid grid-cols-3 gap-3 border-t dark:border-slate-800/80 pt-6">
              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-bold dark:text-white dark:text-white text-slate-900">
                    No Commitment
                  </span>
                  <span className="block text-[11px] dark:text-slate-400 dark:text-slate-400 text-slate-600">
                    Absolutely free
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5 border-x dark:border-slate-800/80 px-2 sm:px-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-bold dark:text-white dark:text-white text-slate-900">
                    30–45 Minutes
                  </span>
                  <span className="block text-[11px] dark:text-slate-400 dark:text-slate-400 text-slate-600">
                    Personalised demo
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400">
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <span className="block text-xs font-bold dark:text-white dark:text-white text-slate-900">
                    Expert Session
                  </span>
                  <span className="block text-[11px] dark:text-slate-400 dark:text-slate-400 text-slate-600">
                    Tailored to needs
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Column: Real-Time Animated Dashboard */}
          <div data-reveal="" className="lg:col-span-7">
            <AnimatedDemoDashboard activePresetKey={activePresetKey} />
          </div>
        </section>

        {/* ==========================================
            2. PRODUCT SELECTION & SCHEDULING FORM (2 Columns)
           ========================================== */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div data-reveal="" className="lg:col-span-6">
            <ProductDemoSelector
              selectedPresetKey={activePresetKey}
              onSelectOption={handleProductSelect}
              onCustomRequirementClick={() => scrollToForm("Custom Requirement")}
            />
          </div>

          <div data-reveal="" className="lg:col-span-6">
            <BookDemoForm selectedService={selectedService} />
          </div>
        </section>

        {/* ==========================================
            3. BOTTOM VALUE & TRUST SUMMARY SECTION
           ========================================== */}
        <section data-reveal="">
          <DemoTrustSection />
        </section>
      </div>
    </div>
  );
}
