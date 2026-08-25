"use client";

import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { ThemeAwareNavjyotiLogo } from "@/components/ThemeAwareNavjyotiLogo";
import { ButtonLink } from "@/components/Buttons";
import { OptimizedLink } from "@/components/OptimizedLink";
import { useTheme } from "@/components/ThemeProvider";
import { isNavItemActive, topLevelItems } from "@/data/navigation/navigationData";
import type { TopLevelItem } from "@/data/navigation/navigationTypes";
import { MegaMenu } from "@/components/navigation/MegaMenu";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { NavigationDropdown } from "@/components/navigation/NavigationDropdown";
import { CustomerAccountControl } from "@/components/CustomerAccountControl";
import "@/components/navigation/navigation.css";
import { cn } from "@/lib/cn";

const MENU_CLOSE_DELAY = 150;
const SCROLL_COMPACT_THRESHOLD = 16;

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const clickedIdRef = useRef<string | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const openMenu = (id: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    setOpenId(id);
  };

  const closeMenu = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    clickedIdRef.current = null;
    setOpenId(null);
  };

  const closeMobileNav = () => {
    setMobileOpen(false);
  };

  const handleEnter = (id: string) => {
    clickedIdRef.current = null;
    openMenu(id);
  };

  const handleLeave = (id: string) => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (clickedIdRef.current === id) return;
    closeTimerRef.current = window.setTimeout(() => {
      setOpenId((current) => (current === id ? null : current));
    }, MENU_CLOSE_DELAY);
  };

  const handleBlur = (event: React.FocusEvent<HTMLLIElement>) => {
    const wrapper = event.currentTarget;
    window.setTimeout(() => {
      if (!wrapper.contains(document.activeElement)) closeMenu();
    }, 50);
  };

  const handleToggle = (item: TopLevelItem) => {
    if (openId === item.id) {
      closeMenu();
      document.getElementById(`${item.id}-menu-toggle`)?.focus();
    } else {
      clickedIdRef.current = item.id;
      setOpenId(item.id);
    }
  };

  // Lock body scroll and handle escape key when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const previousStyle = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus close button on open
    window.setTimeout(() => drawerCloseRef.current?.focus(), 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMobileNav();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousStyle;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  // Escape closes the open menu and returns focus to its trigger.
  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        document.getElementById(`${openId}-menu-toggle`)?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId]);

  // Arrow-key navigation inside the open panel.
  useEffect(() => {
    if (!openId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      const panel = headerRef.current?.querySelector(`#${openId}-menu`);
      if (!panel) return;
      const links = Array.from(panel.querySelectorAll<HTMLAnchorElement>("a[href]"));
      if (links.length === 0) return;
      const index = links.indexOf(document.activeElement as HTMLAnchorElement);

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        links[(index + 1) % links.length]?.focus();
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        links[(index - 1 + links.length) % links.length]?.focus();
      } else if (event.key === "Home") {
        event.preventDefault();
        links[0]?.focus();
      } else if (event.key === "End") {
        event.preventDefault();
        links[links.length - 1]?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openId]);

  // Outside clicks close the open menu.
  useEffect(() => {
    if (!openId) return;
    const onPointerDown = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [openId]);

  // Close menus on route change.
  useEffect(() => {
    closeMenu();
    setMobileOpen(false);
  }, [pathname]);

  // Compact header once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_COMPACT_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close desktop dropdowns on viewport resize below desktop breakpoint
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth < 1100) {
        closeMenu();
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Clear any pending close timer on unmount.
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={cn(
        "site-header sticky inset-x-0 top-0 z-50",
        scrolled && "site-header--compact",
      )}
    >
      <div className="site-header__container">
        {/* Mobile Hamburger Trigger (< 1100px) */}
        <button
          type="button"
          onClick={() => setMobileOpen((value) => !value)}
          className="site-header__menu-trigger"
          aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
        </button>

        {/* Brand Block (Centered on mobile, left on desktop) */}
        <div className="site-header__brand">
          <ThemeAwareNavjyotiLogo variant="header" priority />
        </div>

        {/* Desktop Navigation (Center column on desktop, hidden < 1100px) */}
        <nav className="site-header__navigation" aria-label="Primary navigation">
          <ul className="site-header__nav-list">
            {topLevelItems.map((item) => {
              const isActive = isNavItemActive(item, pathname);
              const isOpen = openId === item.id;
              const hasMenu = Boolean(item.menu);

              if (!hasMenu) {
                return (
                  <li key={item.id}>
                    <OptimizedLink
                      href={item.href}
                      className={cn("nav-link", isActive && "nav-link-active")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                      <span className="nav-underline" aria-hidden="true" />
                    </OptimizedLink>
                  </li>
                );
              }

              return (
                <li
                  key={item.id}
                  className={cn("nav-item-wrap", item.menu?.kind === "mega" && "nav-item-wrap--mega")}
                  onMouseEnter={() => handleEnter(item.id)}
                  onMouseLeave={() => handleLeave(item.id)}
                  onFocusCapture={() => handleEnter(item.id)}
                  onBlurCapture={handleBlur}
                >
                  <div className="flex items-center gap-0.5">
                    <OptimizedLink
                      href={item.href}
                      onClick={closeMenu}
                      className={cn("nav-trigger-link", isActive && "nav-trigger-link-active")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                      <span className="nav-underline" aria-hidden="true" />
                    </OptimizedLink>
                    <button
                      type="button"
                      id={`${item.id}-menu-toggle`}
                      onClick={() => handleToggle(item)}
                      className={cn("nav-trigger-chevron", isOpen && "nav-trigger-chevron-open")}
                      aria-haspopup="true"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-menu`}
                      aria-label={isOpen ? `Close ${item.label} menu` : `Open ${item.label} menu`}
                    >
                      <ChevronDown />
                    </button>
                  </div>

                  {item.menu?.kind === "mega" ? (
                    <MegaMenu
                      id={`${item.id}-menu`}
                      config={item.menu}
                      active={isOpen}
                      activeHref={pathname}
                      onClose={closeMenu}
                    />
                  ) : item.menu ? (
                    <NavigationDropdown
                      id={`${item.id}-menu`}
                      config={item.menu}
                      active={isOpen}
                      activeHref={pathname}
                      onClose={closeMenu}
                    />
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Actions (Customer access + Theme toggle + Desktop Book Demo wrapper) */}
        <div className="site-header__actions">
          <CustomerAccountControl />
          <button
            type="button"
            onClick={toggleTheme}
            className="site-header__theme-toggle"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
          </button>
          <div className="site-header__cta-wrap">
            <ButtonLink href="/book-demo" className="header-cta">
              Book Demo
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (portal: not clipped by the sticky header) */}
      {mounted && mobileOpen
        ? createPortal(
          <div className="mobile-nav-layer mobile-nav-layer--open">
            <div
              className="mobile-nav-overlay"
              onClick={closeMobileNav}
              aria-hidden="true"
            />
            <aside
              id="mobile-navigation"
              className="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
            >
              <div className="mobile-nav-drawer__header">
                <ThemeAwareNavjyotiLogo variant="mobile-header" />
                <button
                  ref={drawerCloseRef}
                  type="button"
                  className="mobile-nav-drawer__close"
                  onClick={closeMobileNav}
                  aria-label="Close navigation"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <MobileMenu onClose={closeMobileNav} />
            </aside>
          </div>,
          document.body,
        )
        : null}
    </header>
  );
}
