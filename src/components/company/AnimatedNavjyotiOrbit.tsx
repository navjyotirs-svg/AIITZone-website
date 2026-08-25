"use client";

import React from "react";
import { ShieldCheck, Lock, Award, HeartHandshake, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/cn";

interface AnimatedNavjyotiOrbitProps {
  className?: string;
}

export function AnimatedNavjyotiOrbit({ className }: AnimatedNavjyotiOrbitProps) {
  return (
    <div
      className={cn(
        "relative flex aspect-square w-full max-w-[500px] items-center justify-center mx-auto overflow-visible p-4",
        className
      )}
      aria-hidden="true"
    >
      {/* Background Soft Glow */}
      <div className="absolute inset-0 rounded-full dark:bg-gradient-to-br from-cyan-500/20 via-blue-600/10 to-emerald-500/20 blur-3xl" />

      {/* Orbit Rings */}
      <svg viewBox="0 0 400 400" className="h-full w-full stroke-cyan-500/25 fill-none">
        <circle cx="200" cy="200" r="175" strokeWidth="1.5" strokeDasharray="6 8" className="animate-[spin_45s_linear_infinite]" />
        <circle cx="200" cy="200" r="130" strokeWidth="1.5" className="opacity-40" />
        <circle cx="200" cy="200" r="85" strokeWidth="1.5" strokeDasharray="3 6" className="animate-[spin_30s_linear_infinite_reverse]" />
      </svg>

      {/* Center Navjyoti Core Badge */}
      <div className="absolute flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-cyan-400/50 dark:bg-slate-900/90 p-2 shadow-2xl shadow-cyan-500/30 backdrop-blur-md dark:bg-slate-900/90 bg-white">
        <ShieldCheck className="h-10 w-10 text-cyan-400" />
        <span className="mt-1 text-[10px] font-extrabold uppercase tracking-widest dark:text-white dark:text-white text-slate-900">
          NAVJYOTI
        </span>
      </div>

      {/* Orbit Node 1: Top */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl border border-cyan-400/30 dark:bg-slate-900/85 px-3 py-2 text-xs font-bold dark:text-slate-100 shadow-lg backdrop-blur-md bg-white text-slate-800">
        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
        <span>Built for Impact</span>
      </div>

      {/* Orbit Node 2: Right */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 flex items-center gap-2 rounded-xl border border-blue-400/30 dark:bg-slate-900/85 px-3 py-2 text-xs font-bold dark:text-slate-100 shadow-lg backdrop-blur-md bg-white text-slate-800">
        <Lock className="h-4 w-4 text-cyan-400" />
        <span>Enterprise Security</span>
      </div>

      {/* Orbit Node 3: Bottom */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-xl border border-emerald-400/30 dark:bg-slate-900/85 px-3 py-2 text-xs font-bold dark:text-slate-100 shadow-lg backdrop-blur-md bg-white text-slate-800">
        <HeartHandshake className="h-4 w-4 text-emerald-400" />
        <span>SLA Support</span>
      </div>

      {/* Orbit Node 4: Left */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 flex items-center gap-2 rounded-xl border border-amber-400/30 dark:bg-slate-900/85 px-3 py-2 text-xs font-bold dark:text-slate-100 shadow-lg backdrop-blur-md bg-white text-slate-800">
        <Award className="h-4 w-4 text-amber-400" />
        <span>Full IP Ownership</span>
      </div>
    </div>
  );
}
