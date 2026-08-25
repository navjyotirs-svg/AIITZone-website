"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useRouteInteraction } from "@/components/RouteInteractionProvider";

type OptimizedLinkProps = Omit<ComponentProps<typeof Link>, "href" | "prefetch"> & {
  href: string;
  prefetch?: boolean;
};

function normalizePath(href: string) {
  return href.split("#")[0] || "/";
}

export function OptimizedLink({
  href,
  className,
  onClick,
  onFocus,
  onMouseEnter,
  onPointerDown,
  onTouchStart,
  prefetch = false,
  ...props
}: OptimizedLinkProps) {
  const pathname = usePathname();
  const { pendingHref, prefetchRoute, startRouteFeedback } = useRouteInteraction();
  const routePath = normalizePath(href);
  const isInternal = href.startsWith("/");
  const isCurrentRoute = routePath === pathname;
  const isPending = pendingHref === routePath;

  const handleIntent = () => {
    if (isInternal) prefetchRoute(href);
  };

  return (
    <Link
      href={href}
      prefetch={prefetch}
      data-active={isCurrentRoute || undefined}
      data-pending={isPending || undefined}
      className={cn("optimized-link", isPending && "route-link-pending", className)}
      onMouseEnter={(event) => {
        handleIntent();
        onMouseEnter?.(event);
      }}
      onFocus={(event) => {
        handleIntent();
        onFocus?.(event);
      }}
      onTouchStart={(event) => {
        handleIntent();
        onTouchStart?.(event);
      }}
      onPointerDown={(event) => {
        if (isInternal) startRouteFeedback(href);
        onPointerDown?.(event);
      }}
      onClick={(event) => {
        if (isInternal) startRouteFeedback(href);
        onClick?.(event);
      }}
      {...props}
    />
  );
}
