import React from "react";
import { cn } from "@/lib/cn";

interface CompanyPageShellProps {
  children: React.ReactNode;
  className?: string;
  gradientVariant?: "default" | "top-right" | "top-left" | "subtle" | "emerald";
}

export function CompanyPageShell({
  children,
  className,
  gradientVariant = "default",
}: CompanyPageShellProps) {
  const gradientStyles = {
    default:
      "radial-gradient(circle at 15% 35%, rgba(13, 131, 221, 0.16), transparent 38%), radial-gradient(circle at 90% 32%, rgba(16, 185, 129, 0.12), transparent 36%)",
    "top-right":
      "radial-gradient(circle at 85% 20%, rgba(34, 211, 238, 0.18), transparent 42%), radial-gradient(circle at 10% 70%, rgba(13, 131, 221, 0.12), transparent 35%)",
    "top-left":
      "radial-gradient(circle at 12% 18%, rgba(16, 185, 129, 0.16), transparent 40%), radial-gradient(circle at 88% 65%, rgba(13, 131, 221, 0.14), transparent 38%)",
    subtle:
      "radial-gradient(circle at 50% 25%, rgba(13, 131, 221, 0.12), transparent 50%), radial-gradient(circle at 80% 80%, rgba(34, 211, 238, 0.08), transparent 40%)",
    emerald:
      "radial-gradient(circle at 80% 25%, rgba(16, 185, 129, 0.18), transparent 45%), radial-gradient(circle at 20% 60%, rgba(13, 131, 221, 0.14), transparent 40%)",
  };

  return (
    <div
      className={cn(
        "company-page relative isolate min-h-screen overflow-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-300",
        className
      )}
      style={{
        backgroundImage: gradientStyles[gradientVariant],
      }}
    >
      {/* Background Fine Grid Texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] dark:bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]"
        aria-hidden="true"
      />

      <div className="company-page__container relative z-10 mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 md:py-12 lg:px-8">
        {children}
      </div>
    </div>
  );
}
