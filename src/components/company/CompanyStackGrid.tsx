"use client";

import React, { useState } from "react";
import { techStackCategories } from "@/data/company/companyData";
import { cn } from "@/lib/cn";

export function CompanyStackGrid() {
  const [activeTabId, setActiveTabId] = useState(techStackCategories[0].id);

  const activeCategory =
    techStackCategories.find((cat) => cat.id === activeTabId) || techStackCategories[0];

  return (
    <div className="w-full">
      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-slate-200 pb-3 dark:border-slate-800">
        {techStackCategories.map((cat) => {
          const Icon = cat.icon;
          const isActive = cat.id === activeTabId;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveTabId(cat.id)}
              className={cn(
                "group inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all duration-200 shrink-0 focus-visible:outline-2 focus-visible:outline-cyan-400",
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-md shadow-cyan-500/20"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-900/60 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
              )}
            >
              <Icon className={cn("h-4 w-4", isActive ? "text-white" : "text-cyan-600 dark:text-cyan-400")} />
              <span>{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Category Overview */}
      <div className="mt-8">
        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {activeCategory.name} Technologies
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
          {activeCategory.description}
        </p>

        {/* Technology Cards Grid */}
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {activeCategory.technologies.map((tech) => (
            <div
              key={tech.name}
              className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-cyan-500/10 dark:border-slate-800/80 dark:bg-gradient-to-br dark:from-slate-900/90 dark:to-slate-950/80"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {tech.name}
                  </h4>
                  <span className="rounded-md border border-cyan-200 bg-cyan-50 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-cyan-800 dark:border-cyan-500/30 dark:bg-cyan-500/10 dark:text-cyan-300">
                    {tech.tag}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-300">
                  {tech.useCase}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                <span>Enterprise Verified</span>
                <span className="text-cyan-600 dark:text-cyan-400 group-hover:translate-x-0.5 transition-transform">✓ Core Stack</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
