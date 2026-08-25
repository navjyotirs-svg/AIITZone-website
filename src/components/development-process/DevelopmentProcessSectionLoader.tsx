"use client";

import dynamic from "next/dynamic";

const DevelopmentProcessSection = dynamic(
  () => import("@/components/development-process/DevelopmentProcessSection").then((module) => module.DevelopmentProcessSection),
  {
    ssr: false,
    loading: () => (
      <div className="flex min-h-96 w-full animate-pulse items-center justify-center bg-slate-900/10 py-20 text-slate-400">
        Loading process details...
      </div>
    ),
  },
);

export function DevelopmentProcessSectionLoader() {
  return <DevelopmentProcessSection />;
}
