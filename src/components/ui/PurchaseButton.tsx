import React from "react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { ArrowRight } from "lucide-react";

type PurchaseButtonProps = {
  href: string;
  label?: string;
  isConfigurable?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

/**
 * Premium ORANGE Buy CTA for product packages.
 */
export function PurchaseButton({
  href,
  label,
  isConfigurable = false,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: PurchaseButtonProps) {
  const defaultLabel = isConfigurable ? "Configure & Buy" : "Buy Now";
  const finalLabel = label || defaultLabel;

  const baseClasses = `group inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-[#FF8A00] to-[#FF5C00] px-4 py-2 text-sm font-bold text-white shadow-[0_4px_14px_rgba(255,138,0,0.35)] transition-all duration-300 hover:from-[#FF9A1A] hover:to-[#FF6B1A] hover:-translate-y-0.5 hover:shadow-[0_6px_20px_rgba(255,138,0,0.4)] active:translate-y-0 active:scale-95 focus:outline-none focus:ring-2 focus:ring-[#FF8A00] focus:ring-offset-2 focus:ring-offset-slate-900 ${
    disabled ? "opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-none" : ""
  } ${className}`;

  if (onClick || type === "submit") {
    return (
      <button
        type={type}
        onClick={onClick}
        disabled={disabled}
        className={baseClasses}
      >
        <span>{finalLabel}</span>
        {!disabled && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        )}
      </button>
    );
  }

  return (
    <OptimizedLink href={href} className={baseClasses}>
      <span>{finalLabel}</span>
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
    </OptimizedLink>
  );
}
