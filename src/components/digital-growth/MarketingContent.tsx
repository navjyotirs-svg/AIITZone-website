"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import {
  Megaphone,
  Users,
  Target,
  Layers,
  BarChart3,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Search,
  Eye,
  Zap,
  MousePointer,
  RefreshCw,
  DollarSign,
} from "lucide-react";
import { DigitalGrowthEnquiryForm } from "./DigitalGrowthEnquiryForm";

const FUNNEL = [
  { id: "awareness", label: "AWARENESS", desc: "Show up where attention lives — Search, Social, Display" },
  { id: "engagement", label: "ENGAGEMENT", desc: "Earn clicks with compelling creative and clear value" },
  { id: "lead", label: "LEAD", desc: "Capture intent via fast landing pages and simple forms" },
  { id: "conversion", label: "CONVERSION", desc: "Nurture with remarketing, email and sales alignment" },
  { id: "retention", label: "RETENTION", desc: "Re-engage customers and create repeatable systems" },
];

const CHANNELS = [
  { title: "Google Search Ads", icon: Search, objective: "Capture high-intent demand", audience: "Active searchers", value: "Turn intent into enquiries" },
  { title: "Meta / Social Campaigns", icon: Megaphone, objective: "Create demand and consideration", audience: "Interest + behavior targeted", value: "Build visibility at scale" },
  { title: "Lead Generation", icon: Target, objective: "Lower friction to enquire", audience: "Form + click-to-call", value: "More qualified leads" },
  { title: "Remarketing", icon: RefreshCw, objective: "Recover interested visitors", audience: "Site visitors + engagers", value: "Higher conversion rate" },
  { title: "Content Promotion", icon: Eye, objective: "Educate and qualify", audience: "Blog / video / carousel", value: "Warmer prospects" },
  { title: "Landing Page Optimization", icon: Zap, objective: "Lift conversion %, lower CPL", audience: "Campaign traffic", value: "Make every click count" },
];

