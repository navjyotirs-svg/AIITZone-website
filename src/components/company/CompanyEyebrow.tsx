import React from "react";
import { cn } from "@/lib/cn";

interface CompanyEyebrowProps {
  children: React.ReactNode;
  className?: string;
}

export function CompanyEyebrow({ children, className }: CompanyEyebrowProps) {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-700 dark:text-cyan-400",
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" aria-hidden="true" />
      {children}
    </p>
  );
}
