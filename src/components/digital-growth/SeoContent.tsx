"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import {
  Search,
  Wrench,
  FileText,
  Target,
  MapPin,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  Globe,
  Smartphone,
  Zap,
} from "lucide-react";
import { DigitalGrowthEnquiryForm } from "./DigitalGrowthEnquiryForm";

const ENGINES = [
  {
    title: "Technical SEO",
    icon: Wrench,
    what: "Crawlability, indexation, sitemaps, Core Web Vitals, redirects",
    improve: "Faster discovery + crawl efficiency",
    impact: "More pages discovered and eligible to rank",
  },
  {
    title: "On-Page Optimization",
    icon: FileText,
    what: "Titles, headings, internal links, schema, content structure",
    improve: "Stronger relevance and topical authority",
    impact: "Higher-quality impressions for commercial intent",
  },
  {
    title: "Keyword Strategy",
    icon: Target,
    what: "Intent mapping, gap analysis, SERP opportunity scoring",
    improve: "Better coverage of buying journeys",
    impact: "Reach high-intent customers earlier",
  },
  {
    title: "Content Optimization",
    icon: Search,
    what: "Clusters, E-E-A-T, freshness, internal linking",
    improve: "Helpful content that satisfies intent",
    impact: "Build long-term organic traffic",
  },
  {
    title: "Local SEO",
    icon: MapPin,
    what: "Google Business Profile, NAP, reviews, map pack readiness",
    improve: "Local discoverability for nearby demand",
    impact: "More local enquiries and calls",
  },
  {
    title: "Authority / Off-Page",
    icon: ShieldCheck,
    what: "Digital PR, mentions, citation quality, link relevance",
    improve: "Trust signals around your domain",
    impact: "Sustainable visibility vs. paid dependence",
  },
];

const ROADMAP = [
  { n: "01", t: "Audit", d: "Technical crawl, speed, indexation & competitor gap scan" },
  { n: "02", t: "Opportunity Mapping", d: "Keyword clusters by intent × location × funnel stage" },
  { n: "03", t: "Technical Improvements", d: "Fix crawl blocks, speed, sitemaps & structured data" },
  { n: "04", t: "Content & Keyword Optimization", d: "Rewrite, cluster and interlink pages to search intent" },
  { n: "05", t: "Authority & Local Growth", d: "GBP optimization + citation quality + review velocity" },
  { n: "06", t: "Monitoring & Continuous Improvement", d: "Rank tracking, Search Console & iterative gains" },
];

