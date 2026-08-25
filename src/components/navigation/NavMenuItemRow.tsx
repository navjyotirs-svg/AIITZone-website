"use client";

import { OptimizedLink } from "@/components/OptimizedLink";
import type { NavigationItem } from "@/data/navigation/navigationTypes";
import { cn } from "@/lib/cn";

type NavMenuItemRowProps = {
  item: NavigationItem;
  active?: boolean;
  onNavigate?: () => void;
};

/** Shared row used by desktop mega menus and dropdowns. */
export function NavMenuItemRow({ item, active, onNavigate }: NavMenuItemRowProps) {
  const Icon = item.icon;
  return (
    <OptimizedLink
      href={item.href}
      onClick={onNavigate}
      className={cn("mega-menu-item", active && "mega-menu-item-active")}
      aria-current={active ? "page" : undefined}
    >
      {Icon ? (
        <span className="mega-menu-item__icon" aria-hidden="true">
          <Icon />
        </span>
      ) : null}
      <span className="mega-menu-item__content">
        <span className="mega-menu-item__title">{item.label}</span>
        {item.description ? (
          <span className="mega-menu-item__description">{item.description}</span>
        ) : null}
      </span>
    </OptimizedLink>
  );
}
