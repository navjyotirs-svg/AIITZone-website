"use client";

import React from "react";
import { Cpu, Globe, ShieldCheck, Zap } from "lucide-react";
import { cn } from "@/lib/cn";

interface AnimatedCompanyGlobeProps {
  className?: string;
}

export function AnimatedCompanyGlobe({ className }: AnimatedCompanyGlobeProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-square w-full max-w-[540px] items-center justify-center mx-auto overflow-visible p-4",
        className
      )}
      aria-hidden="true"
    >
      {/* Outer Ambient Glow Ring */}
      <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/15 to-emerald-500/20 blur-3xl" />

      {/* SVG Globe Animation */}
      <div className="relative h-full w-full flex items-center justify-center">
        <svg
          viewBox="0 0 500 500"
          className="h-full w-full stroke-cyan-500/30 dark:stroke-cyan-400/25 stroke-cyan-600/40 fill-none"
        >
          {/* Outer Ring */}
          <circle cx="250" cy="250" r="210" strokeWidth="1" strokeDasharray="4 8" className="animate-[spin_60s_linear_infinite]" />
          <circle cx="250" cy="250" r="180" strokeWidth="1.5" className="opacity-40" />
          <circle cx="250" cy="250" r="140" strokeWidth="1" className="opacity-30" />

          {/* Latitude Lines */}
          <ellipse cx="250" cy="250" rx="180" ry="60" strokeWidth="1" className="opacity-50" />
          <ellipse cx="250" cy="250" rx="180" ry="120" strokeWidth="1" className="opacity-40" />
          <ellipse cx="250" cy="250" rx="180" ry="160" strokeWidth="1" className="opacity-30" />

          {/* Longitude Lines */}
          <ellipse cx="250" cy="250" rx="60" ry="180" strokeWidth="1" className="opacity-50" />
          <ellipse cx="250" cy="250" rx="120" ry="180" strokeWidth="1" className="opacity-40" />

          {/* Connected Data Nodes */}
          <g className="fill-cyan-400">
            <circle cx="250" cy="70" r="4" className="animate-ping opacity-75" />
            <circle cx="250" cy="70" r="5" />
            <circle cx="390" cy="250" r="5" />
            <circle cx="110" cy="250" r="5" />
            <circle cx="350" cy="350" r="4" />
            <circle cx="150" cy="150" r="5" />
          </g>

          {/* Connecting Curved Lines */}
          <path
            d="M 150 150 Q 250 100 390 250"
            strokeWidth="1.5"
            stroke="url(#globe-gradient-1)"
            className="opacity-70"
          />
          <path
            d="M 110 250 Q 250 400 350 350"
            strokeWidth="1.5"
            stroke="url(#globe-gradient-2)"
            className="opacity-70"
          />

          <defs>
            <linearGradient id="globe-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
            <linearGradient id="globe-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0d83dd" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
        </svg>

        {/* Central Core Icon */}
        <div className="absolute flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/40 dark:bg-slate-900/90 shadow-xl shadow-cyan-500/20 backdrop-blur-md dark:bg-slate-900/90 bg-white/90">
          <Globe className="h-10 w-10 text-cyan-400 animate-pulse" />
        </div>
      </div>

      {/* Floating Feature Card 1: Top Right */}
      <div className="absolute top-2 right-0 sm:right-2 z-20 flex max-w-[210px] items-center gap-3 rounded-2xl border dark:border-cyan-500/30 dark:bg-slate-900/85 p-3.5 shadow-xl shadow-slate-950/50 backdrop-blur-md transition-all duration-300 hover:scale-105 dark:bg-slate-900/85 bg-white/90 border-slate-200">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl dark:bg-cyan-500/15 text-cyan-400">
          <Cpu className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs font-bold dark:text-white dark:text-white text-slate-900">Modern Solutions</h4>
          <p className="text-[11px] leading-tight dark:text-slate-300 dark:text-slate-300 text-slate-600">Built with latest tech & best practices</p>
        </div>
      </div>

      {/* Floating Feature Card 2: Mid Left */}
      <div className="absolute top-1/2 -left-2 sm:left-0 z-20 flex -translate-y-1/2 max-w-[210px] items-center gap-3 rounded-2xl border border-blue-500/30 dark:bg-slate-900/85 p-3.5 shadow-xl shadow-slate-950/50 backdrop-blur-md transition-all duration-300 hover:scale-105 dark:bg-slate-900/85 bg-white/90 border-slate-200">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
          <Zap className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs font-bold dark:text-white dark:text-white text-slate-900">Business Focused</h4>
          <p className="text-[11px] leading-tight dark:text-slate-300 dark:text-slate-300 text-slate-600">Practical software solving real challenges</p>
        </div>
      </div>

      {/* Floating Feature Card 3: Bottom Right */}
      <div className="absolute bottom-2 right-2 sm:right-4 z-20 flex max-w-[210px] items-center gap-3 rounded-2xl border border-emerald-500/30 dark:bg-slate-900/85 p-3.5 shadow-xl shadow-slate-950/50 backdrop-blur-md transition-all duration-300 hover:scale-105 dark:bg-slate-900/85 bg-white/90 border-slate-200">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
          <ShieldCheck className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs font-bold dark:text-white dark:text-white text-slate-900">Trusted Partner</h4>
          <p className="text-[11px] leading-tight dark:text-slate-300 dark:text-slate-300 text-slate-600">Clear communication, on-time delivery</p>
        </div>
      </div>
    </div>
  );
}
