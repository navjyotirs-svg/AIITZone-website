import Image from "next/image";
import { OptimizedLink } from "@/components/OptimizedLink";
import { cn } from "@/lib/cn";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  showDescriptor?: boolean;
  compact?: boolean;
};

export function BrandLogo({
  className,
  imageClassName,
  compact = false,
}: BrandLogoProps) {
  return (
    <OptimizedLink
      href="/"
      className={cn("header-brand", className)}
      aria-label="AIITZone — Navjyoti Global Solutions Pvt. Ltd. home"
    >
      <span
        className={cn(
          "header-brand__logo-wrap",
          compact && "header-brand__logo-wrap--compact",
        )}
      >
        <span className="relative flex h-full w-auto items-center justify-center overflow-hidden">
          <Image
            src="/images/brand/navjyoti-logo-day.png"
            alt="AIITZone"
            width={800}
            height={300}
            priority
            className={cn("h-full w-auto object-contain object-left brand-logo--light", imageClassName)}
          />
          <Image
            src="/images/brand/navjyoti-logo-night-transparent.png"
            alt="AIITZone"
            width={800}
            height={400}
            priority
            className={cn("h-full w-auto object-contain object-left brand-logo--dark", imageClassName)}
          />
        </span>
      </span>
    </OptimizedLink>
  );
}
