import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dataReveal?: boolean;
  dark?: boolean;
} & Omit<ComponentPropsWithoutRef<"div">, "title">;

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  dataReveal = false,
  dark = false,
  className,
  ...props
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl min-w-0 text-center" : "max-w-3xl min-w-0",
        className
      )}
      {...props}
    >
      {eyebrow ? (
        <p
          data-reveal={dataReveal || undefined}
          className={cn(
            "mb-3 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]",
            dark ? "text-cyan-400" : "text-cyan-600 dark:text-cyan-400"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        data-reveal={dataReveal || undefined}
        className={cn(
          "break-words font-display text-2xl font-bold leading-tight tracking-normal sm:text-3xl md:text-5xl",
          dark ? "text-white" : "text-slate-900 dark:text-white"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          data-reveal={dataReveal || undefined}
          className={cn(
            "mt-4 text-base leading-8 md:text-lg",
            dark ? "text-slate-300" : "text-slate-600 dark:text-slate-300"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
