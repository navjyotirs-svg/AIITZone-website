"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";

const SUPPRESSED_PREFIXES = ["/checkout", "/payment", "/my-products", "/customer"];

export function BannerPopup() {
  const [isVisible, setIsVisible] = useState(false);
  const pathname = usePathname();

  const isSuppressed = SUPPRESSED_PREFIXES.some((p) => pathname?.startsWith(p));

  useEffect(() => {
    if (isSuppressed) {
      setIsVisible(false);
      return;
    }
    const hasSeenPopup = sessionStorage.getItem("bannerPopupSeen");
    if (!hasSeenPopup) {
      const timer = window.setTimeout(() => setIsVisible(true), 3000);
      return () => window.clearTimeout(timer);
    }
  }, [isSuppressed]);

  const handleClose = () => {
    setIsVisible(false);
    sessionStorage.setItem("bannerPopupSeen", "true");
  };

  const handleLinkClick = () => {
    setIsVisible(false);
    sessionStorage.setItem("bannerPopupSeen", "true");
  };

  if (!isVisible || isSuppressed) return null;

  return (
    <aside
      className="banner-popup-enter fixed bottom-24 right-3 z-50 w-[min(26rem,calc(100vw-1.5rem))] overflow-hidden rounded-lg shadow-2xl sm:bottom-28 sm:right-5"
      aria-label="Grow your business promotion"
      role="dialog"
    >
      <button
        type="button"
        onClick={handleClose}
        className="absolute right-2 top-2 z-10 grid size-8 place-items-center rounded-full bg-slate-950/80 text-white transition-colors hover:bg-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        aria-label="Close promotion"
        title="Close promotion"
      >
        <X className="size-4" aria-hidden="true" />
      </button>

      <Link 
        href="/solutions/hrms-digital-gatepass" 
        onClick={handleLinkClick}
        className="block" 
        aria-label="Explore our business solutions"
      >
        <Image
          src="/images/grow-your-business-popup.png"
          alt="Grow your business with us. Powerful solutions for bigger success."
          width={1731}
          height={909}
          sizes="(max-width: 640px) calc(100vw - 24px), 416px"
          className="h-auto w-full"
          priority
        />
      </Link>
    </aside>
  );
}
