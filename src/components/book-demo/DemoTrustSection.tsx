"use client";

import React from "react";
import {
  CheckCircle2,
  Package,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/cn";

type DemoTrustSectionProps = {
  className?: string;
};

export function DemoTrustSection({ className }: DemoTrustSectionProps) {
  const valueItems = [
    {
      icon: UserCheck,
      title: "Personalized Walkthrough",
      description: "Solutions tailored to your goals",
    },
    {
      icon: Package,
      title: "Relevant Modules",
      description: "See what matters to your business",
    },
    {
      icon: Zap,
      title: "Fast Response",
      description: "We respond as soon as possible",
    },
  ];

  const trustQualities = [
    "Industry-Focused Solutions",
    "Configurable Modules",
    "Secure Delivery",
    "Ongoing Support",
  ];

  return (
    <div
      className={cn(
        "rounded-[24px] border dark:border-cyan-500/30 dark:bg-slate-900/90 p-6 sm:p-10 shadow-2xl backdrop-blur-xl dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white",
        className
      )}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
        {/* Left Column: Heading & 3 Value Cards */}
        <div className="lg:col-span-8">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700">
            START A CONVERSATION
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-black dark:text-white dark:text-white text-slate-900">
            Tell us what you want to build next.
          </h2>
          <p className="mt-3 text-sm sm:text-base dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-2xl leading-relaxed">
            Share your requirement and our team will help you choose the right website, ERP, CRM,
            mobile application, AI, or automation approach.
          </p>

          {/* 3 Value Cards Grid */}
          <div className="mt-8 grid sm:grid-cols-3 gap-4">
            {valueItems.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border dark:border-slate-800/80 dark:bg-slate-950/60 p-4 dark:border-slate-800/80 dark:bg-slate-950/60 border-slate-200 bg-slate-50"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-400/30 dark:bg-cyan-500/10 text-cyan-400 mb-3">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold dark:text-white dark:text-white text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs dark:text-slate-400 dark:text-slate-400 text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Qualitative Trust Cards */}
        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l dark:border-slate-800/80 pt-6 lg:pt-0 lg:pl-8">
          <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-400 mb-4">
            <ShieldCheck className="h-4 w-4" />
            <span>TRUSTED ENTERPRISE PROCESS</span>
          </div>

          <div className="grid gap-3">
            {trustQualities.map((quality) => (
              <div
                key={quality}
                className="flex items-center gap-3 rounded-xl border dark:border-slate-800/80 dark:bg-slate-950/60 p-3 text-xs font-semibold dark:text-slate-200 dark:border-slate-800/80 dark:bg-slate-950/60 border-slate-200 bg-slate-50 text-slate-800"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                <span>{quality}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
