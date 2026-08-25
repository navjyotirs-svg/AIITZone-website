import type { Metadata } from "next";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  HeartHandshake,
  HelpCircle,
  LifeBuoy,
  Mail,
  MessageCircleQuestion,
  Phone,
  Search,
  Send,
} from "lucide-react";
import { MotionSection } from "@/components/MotionSection";
import { OptimizedLink } from "@/components/OptimizedLink";
import { SectionHeader } from "@/components/SectionHeader";
import { SupportForm } from "@/components/support/SupportForm";
import {
  supportExpectations,
  supportWorkflowSteps,
} from "@/data/support";
import { companyContact } from "@/lib/seo";
import { createPageMetadata } from "@/lib/seo";

import "@/components/support/support.css";

export const metadata: Metadata = createPageMetadata({
  title: "Support Centre",
  description:
    "Get help with your AIITZone software — report issues, ask how-to questions, request features, and understand our support process.",
  path: "/resources/support",
});

const quickHelp = [
  {
    title: "Documentation",
    description: "Step-by-step guides for setup, usage, integrations and fixes.",
    href: "/resources/documentation",
    icon: BookOpen,
  },
  {
    title: "FAQs",
    description: "Quick answers on process, pricing, AI, and support.",
    href: "/resources/faqs",
    icon: MessageCircleQuestion,
  },
  {
    title: "Book a demo",
    description: "See the platform live with a product specialist.",
    href: "/book-demo",
    icon: Search,
  },
  {
    title: "Talk to sales",
    description: "Requirements, new projects and scoping conversations.",
    href: "/contact",
    icon: Send,
  },
];

export default function SupportPage() {
  return (
    <main className="min-w-0">
      <section className="relative overflow-hidden bg-navjyoti-radial py-16">
        <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
        <div className="section-shell relative">
          <nav className="docs-breadcrumb mb-6 text-sm text-[var(--text-muted)]" aria-label="Breadcrumb">
            <OptimizedLink href="/" className="hover:text-[var(--accent-primary)]">Home</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <OptimizedLink href="/resources" className="hover:text-[var(--accent-primary)]">Resources</OptimizedLink>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-[var(--text-secondary)]">Support</span>
          </nav>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-aqua">Support Centre</p>
          <h1 className="mt-4 max-w-3xl break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
            We help you get back to business — fast
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[var(--text-secondary)]">
            Report an issue, ask how to do something, or request an improvement. Every request
            gets a ticket, a real owner, and honest updates until it is resolved.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <div className="support-quick-grid">
            {quickHelp.map((item) => {
              const Icon = item.icon;
              return (
                <OptimizedLink key={item.href} href={item.href} className="support-quick-card">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[var(--accent-primary)] dark:bg-blue-500/15">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="support-quick-card__title">{item.title}</span>
                  <span className="support-quick-card__desc">{item.description}</span>
                </OptimizedLink>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Raise a request"
            title="Tell us what you need"
            description="The more detail you share, the faster we can help. Include what happened, what you expected, and when it started."
          />
          <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)] sm:p-8">
              <SupportForm />
            </div>
            <div className="grid gap-6">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
                  <Clock className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  Response times
                </h2>
                <ul className="mt-4 grid gap-3 text-sm text-[var(--text-secondary)]">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span><strong className="text-[var(--text-primary)]">Critical:</strong> urgent follow-up within 2 working hours.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span><strong className="text-[var(--text-primary)]">High:</strong> first response the same working day.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                    <span><strong className="text-[var(--text-primary)]">Medium &amp; low:</strong> typically within 1 working day.</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 shadow-[var(--shadow-sm)]">
                <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[var(--text-primary)]">
                  <HeartHandshake className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                  Prefer to talk?
                </h2>
                <ul className="mt-4 grid gap-3 text-sm">
                  <li>
                    <a href={`tel:${companyContact.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 font-semibold text-[var(--accent-primary)] hover:underline">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                      {companyContact.phone}
                    </a>
                  </li>
                  <li>
                    <a href={`mailto:${companyContact.email}`} className="inline-flex items-center gap-2 font-semibold text-[var(--accent-primary)] hover:underline">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      {companyContact.email}
                    </a>
                  </li>
                </ul>
                <p className="mt-4 text-xs leading-5 text-[var(--text-muted)]">
                  Support hours are Monday to Saturday, 9:30 am to 7:00 pm IST. Tickets raised
                  outside hours are picked up the next working day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MotionSection className="py-14">
        <div className="section-shell">
          <SectionHeader
            eyebrow="How it works"
            title="From request to resolution"
            description="A simple, transparent process — you always know where your request stands."
          />
          <div className="support-workflow mt-10">
            {supportWorkflowSteps.map((step) => (
              <div key={step.id} className="support-workflow__step">
                <h3 className="support-workflow__step-title">{step.title}</h3>
                <p className="support-workflow__step-desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="py-14">
        <div className="section-shell">
          <SectionHeader
            eyebrow="Our promise"
            title="What you can expect from us"
            description="The working agreement behind every support interaction."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {supportExpectations.map((expectation) => (
              <div key={expectation.title} className="support-expectation">
                <h3 className="support-expectation__title">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" aria-hidden="true" />
                  {expectation.title}
                </h3>
                <p className="support-expectation__desc">{expectation.description}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="py-14">
        <div className="section-shell">
          <div className="grid gap-8 rounded-3xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-8 shadow-[var(--shadow-sm)] md:grid-cols-[0.9fr_1.1fr] md:p-10">
            <div>
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[var(--text-primary)]">
                <LifeBuoy className="h-5 w-5 text-[var(--accent-primary)]" aria-hidden="true" />
                Self-service first
              </h2>
              <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)]">
                Most questions are answered in the documentation — try these before raising a ticket.
              </p>
            </div>
            <ul className="grid gap-5">
              <li className="support-self-item">
                <span className="docs-icon-tile">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="support-self-item__text">
                  <span className="support-self-item__title">Fix login or access issues</span>
                  <span className="support-self-item__desc">
                    Password resets, locked accounts and session problems — <OptimizedLink href="/resources/documentation/login-access-issues" className="font-semibold text-[var(--accent-primary)] hover:underline">follow the guide</OptimizedLink>.
                  </span>
                </span>
              </li>
              <li className="support-self-item">
                <span className="docs-icon-tile">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="support-self-item__text">
                  <span className="support-self-item__title">Setup a module for the first time</span>
                  <span className="support-self-item__desc">
                    Use the <OptimizedLink href="/resources/documentation/first-module-setup" className="font-semibold text-[var(--accent-primary)] hover:underline">first module setup</OptimizedLink> checklist before go-live.
                  </span>
                </span>
              </li>
              <li className="support-self-item">
                <span className="docs-icon-tile">
                  <Search className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="support-self-item__text">
                  <span className="support-self-item__title">Something is slow or out of sync</span>
                  <span className="support-self-item__desc">
                    Try the <OptimizedLink href="/resources/documentation/browser-performance-issues" className="font-semibold text-[var(--accent-primary)] hover:underline">performance</OptimizedLink> and <OptimizedLink href="/resources/documentation/data-synchronization" className="font-semibold text-[var(--accent-primary)] hover:underline">sync</OptimizedLink> guides first.
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </MotionSection>
    </main>
  );
}