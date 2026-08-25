"use client";

import { createContext, startTransition, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

type RouteInteractionContextValue = {
  pendingHref: string | null;
  prefetchRoute: (href: string) => void;
  startRouteFeedback: (href: string) => void;
};

const RouteInteractionContext = createContext<RouteInteractionContextValue | null>(null);
const prefetchedRoutes = new Set<string>();

const INTERNAL_LINK_SELECTOR = 'a[href^="/"]';

function getPrefetchPath(href: string) {
  if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return null;
  const [path] = href.split("#");
  return path || "/";
}

function shouldLimitPrefetch() {
  if (typeof navigator === "undefined" || !("connection" in navigator)) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection) return false;
  if (connection.saveData) return true;
  const type = connection.effectiveType ?? "";
  return type === "2g" || type === "slow-2g";
}

let viewportObserver: IntersectionObserver | null = null;

function getViewportObserver(handler: (link: HTMLAnchorElement) => void) {
  if (viewportObserver) return viewportObserver;
  viewportObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || !(entry.target instanceof HTMLAnchorElement)) continue;
        handler(entry.target);
        viewportObserver?.unobserve(entry.target);
      }
    },
    { rootMargin: "40% 0px 40% 0px", threshold: 0 },
  );
  return viewportObserver;
}

export function RouteInteractionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [pendingHref, setPendingHref] = useState<string | null>(null);
  const prefetchRef = useRef<((path: string) => void) | null>(null);

  const prefetchRoute = useCallback(
    (href: string) => {
      const path = getPrefetchPath(href);
      if (!path || prefetchedRoutes.has(path) || shouldLimitPrefetch()) return;

      prefetchedRoutes.add(path);
      router.prefetch(path);
    },
    [router],
  );

  prefetchRef.current = prefetchRoute;

  const startRouteFeedback = useCallback(
    (href: string) => {
      const path = getPrefetchPath(href);
      if (!path || path === pathname) return;

      startTransition(() => setPendingHref(path));
      prefetchRoute(path);
    },
    [pathname, prefetchRoute],
  );

  useEffect(() => {
    startTransition(() => setPendingHref(null));
  }, [pathname]);

  // Rescan internal links on every route change and prefetch as they approach
  // the viewport. Uses a single shared observer, gated on connectivity/saveData.
  useEffect(() => {
    if (shouldLimitPrefetch()) return;

    const observer = getViewportObserver((link) => {
      const href = link.getAttribute("href");
      if (href) prefetchRef.current?.(href);
    });

    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(INTERNAL_LINK_SELECTOR));
    for (const link of links) {
      const path = getPrefetchPath(link.getAttribute("href") ?? "");
      if (path && !prefetchedRoutes.has(path)) {
        observer.observe(link);
      }
    }

    return () => {
      for (const link of links) observer.unobserve(link);
    };
  }, [pathname]);

  // Conservative idle prefetch of the highest-value entry pages.
  useEffect(() => {
    if (shouldLimitPrefetch()) return;
    const idle = window.requestIdleCallback ?? ((callback: IdleRequestCallback) => window.setTimeout(() => callback({ didTimeout: false, timeRemaining: () => 0 }), 1200));
    const cancelIdle = window.cancelIdleCallback ?? window.clearTimeout;

    const idleId = idle(() => {
      prefetchRoute("/services");
      prefetchRoute("/contact-us");
    });

    return () => cancelIdle(idleId);
  }, [prefetchRoute]);

  const value = useMemo(
    () => ({ pendingHref, prefetchRoute, startRouteFeedback }),
    [pendingHref, prefetchRoute, startRouteFeedback],
  );

  return (
    <RouteInteractionContext.Provider value={value}>
      {children}
      <div className={`route-feedback ${pendingHref ? "route-feedback-active" : ""}`} aria-hidden="true" />
    </RouteInteractionContext.Provider>
  );
}

export function useRouteInteraction() {
  const context = useContext(RouteInteractionContext);
  if (!context) {
    return {
      pendingHref: null,
      prefetchRoute: () => undefined,
      startRouteFeedback: () => undefined,
    };
  }

  return context;
}