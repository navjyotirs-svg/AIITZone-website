"use client";

import React from "react";
import {
  ArrowRight,
  Building2,
  ChevronRight,
  GraduationCap,
  Grid,
  HeartPulse,
  Receipt,
  Stethoscope,
  Store,
  Users,
  UtensilsCrossed,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export type ProductOption = {
  id: string;
  presetKey: string;
  label: string;
  serviceName: string;
  icon: LucideIcon;
};

export const productOptions: ProductOption[] = [
  { id: "restaurant-pos", presetKey: "restaurant-pos", label: "Restaurant POS", serviceName: "Restaurant Software", icon: UtensilsCrossed },
  { id: "restaurant-billing", presetKey: "restaurant-billing", label: "Restaurant Billing", serviceName: "Restaurant Software", icon: Receipt },
  { id: "restaurant-inventory", presetKey: "restaurant-inventory", label: "Restaurant Inventory", serviceName: "Restaurant Software", icon: Store },
  { id: "school-erp", presetKey: "education-erp", label: "School ERP", serviceName: "Education ERP", icon: GraduationCap },
  { id: "hospital-management", presetKey: "hospital-management", label: "Hospital Management", serviceName: "Healthcare Software", icon: HeartPulse },
  { id: "clinic-software", presetKey: "clinic-software", label: "Clinic Software", serviceName: "Healthcare Software", icon: Stethoscope },
  { id: "hrms", presetKey: "hrms", label: "HRMS", serviceName: "Business Software & ERP", icon: Users },
  { id: "crm", presetKey: "crm", label: "CRM", serviceName: "Business Software & ERP", icon: Building2 },
  { id: "more-solutions", presetKey: "more-solutions", label: "More Solutions", serviceName: "Custom Software Development", icon: Grid },
];

type ProductDemoSelectorProps = {
  selectedPresetKey: string;
  onSelectOption: (option: ProductOption) => void;
  onCustomRequirementClick: () => void;
  className?: string;
};

export function ProductDemoSelector({
  selectedPresetKey,
  onSelectOption,
  onCustomRequirementClick,
  className,
}: ProductDemoSelectorProps) {
  return (
    <div
      className={cn(
        "rounded-[24px] border dark:border-cyan-500/30 dark:bg-slate-900/90 p-6 sm:p-8 shadow-2xl backdrop-blur-xl dark:border-cyan-500/30 dark:bg-slate-900/90 border-slate-200 bg-white",
        className
      )}
    >
      {/* Section Eyebrow Header */}
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700 mb-6">
        CHOOSE THE PRODUCT CLOSEST TO YOUR REQUIREMENT
      </p>

      {/* 9 Responsive Card Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {productOptions.map((opt) => {
          const Icon = opt.icon;
          const isSelected = selectedPresetKey === opt.presetKey;

          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelectOption(opt)}
              aria-pressed={isSelected}
              aria-label={`Select ${opt.label} demonstration preset`}
              className={cn(
                "group flex items-center justify-between rounded-xl border p-3.5 text-left transition-all duration-300",
                isSelected
                  ? "border-cyan-400 dark:bg-cyan-500/15 dark:text-white shadow-lg shadow-cyan-500/20 dark:border-cyan-400 dark:bg-cyan-500/15 border-cyan-500 bg-cyan-50 text-slate-900"
                  : "dark:border-slate-800/80 dark:bg-slate-950/60 dark:text-slate-300 hover:dark:border-cyan-500/40 hover:dark:bg-slate-900/90 hover:dark:text-white dark:border-slate-800/80 dark:bg-slate-950/60 border-slate-200 bg-slate-50 text-slate-700"
              )}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
                    isSelected
                      ? "border-cyan-400/50 dark:bg-cyan-500/20 text-cyan-400"
                      : "dark:border-cyan-500/20 dark:bg-cyan-500/10 text-cyan-400 group-hover:border-cyan-400/40"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <span className="text-xs sm:text-sm font-bold truncate">
                  {opt.label}
                </span>
              </div>
              <ChevronRight
                className={cn(
                  "h-4 w-4 transition-transform group-hover:translate-x-1 shrink-0 ml-1",
                  isSelected ? "text-cyan-400" : "text-slate-500 group-hover:text-cyan-400"
                )}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Custom Requirement Prompt Row */}
      <div className="mt-6 pt-5 border-t dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <span className="dark:text-slate-400">Can’t find what you’re looking for?</span>
        <button
          type="button"
          onClick={onCustomRequirementClick}
          className="inline-flex items-center gap-1.5 font-bold text-cyan-400 hover:dark:text-cyan-300 hover:underline transition-colors"
        >
          <span>Let’s discuss your unique requirement</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
