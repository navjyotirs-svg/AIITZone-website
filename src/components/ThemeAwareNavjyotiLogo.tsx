import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export type LogoMode = "auto" | "light-background" | "dark-background";

type ThemeAwareNavjyotiLogoProps = {
  className?: string;
  priority?: boolean;
  variant?: "header" | "mobile-header" | "footer" | "section";
  forceMode?: LogoMode;
};

export function ThemeAwareNavjyotiLogo({
  className,
  priority = false,
  variant = "header",
  forceMode = "auto",
}: ThemeAwareNavjyotiLogoProps) {
  
  const isSection = variant === "section";
  const sizes = isSection
    ? "(max-width: 767px) 400px, (max-width: 1199px) 600px, 800px"
    : "(max-width: 767px) 300px, (max-width: 1199px) 400px, 600px";

  const renderContent = () => {
    if (forceMode === "light-background") {
      return (
        <Image
          src="/images/brand/navjyoti-logo-day.png"
          alt="Navjyoti Global Solutions Pvt. Ltd. — AIITZone Technology Platform"
          fill
          className="theme-logo__image theme-logo__image--static"
          priority={priority}
          sizes={sizes}
        />
      );
    }
    
    if (forceMode === "dark-background") {
      return (
        <Image
          src="/images/brand/navjyoti-logo-night-transparent.png"
          alt="Navjyoti Global Solutions Pvt. Ltd. — AIITZone Technology Platform"
          fill
          className="theme-logo__image theme-logo__image--static"
          priority={priority}
          sizes={sizes}
        />
      );
    }

    return (
      <>
        <Image
          src="/images/brand/navjyoti-logo-day.png"
          alt="Navjyoti Global Solutions Pvt. Ltd. — AIITZone Technology Platform"
          fill
          className="theme-logo__image theme-logo__image--light"
          priority={priority}
          sizes={sizes}
        />
        <Image
          src="/images/brand/navjyoti-logo-night-transparent.png"
          alt=""
          aria-hidden="true"
          fill
          className="theme-logo__image theme-logo__image--dark"
          priority={priority}
          sizes={sizes}
        />
      </>
    );
  };

  // If used in Why section, we might not want a link, or maybe we do. 
  // Standard brand logos are links, sections usually aren't, but let's make it configurable or just use it as a link where appropriate.
  // The user prompt said: "Header logo must link to /"
  // So for section we can omit the link wrapper.
  if (isSection) {
    return (
      <div className={cn("theme-logo", `theme-logo--${variant}`, className)}>
        {renderContent()}
      </div>
    );
  }

  return (
    <Link 
      href="/"
      className={cn("theme-logo", `theme-logo--${variant}`, className)}
      aria-label="Navjyoti Technology – AIITZone home"
    >
      {renderContent()}
    </Link>
  );
}
