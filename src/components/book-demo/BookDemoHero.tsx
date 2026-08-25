"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  BarChart2,
  Calendar,
  CheckCircle2,
  Home,
  Layers,
  Play,
  Send,
  Settings,
  Star,
  Users,
  XCircle,
} from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";

export function BookDemoHero() {
  const [fastForm, setFastForm] = useState({ name: "", email: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fastForm.name || !fastForm.email || status === "loading") return;

    setStatus("loading");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fastForm.name,
          email: fastForm.email,
          phone: "Not provided",
          service: "Software Demo",
          message: "Fast demo request from Book Demo hero bar",
          source: "book-demo-hero",
        }),
      });

      if (response.ok) {
        setStatus("success");
        setFastForm({ name: "", email: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative isolate min-h-screen bg-[#031322] dark:text-slate-100 dark:bg-[#031322] bg-slate-50 text-slate-900 transition-colors duration-300 py-12 sm:py-16">
      {/* Background Ambient Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] dark:bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.15)_0%,transparent_100%)] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(6,182,212,0.08)_0%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        aria-hidden="true"
      />

      <div className="section-shell relative z-10">
        {/* ==========================================
            HERO GLASSMORPHISM CONTAINER (Matching Screenshot)
           ========================================== */}
        <div className="relative overflow-hidden rounded-[28px] border dark:border-cyan-500/40 dark:bg-slate-900/90 p-6 sm:p-10 lg:p-12 shadow-2xl shadow-cyan-950/50 backdrop-blur-xl dark:border-cyan-500/40 dark:bg-slate-900/90 border-slate-200 bg-white shadow-xl">
          {/* Top Right "Best Choice" Gold Ribbon Badge */}
          <div className="absolute top-0 right-0 z-20 flex items-center gap-1.5 rounded-bl-2xl bg-amber-400 px-5 py-2 text-xs font-black uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-400/20">
            <Star className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
            <span>Best Choice</span>
          </div>

          {/* Top Edge Cyan Accent Light */}
          <div
            className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-80"
            aria-hidden="true"
          />

          {/* 2-Column Top Section */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            {/* Left Text & CTA Column */}
            <div className="lg:col-span-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-cyan-400 text-cyan-700">
                BOOK DEMO
              </p>

              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-black leading-tight tracking-tight dark:text-white dark:text-white text-slate-900">
                See the software flow before you decide
              </h1>

              <p className="mt-4 text-sm sm:text-base leading-relaxed dark:text-slate-300 dark:text-slate-300 text-slate-600 max-w-lg">
                Book a consultation and our team will walk you through the relevant product
                modules, pricing approach, and implementation path.
              </p>

              {/* Action Buttons Row */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <OptimizedLink
                  href="/contact-us"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-400 px-6 py-3.5 font-display text-sm font-bold dark:text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:-translate-y-0.5"
                >
                  <span>Book Free Consultation</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </OptimizedLink>

                <OptimizedLink
                  href="/request-quote"
                  className="inline-flex items-center gap-2 rounded-xl border dark:border-slate-700/80 dark:bg-slate-800/60 px-6 py-3.5 font-display text-sm font-semibold dark:text-slate-200 transition-all duration-300 hover:border-cyan-400 hover:dark:bg-slate-800 hover:dark:text-white dark:border-slate-700/80 dark:bg-slate-800/60 border-slate-300 bg-slate-100 text-slate-800"
                >
                  <span>Request Quote</span>
                  <ArrowRight className="h-4 w-4" />
                </OptimizedLink>
              </div>
            </div>

            {/* Right Interactive Dashboard Mockup Column */}
            <div className="lg:col-span-6">
              <div className="relative rounded-2xl border dark:border-cyan-500/30 dark:bg-slate-950/80 p-5 shadow-2xl backdrop-blur-md flex gap-4 dark:border-cyan-500/30 dark:bg-slate-950/80 border-slate-200 dark:bg-slate-900">
                {/* Left Vertical Icon Sidebar */}
                <div className="flex flex-col items-center justify-between border-r dark:border-slate-800/80 pr-4 py-1 text-slate-500">
                  <div className="space-y-4">
                    <Home className="h-5 w-5 text-cyan-400 cursor-pointer" />
                    <BarChart2 className="h-5 w-5 hover:text-cyan-400 transition-colors cursor-pointer" />
                    <Layers className="h-5 w-5 hover:text-cyan-400 transition-colors cursor-pointer" />
                    <Users className="h-5 w-5 hover:text-cyan-400 transition-colors cursor-pointer" />
                  </div>
                  <Settings className="h-5 w-5 hover:text-cyan-400 transition-colors cursor-pointer" />
                </div>

                {/* Main Dashboard Display Area */}
                <div className="flex-1 min-w-0">
                  {/* SVG Chart with Glowing Wave Curve */}
                  <div className="relative aspect-[16/8] w-full rounded-xl dark:bg-slate-900/90 border dark:border-slate-800/80 p-4 flex items-center justify-center overflow-hidden">
                    {/* Background Grid Pattern */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:1rem_1rem]" />

                    {/* Chart Path Wave */}
                    <svg className="absolute inset-0 h-full w-full p-3" preserveAspectRatio="none" viewBox="0 0 100 50">
                      <path
                        d="M 0 35 Q 20 40 40 25 T 80 15 T 100 20"
                        fill="none"
                        stroke="#22d3ee"
                        strokeWidth="2"
                      />
                    </svg>

                    {/* Center Glowing Play Video Button */}
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-teal-400 text-slate-950 shadow-lg shadow-teal-400/40 transition-transform hover:scale-110 cursor-pointer">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Bottom Metrics Bar */}
                  <div className="mt-4 grid grid-cols-3 gap-2 border-t dark:border-slate-800/80 pt-3 text-center">
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider dark:text-slate-400">
                        Total Demos
                      </span>
                      <span className="block text-base font-extrabold dark:text-white">1,240</span>
                    </div>
                    <div className="border-x dark:border-slate-800/80">
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider dark:text-slate-400">
                        Active Projects
                      </span>
                      <span className="block text-base font-extrabold dark:text-white">320</span>
                    </div>
                    <div>
                      <span className="block text-[10px] font-extrabold uppercase tracking-wider dark:text-slate-400">
                        Completion Rate
                      </span>
                      <span className="block text-base font-extrabold text-teal-400">85%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ==========================================
              BOTTOM INTEGRATED FAST-ACTION BAR
             ========================================== */}
          <div className="mt-8 rounded-2xl border dark:border-cyan-500/25 dark:bg-slate-950/70 p-5 backdrop-blur-md dark:border-cyan-500/25 dark:bg-slate-950/70 border-slate-200 bg-slate-100">
            <form onSubmit={handleSubmit} className="grid gap-4 lg:grid-cols-12 lg:items-center">
              {/* Left Calendar Badge & Subtitle */}
              <div className="lg:col-span-4 flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 dark:bg-cyan-500/15 text-cyan-400">
                  <Calendar className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-sm font-bold dark:text-white dark:text-white text-slate-900">
                    Let’s get started
                  </h3>
                  <p className="text-xs dark:text-slate-400 dark:text-slate-400 text-slate-600">
                    Share a few details and we’ll schedule your demo.
                  </p>
                </div>
              </div>

              {/* Name & Email Inputs */}
              <div className="lg:col-span-6 grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="fast-name" className="block text-[11px] font-bold dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1">
                    Name
                  </label>
                  <input
                    id="fast-name"
                    type="text"
                    required
                    value={fastForm.name}
                    onChange={(e) => setFastForm((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your name"
                    className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-900/90 px-3.5 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-900/90 border-slate-300 bg-white text-slate-900"
                  />
                </div>

                <div>
                  <label htmlFor="fast-email" className="block text-[11px] font-bold dark:text-slate-300 dark:text-slate-300 text-slate-700 mb-1">
                    Email
                  </label>
                  <input
                    id="fast-email"
                    type="email"
                    required
                    value={fastForm.email}
                    onChange={(e) => setFastForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border dark:border-slate-800 dark:bg-slate-900/90 px-3.5 py-2.5 text-xs dark:text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none dark:border-slate-800 dark:bg-slate-900/90 border-slate-300 bg-white text-slate-900"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <div className="lg:col-span-2 flex items-end">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 px-4 font-display text-xs font-bold dark:text-white shadow-md shadow-cyan-500/20 hover:shadow-cyan-500/40 hover:-translate-y-0.5 transition-all disabled:opacity-70"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{status === "loading" ? "Sending..." : "Submit"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </form>

            {/* Fast Form Alert */}
            {status === "success" ? (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                <span>Demo request received! Our team will contact you shortly.</span>
              </div>
            ) : null}

            {status === "error" ? (
              <div className="mt-3 flex items-center gap-2 text-xs font-semibold text-rose-400">
                <XCircle className="h-4 w-4" />
                <span>Submission error. Please try again or email future.navjyoti@gmail.com.</span>
              </div>
            ) : null}
          </div>

          {/* Gold Banner Footnote */}
          <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm font-semibold text-amber-400/90">
            <CheckCircle2 className="h-4 w-4 text-amber-400 shrink-0" />
            <span>Most balanced, premium, and implementation-friendly</span>
          </div>
        </div>
      </div>
    </div>
  );
}
