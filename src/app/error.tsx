"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="relative overflow-hidden bg-navjyoti-radial py-24">
      <div className="absolute inset-0 grid-pattern opacity-60" aria-hidden="true" />
      <div className="section-shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
            <AlertTriangle className="h-7 w-7" aria-hidden="true" />
          </div>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-aqua">
            Something went wrong
          </p>
          <h1 className="break-words font-display text-3xl font-bold leading-tight text-slate-950 dark:text-white sm:text-4xl">
            We hit an unexpected issue while loading this page
          </h1>
          <p className="mt-6 break-words text-base leading-8 text-slate-600 dark:text-slate-300">
            This is usually temporary. You can try again, or continue to another section of the
            site.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-2 rounded-xl bg-brand-gradient px-6 py-3 font-semibold text-white shadow-glow transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Try again
            </button>
          </div>

          <p className="mt-10 text-sm text-slate-500 dark:text-slate-400">
            Still seeing this? Contact us at{" "}
            <a
              href="mailto:future.navjyoti@gmail.com"
              className="mt-2 inline-block font-semibold text-[var(--accent-primary)] hover:underline"
            >
              future.navjyoti@gmail.com
            </a>{" "}
            and we will look into it.
          </p>
        </div>
      </div>
    </main>
  );
}
