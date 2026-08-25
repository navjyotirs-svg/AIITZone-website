"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import Link from "next/link";
import {
  Palette,
  Globe,
  Smartphone,
  Megaphone,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Eye,
  ShieldCheck,
  Layers,
  Monitor,
  FileText,
  Search,
  AlertTriangle,
} from "lucide-react";
import { DigitalGrowthEnquiryForm } from "./DigitalGrowthEnquiryForm";

const PRESENCE = [
  { title: "Brand Identity Direction", icon: Palette, desc: "Positioning, palette, typography, voice" },
  { title: "Visual Consistency", icon: Layers, desc: "One system across all touchpoints" },
  { title: "Website Presence", icon: Globe, desc: "Website that looks as strong as your work" },
  { title: "Social Media Branding", icon: Smartphone, desc: "Unified feed and creative templates" },
  { title: "Google Business Presence", icon: Search, desc: "Profile, photos, reviews, presence" },
  { title: "Marketing Creatives", icon: Megaphone, desc: "Ads and creatives that match the brand" },
  { title: "Landing Pages", icon: FileText, desc: "Pages that extend the identity" },
  { title: "Content Direction", icon: Monitor, desc: "Photography and copy consistency" },
];

const PROCESS = [
  { n: "01", t: "Discover", d: "Business, audience, competitors, existing assets" },
  { n: "02", t: "Position", d: "Message, tone and differentiation" },
  { n: "03", t: "Design", d: "Identity system — logo, type, color, components" },
  { n: "04", t: "Apply", d: "Website, social, GBP, landing, decks" },
  { n: "05", t: "Launch", d: "Rollout across live touchpoints" },
  { n: "06", t: "Maintain", d: "Guidelines + asset library for your team" },
];

