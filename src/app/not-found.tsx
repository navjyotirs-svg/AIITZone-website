import { ArrowLeft, Compass, Home } from "lucide-react";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-navjyoti-radial py-24">
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
      <div className="section-shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
            Error 404
          </p>
          <h1 className="break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-5xl">
            This page could not be found
          </h1>
          <p className="mt-6 break-words text-base leading-8 text-slate-600 dark:text-slate-300">
            The address you opened does not exist or has moved. Check the URL, or continue
            browsing our services, industry solutions, and products.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/" className="w-full sm:w-auto">
              <Home className="mr-2 h-4 w-4" aria-hidden="true" />
              Back to Home
            </ButtonLink>
            <ButtonLink href="/services" variant="secondary" className="w-full sm:w-auto">
              <Compass className="mr-2 h-4 w-4" aria-hidden="true" />
              Explore Services
            </ButtonLink>
          </div>

          <div className="mx-auto mt-12 max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface-primary)] p-6 text-left shadow-[var(--shadow-sm)]">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
              <ArrowLeft className="h-4 w-4 text-[var(--accent-secondary)]" aria-hidden="true" />
              Popular destinations
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <OptimizedLink href="/services" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                  Software services
                </OptimizedLink>
              </li>
              <li>
                <OptimizedLink href="/industries" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                  Industry solutions
                </OptimizedLink>
              </li>
              <li>
                <OptimizedLink href="/products" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                  Packaged products
                </OptimizedLink>
              </li>
              <li>
                <OptimizedLink href="/contact-us" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)]">
                  Contact us
                </OptimizedLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
