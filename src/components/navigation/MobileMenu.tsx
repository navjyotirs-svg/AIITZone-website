"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";
import { CustomerAccountMobile } from "@/components/CustomerAccountControl";
import { isNavItemActive, topLevelItems } from "@/data/navigation/navigationData";
import type { NavigationItem, TopLevelItem } from "@/data/navigation/navigationTypes";
import { cn } from "@/lib/cn";

type MobileMenuProps = {
  onClose: () => void;
};

/**
 * Content of the mobile navigation drawer. Every top-level item renders either
 * a plain link or an accordion (single section open at a time) whose content is
 * derived from the same menu configs used by the desktop menus.
 */
export function MobileMenu({ onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenSection((current) => (current === id ? null : id));
  };

  return (
    <nav className="mobile-nav-drawer__content" aria-label="Mobile navigation">
      <div className="mb-4">
        <CustomerAccountMobile onClose={onClose} />
      </div>
      {topLevelItems.map((item) => {
        const isActive = isNavItemActive(item, pathname);
        if (!item.menu) {
          return (
            <OptimizedLink
              key={item.id}
              href={item.href}
              onClick={onClose}
              className={cn("mobile-nav-item", isActive && "mobile-nav-item-active")}
              aria-current={isActive ? "page" : undefined}
            >
              {item.label}
            </OptimizedLink>
          );
        }

        const isOpen = openSection === item.id;
        return (
          <div key={item.id} className="mobile-accordion">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              className={cn("mobile-accordion-trigger", isOpen && "mobile-accordion-trigger-open")}
              aria-expanded={isOpen}
              aria-controls={`mobile-${item.id}`}
            >
              <span>{item.label}</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
            {isOpen ? (
              <div id={`mobile-${item.id}`} className="mobile-accordion-content">
                <AccordionContent item={item} pathname={pathname} onClose={onClose} />
              </div>
            ) : null}
          </div>
        );
      })}
      <ButtonLink href="/book-demo" className="mobile-menu__cta" onClick={onClose}>
        Book Demo
      </ButtonLink>
    </nav>
  );
}

function AccordionContent({
  item,
  pathname,
  onClose,
}: {
  item: TopLevelItem;
  pathname: string;
  onClose: () => void;
}) {
  const menu = item.menu;
  if (!menu) return null;

  if (menu.kind === "dropdown") {
    return (
      <div className="mobile-accordion-group">
        {menu.items.map((sub) => (
          <MobileRow key={sub.id} item={sub} pathname={pathname} onClose={onClose} />
        ))}
      </div>
    );
  }

  return (
    <>
      <OptimizedLink href={item.href} onClick={onClose} className="mobile-accordion-view-all">
        {item.label} — View All
      </OptimizedLink>
      {menu.items ? (
        <div className="mobile-accordion-grid">
          {menu.items.map((sub) => (
            <MobileRow key={sub.id} item={sub} pathname={pathname} onClose={onClose} />
          ))}
        </div>
      ) : (
        (menu.groups ?? []).map((group) => (
          <div key={group.id} className="mobile-accordion-group">
            <div className="mobile-accordion-group-title">{group.title}</div>
            {group.items.map((sub) => (
              <MobileRow key={sub.id} item={sub} pathname={pathname} onClose={onClose} />
            ))}
          </div>
        ))
      )}
    </>
  );
}

function MobileRow({
  item,
  pathname,
  onClose,
}: {
  item: NavigationItem;
  pathname: string;
  onClose: () => void;
}) {
  const Icon = item.icon;
  const active = pathname === item.href;
  return (
    <OptimizedLink
      href={item.href}
      onClick={onClose}
      className={cn("mobile-accordion-link", active && "mobile-accordion-link-active")}
      aria-current={active ? "page" : undefined}
    >
      {Icon ? <Icon aria-hidden="true" /> : null}
      {item.label}
    </OptimizedLink>
  );
}