export function BrandingContent() {
  const [checkAnswers, setCheckAnswers] = useState<Record<number, boolean | null>>({});
  const questions = [
    "Does your website visually match your brand?",
    "Is your Google Business Profile optimized?",
    "Are your social profiles visually consistent?",
    "Do your landing pages follow one identity?",
    "Is your business recognizable across digital channels?",
  ];
  const answered = Object.values(checkAnswers).filter((v) => v !== null && v !== undefined).length;
  const positives = Object.values(checkAnswers).filter((v) => v === true).length;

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
              <span className="detail-hero__breadcrumb-current">Branding & Online Presence</span>
            </nav>
            <span className="detail-hero__badge">
              <span className="detail-hero__badge-dot" />
              BRANDING & DIGITAL PRESENCE
            </span>
            <h1 className="detail-hero__title font-display">
              Build a Brand People <span className="text-gradient">Recognize, Remember and Trust.</span>
            </h1>
            <p className="detail-hero__description">
              Create a unified brand experience across your website, digital profiles, social media and customer-facing touchpoints.
            </p>
            <div className="detail-hero__actions">
              <Link href="#enquiry" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 text-sm font-bold text-white shadow-glow">
                BUILD MY BRAND <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/checkout?product=branding-digital-presence-starter" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-6 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]">
                BUY BRAND STARTER — ₹8,999 <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#presence-check" className="inline-flex min-h-[52px] items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 dark:border-white/15 dark:bg-transparent dark:text-white">
                REQUEST BRAND REVIEW
              </Link>
            </div>
            <div className="detail-hero__trust">
              <span className="detail-hero__trust-item">
                <Palette className="h-4 w-4" /> Brand Studio
              </span>
              <span className="detail-hero__trust-item">
                <Eye className="h-4 w-4" /> Visual System
              </span>
              <span className="detail-hero__trust-item">
                <Sparkles className="h-4 w-4" /> Consistent Touchpoints
              </span>
            </div>
          </div>
          <div className="detail-hero__visual">
            <div className="detail-hero__visual-inner">
              <div className="detail-hero__image-frame">
                <div className="detail-hero__glow" aria-hidden="true" />
                {/* Generated 8K Premium Image */}
                <div className="relative h-full w-full overflow-hidden bg-slate-900 rounded-lg sm:rounded-[22px]">
                  <img
                    src="/images/ui-ux-design-premium.webp"
                    alt="Professional Indian creative team of brand strategists and digital designers collaborating on visual identity and online presence in a sophisticated design studio"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  {/* Subtle inner gradient to integrate with the frame */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent mix-blend-multiply" />
                </div>
                
                <div className="detail-hero__shade" />
                <div className="detail-hero__edge" />
                
                {/* Overlay Badges */}
                <span className="detail-hero__label detail-hero__label--top bg-slate-900/80 backdrop-blur-md border border-amber-500/30">
                  <Sparkles className="h-4 w-4 text-amber-400" /> Brand Consistency ↑
                </span>
                <span className="detail-hero__label detail-hero__label--bottom bg-slate-900/80 backdrop-blur-md border border-orange-500/30">
                  <ShieldCheck className="h-4 w-4 text-orange-400" /> Trust & Recognition
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND IMPACT */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Brand impact</p>
            <h2 className="service-section__title font-display">Your Brand Is More Than a Logo.</h2>
            <p className="service-section__description">Consistency across touchpoints is what makes you recognizable — not a single mark.</p>
          </div>
          <div className="mx-auto mt-10 max-w-4xl">
            <div className="flex flex-col items-center">
              {[
                { t: "IDENTITY", d: "Positioning, palette, type, voice" },
                { t: "WEBSITE", d: "Your strongest owned touchpoint" },
                { t: "SOCIAL PRESENCE", d: "Creatives that match the site, not fight it" },
                { t: "SEARCH PRESENCE", d: "Business profile and discovery" },
                { t: "CUSTOMER EXPERIENCE", d: "Same feel from ad to landing to follow-up" },
                { t: "TRUST", d: "Recognition builds confidence → enquiries" },
              ].map((s, i, arr) => (
                <div key={s.t} className="flex flex-col items-center">
                  <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white px-6 py-4 text-center shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
                    <p className="text-sm font-extrabold tracking-[0.08em] text-amber-700 dark:text-amber-300">{s.t}</p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{s.d}</p>
                  </div>
                  {i < arr.length - 1 && <span className="my-2 text-slate-400">↓</span>}
                </div>
              ))}
            </div>
            <p className="mt-6 text-center text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              When every touchpoint follows one system, customers learn to recognize you faster — and trust you sooner.
            </p>
          </div>
        </div>
      </section>

      {/* BRAND PRESENCE SYSTEM */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Presence system</p>
            <h2 className="service-section__title font-display">One Brand. Every Digital Touchpoint.</h2>
            <p className="service-section__description">Visual ecosystem — not a basic card grid.</p>
          </div>
          <div className="relative mx-auto mt-10 max-w-5xl">
            <div className="absolute inset-0 -z-10 rounded-[32px] bg-gradient-to-br from-amber-50 via-white to-orange-50 opacity-60 dark:from-amber-500/[0.08] dark:via-transparent dark:to-orange-500/[0.06]" />
            <div className="grid gap-4 p-6 md:grid-cols-2 lg:grid-cols-4">
              {PRESENCE.map((c) => (
                <div key={c.title} className="service-card">
                  <span className="service-card__icon">
                    <c.icon className="h-5 w-5" />
                  </span>
                  <h3 className="service-card__title text-sm">{c.title}</h3>
                  <p className="service-card__text text-xs">{c.desc}</p>
                </div>
              ))}
            </div>
            <p className="px-6 pb-6 text-center text-xs text-slate-500">Each capability links to the same system — change once, reflect everywhere.</p>
          </div>
        </div>
      </section>

      {/* BEFORE / AFTER */}
      <section className="service-section">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Transformation</p>
            <h2 className="service-section__title font-display">From Inconsistent to Recognizable.</h2>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-300 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-slate-600">
                <AlertTriangle className="h-4 w-4" /> Before
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>• Different colors everywhere</li>
                <li>• Weak website identity</li>
                <li>• Unstructured social profiles</li>
                <li>• Poor visual consistency</li>
                <li>• Low trust • Forgettable presence</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-amber-300 bg-white p-6 shadow-sm dark:border-amber-500/30 dark:bg-white/[0.04]">
              <p className="flex items-center gap-2 text-sm font-extrabold uppercase tracking-[0.1em] text-amber-700 dark:text-amber-300">
                <CheckCircle2 className="h-4 w-4" /> After — Built to create significantly stronger consistency
              </p>
              <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>• Consistent identity</li>
                <li>• Clear positioning</li>
                <li>• Professional website</li>
                <li>• Unified social look</li>
                <li>• Stronger recognition • Greater confidence</li>
              </ul>
              <div className="mt-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 px-4 py-2 text-center text-xs font-extrabold text-white">
                5X STRONGER BRAND PRESENCE — visual goal, not guaranteed metric
              </div>
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-slate-500">Goal framing only. Real brand lift depends on execution and consistency over time.</p>
        </div>
      </section>

      {/* PROCESS */}
      <section className="service-section service-section--alt">
        <div className="section-shell">
          <div className="service-section__header">
            <p className="service-section__eyebrow service-section__eyebrow--center">Process</p>
            <h2 className="service-section__title font-display">From Business Identity to Complete Digital Presence.</h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PROCESS.map((s) => (
              <div key={s.n} className="service-card">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-900 text-xs font-extrabold text-white dark:bg-white dark:text-slate-900">
                  {s.n}
                </span>
                <h3 className="service-card__title">{s.t}</h3>
                <p className="service-card__text">{s.d}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto mt-6 max-w-3xl rounded-2xl border border-slate-900 bg-slate-900 px-6 py-4 text-center text-white dark:border-white/10">
            <p className="text-xs font-extrabold uppercase tracking-[0.12em] text-amber-300">Studio / workbench concept</p>
            <p className="mt-1 text-sm text-slate-300">Brand board → website → social → GBP → landing → handoff. One system, not scattered files.</p>
          </div>
        </div>
      </section>

      {/* DIGITAL PRESENCE CHECK */}
      <section id="presence-check" className="service-section">
        <div className="section-shell">
          <div className="mx-auto max-w-3xl">
            <div className="service-section__header">
              <p className="service-section__eyebrow service-section__eyebrow--center">Assessment</p>
              <h2 className="service-section__title font-display">Digital Presence Check.</h2>
              <p className="service-section__description">Tap Yes/No — no backend scoring needed. See where your presence stands and where to focus next.</p>
            </div>
            <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
              <div className="space-y-4">
                {questions.map((q, idx) => (
                  <div key={q} className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3 dark:border-white/10">
                    <span className="text-sm font-semibold text-slate-800 dark:text-white">{q}</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setCheckAnswers((p) => ({ ...p, [idx]: true }))}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${checkAnswers[idx] === true ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}
                      >
                        Yes
                      </button>
                      <button
                        onClick={() => setCheckAnswers((p) => ({ ...p, [idx]: false }))}
                        className={`rounded-full px-3 py-1 text-xs font-bold ${checkAnswers[idx] === false ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}
                      >
                        No
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm dark:bg-amber-500/10">
                <p className="font-semibold text-amber-800 dark:text-amber-200">
                  {answered === 0
                    ? "Answer a few to see your presence snapshot."
                    : answered < 5
                      ? `${answered}/5 answered — keep going.`
                      : positives >= 4
                        ? "Strong consistency — tighten the last touchpoints and systemize guidelines."
                        : positives >= 2
                          ? "Partial presence — prioritize website + GBP + social alignment next."
                          : "Opportunity to build a unified system — start with identity + website + GBP."}
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">How success is measured for branding: consistency, recognition, digital presence quality, customer trust signals.</p>
              </div>
              <div className="mt-4 flex justify-center">
                <Link href="#enquiry" className="inline-flex min-h-10 items-center justify-center rounded-xl bg-slate-900 px-5 py-2 text-sm font-bold text-white dark:bg-white dark:text-slate-900">
                  GET BRAND PRESENCE REVIEW <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BRAND PRESENCE STARTER Pricing */}
      <section className="service-section">
        <div className="section-shell">
          <div className="mx-auto max-w-4xl rounded-2xl border-2 border-slate-900 bg-white p-8 shadow-lg dark:border-white/15 dark:bg-[#0a2239]">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">BRAND PRESENCE STARTER</p>
                <h3 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white">₹8,999 <span className="text-lg font-semibold text-slate-500">one-time</span></h3>
                <p className="mt-1 text-sm font-semibold text-slate-700 dark:text-slate-300">Branding & Online Presence Starter — One-Time</p>
              </div>
              <Link href="/checkout?product=branding-digital-presence-starter" className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-8 py-3 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)]">
                BUY NOW — ₹8,999 <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {["Brand Direction","Core Visual Identity","Color & Typography System","Social Profile Branding","Google Business Presence Review","Digital Brand Guidelines / Starter Kit"].map((t)=>(
                <div key={t} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> {t}</div>
              ))}
            </div>
            <div className="mt-6 rounded-xl bg-slate-50 px-4 py-3 dark:bg-white/[0.04]">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300"><strong>One-time starter:</strong> Core identity & digital touchpoints. Unlimited corporate rebranding not included. Need full rebranding? <Link href="/request-quote?service=Branding%20%26%20Online%20Presence" className="font-bold text-[#0D83DD] underline">Request Custom Brand Plan</Link>.</p>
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
              </div>
              <div className="rounded-xl bg-violet-50 p-4 dark:bg-violet-500/10">
                <p className="text-sm font-extrabold text-violet-700 dark:text-violet-300">MARKETING → GET ATTENTION</p>
              </div>
              <div className="rounded-xl border-2 border-amber-500 bg-amber-50 p-4 dark:bg-amber-500/15">
                <p className="text-sm font-extrabold text-amber-700 dark:text-amber-300">BRANDING → GET REMEMBERED & TRUSTED</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="enquiry" className="service-cta">
        <div className="section-shell grid gap-10 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:py-20">
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.16em] text-amber-600 dark:text-amber-400">Branding CTA</p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
              Make Your Business Look as Strong as the Work You Deliver.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Build a recognizable, professional presence across website, social, search and customer touchpoints. One identity, every channel.
            </p>
            <ul className="mt-6 space-y-2 text-sm">
              <li className="flex gap-2">
                <Palette className="h-5 w-5 shrink-0 text-amber-600" /> Visual system + guidelines you can maintain.
              </li>
              <li className="flex gap-2">
                <Eye className="h-5 w-5 shrink-0 text-amber-600" /> Used across website, creatives, landing pages and business profile.
              </li>
            </ul>
          </div>
          <div className="service-cta__panel">
            <h3 className="font-display text-xl font-bold">Build your brand</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Preselected: Branding & Online Presence — to future.navjyoti@gmail.com</p>
            <div className="mt-6">
              <DigitalGrowthEnquiryForm intent="Branding & Online Presence" subjectPrefix="Branding & Digital Presence Enquiry" fields="branding" enquiryType="Branding & Online Presence — /services/branding-digital-presence" />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
