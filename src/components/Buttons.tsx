import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { cn } from "@/lib/cn";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
} & Omit<ComponentPropsWithoutRef<"a">, "href" | "children" | "className">;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  ...props
}: ButtonLinkProps) {
  return (
    <OptimizedLink
      href={href}
      className={cn(
        "btn inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition-[transform,box-shadow,border-color,background-color,color]",
        variant === "primary" &&
          "min-h-[52px] rounded-xl bg-brand-gradient text-white shadow-glow hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] active:translate-y-0",
        variant === "secondary" &&
          "min-h-[52px] rounded-xl border border-[var(--border-medium)] bg-[var(--surface-primary)] text-[var(--text-primary)] shadow-sm hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:text-[var(--accent-primary)] hover:shadow-[var(--shadow-md)]",
        variant === "ghost" &&
          "min-h-[52px] rounded-xl text-[var(--text-secondary)] hover:bg-[var(--surface-blue)] hover:text-[var(--accent-primary)]",
        className,
      )}
      {...props}
    >
      {children}
      <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
    </OptimizedLink>
  );
}
