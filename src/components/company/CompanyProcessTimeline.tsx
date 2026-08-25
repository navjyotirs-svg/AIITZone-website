"use client";

import React, { useState } from "react";
import { ChevronRight, ChevronLeft, CheckCircle2 } from "lucide-react";
import { processPhases } from "@/data/company/companyData";
import { cn } from "@/lib/cn";

export function CompanyProcessTimeline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activePhase = processPhases[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % processPhases.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + processPhases.length) % processPhases.length);
  };

  return (
    <div className="w-full">
      {/* Desktop Horizontal Process Selector (md:flex) */}
      <div className="hidden md:block">
        {/* Step Indicator Tracker */}
        <div className="relative flex items-center justify-between gap-2 overflow-x-auto pb-4 pt-2">
          {/* Connecting Line */}
          <div className="absolute top-8 left-6 right-6 h-0.5 dark:bg-slate-800 dark:bg-slate-800 bg-slate-200" />
          <div
            className="absolute top-8 left-6 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
            style={{
              width: `${(activeIndex / (processPhases.length - 1)) * 92}%`,
            }}
          />

          {processPhases.map((phase, index) => {
            const Icon = phase.icon;
            const isActive = index === activeIndex;
            const isCompleted = index < activeIndex;

            return (
              <button
                key={phase.number}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "group relative z-10 flex flex-col items-center gap-2 rounded-xl p-2 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-cyan-400",
                  isActive ? "scale-105" : "hover:opacity-80"
                )}
                aria-label={`Step ${phase.number}: ${phase.title}`}
                aria-current={isActive ? "step" : undefined}
              >
                <div
                  className={cn(
                    "flex h-12 w-12 items-center justify-center rounded-2xl border-2 transition-all duration-300 shadow-md",
                    isActive
                      ? "border-cyan-400 dark:bg-cyan-500/20 dark:text-cyan-300 shadow-cyan-500/30 dark:bg-cyan-500/25 dark:text-cyan-300 bg-cyan-50 text-cyan-700"
                      : isCompleted
                      ? "border-blue-500/60 bg-blue-950/60 text-blue-400"
                      : "dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400 border-slate-300 bg-slate-100 text-slate-500"
                  )}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={cn(
                    "text-[11px] font-bold uppercase tracking-wider",
                    isActive ? "text-cyan-400" : "dark:text-slate-400"
                  )}
                >
                  {phase.number}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Phase Card Detail (Desktop) */}
        {activePhase ? (
          <div className="mt-6 rounded-3xl border dark:border-cyan-500/30 dark:bg-gradient-to-br dark:from-slate-900/90 dark:via-slate-900/80 dark:to-slate-950/90 p-8 shadow-2xl backdrop-blur-md dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3">
                  <span className="rounded-lg dark:bg-cyan-500/15 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-cyan-400">
                    Phase {activePhase.number} · {activePhase.activityType}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-2xl font-bold dark:text-white dark:text-white text-slate-900">
                  {activePhase.title}
                </h3>
                <p className="mt-3 text-base leading-7 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                  {activePhase.summary}
                </p>

                {/* Key Deliverables */}
                <div className="mt-6">
                  <h4 className="text-xs font-bold uppercase tracking-wider dark:text-slate-400">Key Deliverables</h4>
                  <ul className="mt-3 flex flex-wrap gap-2.5">
                    {activePhase.deliverables.map((item, index) => (
                      <li
                        key={`${item}-${index}`}
                        className="inline-flex items-center gap-2 rounded-xl border dark:border-cyan-500/20 dark:bg-cyan-500/10 px-3.5 py-1.5 text-xs font-semibold dark:text-cyan-300 border-cyan-200 bg-cyan-50 text-cyan-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border dark:border-slate-700 dark:bg-slate-800/80 dark:text-white transition-colors hover:border-cyan-400 hover:text-cyan-400 border-slate-300 bg-slate-100 text-slate-800"
                  aria-label="Previous Phase"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="text-xs font-bold dark:text-slate-400">
                  {activeIndex + 1} / {processPhases.length}
                </span>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-12 w-12 items-center justify-center rounded-2xl border dark:border-cyan-500/50 bg-gradient-to-r from-blue-600 to-cyan-500 dark:text-white transition-transform hover:scale-105"
                  aria-label="Next Phase"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Mobile Vertical Process Accordion (< md) */}
      <div className="grid gap-4 md:hidden">
        {processPhases.map((phase, index) => {
          const Icon = phase.icon;
          const isOpen = index === activeIndex;

          return (
            <div
              key={phase.number}
              className={cn(
                "rounded-2xl border transition-all duration-300 overflow-hidden",
                isOpen
                  ? "dark:border-cyan-500/40 dark:bg-slate-900/90 shadow-lg border-cyan-400 bg-cyan-50"
                  : "dark:border-slate-800/80 dark:bg-slate-900/50 border-slate-200 bg-white"
              )}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(isOpen ? -1 : index)}
                className="flex w-full items-center justify-between p-5 text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-bold text-sm",
                      isOpen ? "dark:bg-cyan-500/20 text-cyan-400" : "dark:bg-slate-800 dark:text-slate-400 bg-slate-100 text-slate-500"
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-cyan-400">
                      Step {phase.number}
                    </span>
                    <h4 className="font-display text-base font-bold dark:text-white dark:text-white text-slate-900">
                      {phase.title}
                    </h4>
                  </div>
                </div>
                <ChevronRight
                  className={cn("h-5 w-5 dark:text-slate-400 transition-transform duration-200", isOpen && "rotate-90 text-cyan-400")}
                />
              </button>

              {isOpen ? (
                <div className="border-t dark:border-slate-800/80 px-5 pb-5 pt-4 dark:border-slate-800 border-slate-100">
                  <p className="text-xs leading-6 dark:text-slate-300 dark:text-slate-300 text-slate-600">
                    {phase.summary}
                  </p>
                  <div className="mt-4">
                    <h5 className="text-[11px] font-bold uppercase tracking-wider dark:text-slate-400">Deliverables</h5>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {phase.deliverables.map((item, index) => (
                        <span
                          key={`${item}-${index}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border dark:border-cyan-500/20 dark:bg-cyan-500/10 px-2.5 py-1 text-[11px] font-medium dark:text-cyan-300"
                        >
                          <CheckCircle2 className="h-3 w-3 text-cyan-400" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