export function MarketingContent() {
  const [activeFunnel, setActiveFunnel] = useState("lead");
  const [activeChannel, setActiveChannel] = useState(0);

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
              <span className="detail-hero__breadcrumb-current">Digital Marketing</span>
            </nav>
            <span className="detail-hero__badge">
              <span className="detail-hero__badge-dot" />
              PERFORMANCE MARKETING
            </span>
            <h1 className="detail-hero__title font-display">
              Turn Attention Into Leads. <span className="text-gradient">Turn Leads Into Growth.</span>
            </h1>
            <p className="detail-hero__description">
              Build data-driven campaigns across search, social and remarketing channels to reach the right audience and create measurable business opportunities.
            </p>
            <div className="detail-hero__actions">
              <Link href="#enquiry" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-glow">
                BUILD MY GROWTH CAMPAIGN <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/checkout?product=digital-marketing-starter" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]">
                BUY STARTER PLAN — ₹6,999 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#process" className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/15 dark:bg-transparent dark:text-white">
                REQUEST MARKETING PLAN
              </Link>
            </div>
            <div className="detail-hero__trust">
              <span className="detail-hero__trust-item">
                <BarChart3 className="h-4 w-4" /> Campaign Command Center
              </span>
              <span className="detail-hero__trust-item">
                <Target className="h-4 w-4" /> Channel Mix
              </span>
              <span className="detail-hero__trust-item">
                <Users className="h-4 w-4" /> Audience Segments
              </span>
            </div>
            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Live campaign visual is illustrative. No fake ROAS or Meta/Google partnership badges.</p>
          </div>
          <div className="detail-hero__visual">
            <div className="detail-hero__visual-inner">
              <div className="detail-hero__image-frame">
                <div className="detail-hero__glow" aria-hidden="true" />
                {/* Generated 8K Premium Image */}
                <div className="relative h-full w-full overflow-hidden bg-slate-900 rounded-lg sm:rounded-[22px]">
                  <img
                    src="/images/digital-marketing-premium.webp"
                    alt="Collaborative Indian digital marketing team analyzing campaign performance and lead funnels on large monitors in a premium modern office"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle inner gradient to integrate with the frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent mix-blend-multiply" />
                </div>
                
                <div className="detail-hero__shade" />
                <div className="detail-hero__edge" />
                
                {/* Overlay Badges */}
                <span className="detail-hero__label detail-hero__label--top bg-slate-900/80 backdrop-blur-md border border-fuchsia-500/30">
                  <TrendingUp className="h-4 w-4 text-fuchsia-400" /> Qualified Leads ↑
                </span>
                <span className="detail-hero__label detail-hero__label--bottom bg-slate-900/80 backdrop-blur-md border border-violet-500/30">
                  <MousePointer className="h-4 w-4 text-violet-400" /> Conversion Focused
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH FUNNEL */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Funnel</p>
            <h2 className="service-section__title font-display">Don&apos;t Just Get Views. Build a Growth Funnel.</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="flex flex-col gap-2">
              {FUNNEL.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setActiveFunnel(s.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition ${activeFunnel === s.id ? "border-violet-500 bg-violet-50 dark:border-violet-400/40 dark:bg-violet-500/15" : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/[0.04]"}`}
                >
                  <span className="text-sm font-extrabold tracking-[0.08em]">{s.label}</span>
                  <ArrowRight className={`h-4 w-4 ${activeFunnel === s.id ? "text-violet-600" : "text-slate-400"}`} />
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-violet-200 bg-white p-6 shadow-md dark:border-violet-500/20 dark:bg-[#0a2239]">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">
                {FUNNEL.find((f) => f.id === activeFunnel)?.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {FUNNEL.find((f) => f.id === activeFunnel)?.desc}
              </p>
              <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm dark:bg-white/[0.04]">
                <p className="font-semibold">What we do here:</p>
                <ul className="mt-2 list-disc pl-5 text-slate-600 dark:text-slate-300">
                  {activeFunnel === "awareness" && <li>Define audiences, messages and channel mix before spend.</li>}
                  {activeFunnel === "engagement" && <li>Test creatives, hooks and landing variants to earn clicks.</li>}
                  {activeFunnel === "lead" && <li>Reduce form friction; enable call, WhatsApp and lead form options.</li>}
                  {activeFunnel === "conversion" && <li>Close loops with remarketing, email nurturing and sales hand-off.</li>}
                  {activeFunnel === "retention" && <li>Re-engage buyers and build review + referral loops.</li>}
                </ul>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-500/15 dark:text-violet-300">CPL ↓ goal</span>
                <span className="rounded-full bg-fuchsia-50 px-3 py-1 text-xs font-bold text-fuchsia-700 dark:bg-fuchsia-500/15 dark:text-fuchsia-300">Conversion ↑ goal</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CHANNEL STRATEGY */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Channels</p>
            <h2 className="service-section__title font-display">Reach Customers Across the Right Channels.</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="grid grid-cols-2 gap-3">
              {CHANNELS.map((c, i) => (
                <button
                  key={c.title}
                  onClick={() => setActiveChannel(i)}
                  className={`service-card text-left !gap-2 ${activeChannel === i ? "!border-violet-500" : ""}`}
                >
                  <span className="service-card__icon">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-bold leading-tight">{c.title}</span>
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-violet-600 dark:text-violet-400">{CHANNELS[activeChannel].title}</p>
              <div className="mt-4 grid gap-3 text-sm">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">Objective</p>
                  <p className="mt-1 font-semibold text-slate-800 dark:text-white">{CHANNELS[activeChannel].objective}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">Audience</p>
                  <p className="mt-1 text-slate-700 dark:text-slate-200">{CHANNELS[activeChannel].audience}</p>
                </div>
                <div className="rounded-xl bg-violet-50 px-4 py-3 dark:bg-violet-500/10">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-violet-700 dark:text-violet-300">Business value</p>
                  <p className="mt-1 font-semibold">{CHANNELS[activeChannel].value}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PERFORMANCE ENGINE */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Performance</p>
            <h2 className="service-section__title font-display">Marketing Decisions Backed by Data.</h2>
            <p className="service-section__description">Illustrative command-center — numbers are demo values to show measurement approach, not NGSPL achievements.</p>
          </div>
          <div className="mx-auto mt-10 max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg dark:border-white/10 dark:bg-[#0a2239]">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-3 dark:border-white/10 dark:bg-white/[0.04]">
              <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-slate-600 dark:text-slate-300">Illustrative Campaign Dashboard — Demo Values</p>
              <span className="rounded-full bg-emerald-500 px-2.5 py-1 text-xs font-bold text-white">Live system concept</span>
            </div>
            <div className="grid gap-6 p-6 md:grid-cols-3">
              {[
                { k: "Campaign Reach", v: "128,400", sub: "People reached" },
                { k: "Qualified Leads", v: "412", sub: "This month — illustrative" },
                { k: "Conversion Rate", v: "3.8%", sub: "Visit → lead" },
                { k: "Cost Per Lead", v: "₹142", sub: "Goal: lower CPL" },
                { k: "Audience Performance", v: "Top: Search", sub: "Lowest CPL channel" },
                { k: "Channel Performance", v: "Meta ROAS — n/a", sub: "We optimise for leads, not vanity ROAS" },
              ].map((m) => (
                <div key={m.k} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">{m.k}</p>
                  <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">{m.v}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{m.sub}</p>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 bg-slate-50 px-6 py-3 text-xs text-slate-500 dark:border-white/10 dark:bg-white/[0.04]">
              No fabricated client ROAS or lead volumes. How success is measured: leads, conversions, cost efficiency, audience quality.
            </div>
          </div>
        </div>
      </section>

      {/* GROWTH OBJECTIVES */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Objectives</p>
            <h2 className="service-section__title font-display">Designed to Help You Grow Faster.</h2>
            <p className="service-section__description">Aspirational outcome tiles — marked as targets.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {["Increase Brand Reach", "Generate More Qualified Leads", "Improve Campaign Efficiency", "Strengthen Conversion Opportunities", "Retarget Interested Customers", "Create Repeatable Marketing Systems"].map((t) => (
              <div key={t} className="service-card">
                <Layers className="h-5 w-5 text-violet-600" />
                <p className="font-semibold">{t}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-8 flex max-w-3xl items-center justify-center gap-3 rounded-2xl border border-violet-200 bg-white px-6 py-4 dark:border-violet-500/20 dark:bg-white/[0.04]">
            <span className="rounded-lg bg-slate-900 px-3 py-1 text-sm font-bold text-white dark:bg-white dark:text-slate-900">1X</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-500 px-3 py-1 text-sm font-bold text-white">2X — Growth Objective</span>
            <ArrowRight className="h-4 w-4 text-slate-400" />
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-sm font-bold dark:border-white/10 dark:bg-transparent">SCALE</span>
            <span className="ml-2 text-xs font-bold uppercase tracking-[0.08em] text-slate-500">Not guaranteed growth</span>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500">Actual outcomes depend on industry, competition, budget, existing digital presence and execution.</p>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Process</p>
            <h2 className="service-section__title font-display">Strategy Before Ad Spend.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "Business Goal", d: "What does a qualified lead look like for you?" },
              { n: "02", t: "Audience Research", d: "Search intent × social interest × geo" },
              { n: "03", t: "Channel Strategy", d: "Google vs Meta vs Remarketing budget split" },
              { n: "04", t: "Creative & Landing", d: "Hooks, proofs, forms — built for conversion" },
              { n: "05", t: "Campaign Launch", d: "Pixels, UTMs, budgets and bids live" },
              { n: "06", t: "Optimization", d: "Kill waste, promote winners weekly" },
              { n: "07", t: "Scale What Works", d: "Increase budget on lowest CPL paths" },
            ].map((s) => (
              <div key={s.n} className="service-card">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 text-xs font-extrabold text-white">
                  {s.n}
                </span>
                <h3 className="service-card__title">{s.t}</h3>
                <p className="service-card__text">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL GROWTH STARTER Pricing */}
      <section className="service-section">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-2xl border-2 border-slate-900 bg-white p-8 shadow-lg dark:border-white/15 dark:bg-[#0a2239]">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">DIGITAL GROWTH STARTER</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">₹6,999 <span className="text-lg font-semibold text-slate-500">/ 1 month</span></h3>
                <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">Digital Marketing Starter — 1 Month</p>
                <p className="mt-1 inline-flex rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-700 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:text-amber-300">Ad spend is separate and not included in this service fee</p>
              </div>
              <Link href="/checkout?product=digital-marketing-starter" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-8 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]">
                BUY NOW — ₹6,999 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Campaign Strategy","Google / Meta Campaign Setup","Audience Targeting","Lead Generation Setup","Remarketing Setup","Performance Optimization"].map((t)=>(
                <div key={t} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t}</div>
              ))}
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> Monthly Performance Report (1-2 channels)</div>
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"><strong>Agency/Service Fee only:</strong> ₹6,999 covers management & growth service. Google Ads/Meta Ads spend is paid separately according to your budget. Scope allows 1-2 agreed channels per starter. Need multi-channel growth? <Link href="/request-quote?service=Digital%20Marketing" className="font-bold text-[#0D83DD] underline">Request Custom Marketing Plan</Link>.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-service */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 text-center dark:border-white/10 dark:bg-white/[0.04]">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-slate-500">Discovery → Attention → Trust → Enquiry → Growth</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-cyan-50 p-4 dark:bg-cyan-500/10">
                <p className="text-sm font-extrabold text-cyan-700 dark:text-cyan-300">SEO → GET FOUND</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Expand discovery</p>
              </div>
              <div className="rounded-xl border-2 border-violet-500 bg-violet-50 p-4 dark:bg-violet-500/15">
                <p className="text-sm font-extrabold text-violet-700 dark:text-violet-300">MARKETING → GET ATTENTION</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Accelerate lead opportunities</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-500/10">
                <p className="text-sm font-extrabold text-amber-700 dark:text-amber-300">BRANDING → GET REMEMBERED</p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">Multiply recognition</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="enquiry" className="service-cta">
        <div className="section-shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-20">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-violet-600 dark:text-violet-400">Lead generation</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              Ready to Turn Marketing Spend Into Business Opportunities?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Request a growth plan tailored to your audience, budget and lead goals. No partnership badges, no fake ROAS — just a measurable funnel.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex gap-2">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" /> How success is measured: leads, conversions, cost efficiency, audience quality.
              </li>
              <li className="flex gap-2">
                <DollarSign className="h-5 w-5 shrink-0 text-violet-600" /> Monthly plans aligned to channels and targets.
              </li>
            </ul>
          </div>
          <div className="service-cta__panel">
            <h3 className="font-display text-xl font-bold">Request your growth plan</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Preselected: Digital Marketing — to future.navjyoti@gmail.com</p>
            <div className="mt-6">
              <DigitalGrowthEnquiryForm intent="Digital Marketing" subjectPrefix="Digital Marketing Enquiry" fields="marketing" enquiryType="Digital Marketing — /services/digital-marketing" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