export function SeoContent() {
  const [activeEngine, setActiveEngine] = useState(0);

  return (
    <main className="min-w-0 bg-[#f5f9fe] dark:bg-[#05162c]">
      {/* HERO */}
      <section className="detail-hero">
        <div className="detail-hero__grid" aria-hidden="true" />
        <div className="detail-hero__inner">
          <div className="detail-hero__content">
            <nav className="detail-hero__breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="detail-hero__breadcrumb-sep">/</span>
              <Link href="/services">Services</Link>
              <span className="detail-hero__breadcrumb-sep">/</span>
              <span className="detail-hero__breadcrumb-current">SEO Optimization</span>
            </nav>
            <span className="detail-hero__badge">
              <span className="detail-hero__badge-dot" />
              SEO OPTIMIZATION
            </span>
            <h1 className="detail-hero__title font-display">
              Rank Higher. <span className="text-gradient">Get Discovered.</span> Grow Beyond Your Market.
            </h1>
            <p className="detail-hero__description">
              Build a stronger search presence across Google, local discovery and emerging AI-powered search experiences with a structured SEO strategy designed around your business goals.
            </p>
            <div className="detail-hero__actions">
              <Link
                href="#enquiry"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-glow"
              >
                GET FREE SEO AUDIT <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/checkout?product=seo-optimization-starter"
                className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]"
              >
                BUY SEO STARTER — ₹4,999 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="#roadmap"
                className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/15 dark:bg-transparent dark:text-white"
              >
                REQUEST SEO STRATEGY
              </Link>
            </div>
            <div className="detail-hero__trust">
              <span className="detail-hero__trust-item">
                <Search className="h-4 w-4" /> Organic Visibility
              </span>
              <span className="detail-hero__trust-item">
                <BarChart3 className="h-4 w-4" /> Keyword Opportunities
              </span>
              <span className="detail-hero__trust-item">
                <Zap className="h-4 w-4" /> Technical Health
              </span>
              <span className="detail-hero__trust-item">
                <MapPin className="h-4 w-4" /> Local Reach
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              Illustrative dashboard — not client performance. Actual results vary by competition, site condition and execution.
            </p>
          </div>
          <div className="detail-hero__visual">
            <div className="detail-hero__visual-inner">
              <div className="detail-hero__image-frame">
                <div className="detail-hero__glow" aria-hidden="true" />
                {/* Generated 8K Premium Image */}
                <div className="relative h-full w-full overflow-hidden bg-slate-900 rounded-lg sm:rounded-[22px]">
                  <img
                    src="/images/seo-services-premium.webp"
                    alt="Professional Indian SEO strategist analyzing search performance and organic visibility trends on large high-resolution monitors in a modern technology office"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle inner gradient to integrate with the frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent mix-blend-multiply" />
                </div>
                
                <div className="detail-hero__shade" />
                <div className="detail-hero__edge" />
                
                {/* Overlay Badges */}
                <span className="detail-hero__label detail-hero__label--top bg-slate-900/80 backdrop-blur-md border border-cyan-500/30">
                  <TrendingUp className="h-4 w-4 text-cyan-400" /> Search Visibility ↑
                </span>
                <span className="detail-hero__label detail-hero__label--bottom bg-slate-900/80 backdrop-blur-md border border-cyan-500/30">
                  <Globe className="h-4 w-4 text-cyan-400" /> AI Search Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY SEARCH VISIBILITY MATTERS */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Why it matters</p>
            <h2 className="service-section__title font-display">If Customers Can&apos;t Find You, Your Competitors Win the Click.</h2>
            <p className="service-section__description">Search is where high-intent demand starts. Ranking is not vanity — it decides who gets the enquiry.</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { t: "Increase Search Visibility", d: "Appear for more commercial intent queries across Google and AI search.", icon: Search },
              { t: "Reach High-Intent Customers", d: "Connect with people actively searching for what you sell.", icon: Target },
              { t: "Build Long-Term Organic Traffic", d: "Earn compounding visits without paying for every click.", icon: TrendingUp },
              { t: "Reduce Paid Dependence", d: "Balance ad spend with durable organic discovery.", icon: ShieldCheck },
            ].map((c) => (
              <div key={c.t} className="service-card">
                <span className="service-card__icon">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="service-card__title font-display">{c.t}</h3>
                <p className="service-card__text">{c.d}</p>
              </div>
            ))}
          </div>

          {/* Funnel */}
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-center text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">Search Visibility Funnel</p>
            <div className="mt-4 flex flex-col items-center">
              {["SEARCH", "DISCOVERY", "WEBSITE VISIT", "ENQUIRY", "CUSTOMER"].map((step, i) => (
                <div key={step} className="flex flex-col items-center">
                  <div className="rounded-full bg-gradient-to-r from-cyan-600 to-teal-500 px-5 py-2 text-xs font-bold text-white shadow">
                    {step}
                  </div>
                  {i < 4 && <span className="my-1 text-slate-400">↓</span>}
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-slate-500 dark:text-slate-400">More visibility at the top = more qualified opportunities at the bottom.</p>
          </div>
        </div>
      </section>

      {/* SEO GROWTH ENGINE */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Growth engine</p>
            <h2 className="service-section__title font-display">A Complete SEO Growth Engine</h2>
            <p className="service-section__description">Six connected modules — hover or tap to see what we analyse, improve and how it impacts business.</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              {ENGINES.map((e, i) => (
                <button
                  key={e.title}
                  onClick={() => setActiveEngine(i)}
                  className={`service-card text-left ${activeEngine === i ? "!border-cyan-500 !bg-white dark:!bg-[#0a2239]" : ""}`}
                  aria-pressed={activeEngine === i}
                >
                  <span className="service-card__icon">
                    <e.icon className="h-5 w-5" />
                  </span>
                  <span className="service-card__title">{e.title}</span>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-cyan-200 bg-white p-6 shadow-md dark:border-cyan-500/20 dark:bg-[#0a2239]">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-cyan-600 dark:text-cyan-400">
                Active — {ENGINES[activeEngine].title}
              </p>
              <div className="mt-4 grid gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">What we analyse</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{ENGINES[activeEngine].what}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">What we improve</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-200">{ENGINES[activeEngine].improve}</p>
                </div>
                <div className="rounded-xl bg-cyan-50 px-4 py-3 dark:bg-cyan-500/10">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-cyan-700 dark:text-cyan-300">Business impact</p>
                  <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-white">{ENGINES[activeEngine].impact}</p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 gap-2">
                {["Visibility ↑", "Coverage ↑", "Opportunity ↑"].map((t) => (
                  <span key={t} className="rounded-full border border-slate-200 bg-slate-50 px-2 py-1 text-center text-xs font-semibold dark:border-white/10 dark:bg-white/5">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Opportunity</p>
            <h2 className="service-section__title font-display">From Invisible to Discoverable.</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-rose-200 bg-white p-6 shadow-sm dark:border-rose-500/20 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-rose-600">
                <AlertTriangle className="h-4 w-4" /> Before
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>• Low search visibility</li>
                <li>• Technical errors & crawl blocks</li>
                <li>• Weak keyword targeting</li>
                <li>• Poor local presence</li>
                <li>• Unoptimized content</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm dark:border-emerald-500/20 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-emerald-600">
                <CheckCircle2 className="h-4 w-4" /> After — illustrative goals
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>• Improved crawlability & indexation</li>
                <li>• Stronger search relevance</li>
                <li>• Better keyword coverage</li>
                <li>• Optimized local presence</li>
                <li>• Higher-quality organic opportunities</li>
              </ul>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {["Visibility ↑", "Technical Health ↑", "Keyword Coverage ↑", "Qualified Traffic ↑"].map((t) => (
                  <span key={t} className="rounded-full bg-emerald-50 px-3 py-1 text-center text-xs font-bold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">We do not promise exact ranking positions. Gains depend on competition, site history and execution.</p>
        </div>
      </section>

      {/* ROADMAP */}
      <section id="roadmap" className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Roadmap</p>
            <h2 className="service-section__title font-display">How We Build Sustainable Search Growth</h2>
            <p className="service-section__description">Diagnostic → optimization → growth. A command-center workflow — not a generic timeline.</p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ROADMAP.map((s) => (
              <div key={s.n} className="service-card">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white dark:bg-white dark:text-slate-900">
                  {s.n}
                </span>
                <h3 className="service-card__title">{s.t}</h3>
                <p className="service-card__text">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUSINESS GROWTH IMPACT */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Business impact</p>
            <h2 className="service-section__title font-display">SEO That Supports Business Growth — Not Just Rankings.</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="grid gap-3 sm:grid-cols-2">
              {["More qualified search traffic", "More enquiries", "Greater local discoverability", "Higher authority", "Stronger long-term digital presence", "Lower dependence on paid traffic over time"].map((t) => (
                <div key={t} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold dark:border-white/10 dark:bg-white/[0.04]">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> {t}
                </div>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-900 bg-slate-900 p-6 text-white dark:border-white/10">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-cyan-300">Growth Objective Panel — illustrative</p>
              <p className="mt-1 text-xs text-slate-400">Targets, not guarantees</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { k: "Search Visibility", v: "↑ Expand" },
                  { k: "Qualified Traffic", v: "↑ Grow" },
                  { k: "Lead Opportunity", v: "↑ Convert" },
                  { k: "Brand Discovery", v: "↑ Scale" },
                ].map((m) => (
                  <div key={m.k} className="rounded-xl bg-white/[0.06] px-4 py-3 ring-1 ring-white/10">
                    <p className="text-xs uppercase tracking-[0.08em] text-slate-400">{m.k}</p>
                    <p className="font-display text-lg font-bold text-white">{m.v}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">Performance depends on competition, website condition, content quality and market dynamics. We track How Success Is Measured via visibility, organic traffic, qualified enquiries and local discovery — not fabricated rankings.</p>
              <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                <Smartphone className="h-4 w-4" /> Mobile + AI Search Ready
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEO STARTER Pricing */}
      <section className="service-section">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-2xl border-2 border-slate-900 bg-white p-8 shadow-lg dark:border-white/15 dark:bg-[#0a2239]">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-cyan-600 dark:text-cyan-400">SEO STARTER</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">₹4,999 <span className="text-lg font-semibold text-slate-500">/ 1 month</span></h3>
                <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">SEO Optimization Starter — 1 Month</p>
              </div>
              <Link href="/checkout?product=seo-optimization-starter" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-8 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]">
                BUY NOW — ₹4,999 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Technical SEO Audit","On-Page SEO","Keyword Research","Local SEO / Google Business","Basic Content Optimization","Monthly Performance Report"].map((t)=>(
                <div key={t} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t}</div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"><strong>Starter scope:</strong> Website technical audit, optimization of agreed core pages, starter keyword set, local search optimization where relevant, metadata/on-page improvements, basic content recommendations and monthly monitoring/report. Does not promise #1 ranking, guaranteed traffic, unlimited keywords or unlimited backlinks. Need larger scope? <Link href="/request-quote?service=SEO%20Optimization" className="font-bold text-[#0D83DD] underline">Request Custom SEO Strategy</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-service */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">Together — Discovery → Attention → Trust → Enquiry → Growth</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-500/10">
                <p className="text-sm font-extrabold text-cyan-700 dark:text-cyan-300">SEO → GET FOUND</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Expand discovery</p>
              </div>
              <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-500/10">
                <p className="text-sm font-extrabold text-violet-700 dark:text-violet-300">MARKETING → GET ATTENTION & LEADS</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Accelerate lead opportunities</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-500/10">
                <p className="text-sm font-extrabold text-amber-700 dark:text-amber-300">BRANDING → GET REMEMBERED & TRUSTED</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Multiply recognition</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full border border-cyan-200 bg-white px-3 py-1 text-xs font-bold dark:border-cyan-500/20 dark:bg-transparent">2X Growth Target — TARGET, not guarantee</span>
              <span className="rounded-full border border-amber-200 bg-white px-3 py-1 text-xs font-bold dark:border-amber-500/20 dark:bg-transparent">5X Brand Visibility Goal — POTENTIAL</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA + FORM */}
      <section id="enquiry" className="service-cta">
        <div className="section-shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-20">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-[#0D83DD] dark:text-cyan-400">SEO audit</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              Want to Know What&apos;s Holding Your Website Back?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Get a free SEO audit scoped to your website size, competition, target locations and growth objectives. We&apos;ll map technical, content and local gaps and recommend next steps.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> How success is measured: Search visibility, organic traffic, qualified enquiries, local discovery.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> Custom pricing — based on site condition and competition.
              </li>
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> No fake #1 guarantees. Targets are illustrative.
              </li>
            </ul>
            <p className="mt-4 text-xs text-slate-500">Want the full marketing engine? Explore <Link href="/services/digital-marketing" className="font-semibold text-[#0D83DD] underline">Digital Marketing</Link> and <Link href="/services/branding-digital-presence" className="font-semibold text-[#0D83DD] underline">Branding</Link>.</p>
          </div>
          <div className="service-cta__panel">
            <h3 className="font-display text-xl font-bold">Get your SEO audit</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Preselected: SEO Optimization — reply to future.navjyoti@gmail.com</p>
            <div className="mt-6">
              <DigitalGrowthEnquiryForm intent="SEO Optimization" subjectPrefix="SEO Growth Enquiry" fields="seo" enquiryType="SEO Optimization — /services/seo-optimization" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
