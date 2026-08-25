"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { OptimizedLink } from "@/components/OptimizedLink";
import { NavMenuItemRow } from "@/components/navigation/NavMenuItemRow";
import type { MegaMenuConfig } from "@/data/navigation/navigationTypes";

type MegaMenuProps = {
  id?: string;
  config: MegaMenuConfig;
  active: boolean;
  activeHref?: string;
  onClose: () => void;
};

/**
 * Generic mega menu shell driven by a {@link MegaMenuConfig}. Renders a fixed
 * featured panel beside a menu-specific content grid (group columns for
 * Services/Solutions, flat rows for Industries). Positioning is handled by the
 * wrapper rendered by the Navbar, so this component only outputs the panel.
 */
export function MegaMenu({ id, config, active, activeHref, onClose }: MegaMenuProps) {
  const { featured, groups, items, variant } = config;
  const FeaturedIcon = featured.icon ?? Sparkles;

  return (
    <div
      id={id}
      className={`nav-panel nav-panel--mega nav-panel--${variant} desktop-mega-menu ${active ? "nav-panel-active" : ""}`}
      role="region"
      aria-label={featured.heading}
    >
      <div className={`mega-menu mega-menu--${variant}`}>
        {/* Featured panel */}
        <aside className="mega-menu__featured">
          <div className="mega-menu__featured-copy">
            <div className="mega-menu__featured-icon" aria-hidden="true">
              <FeaturedIcon className="h-5 w-5" />
            </div>
            <h3>{featured.heading}</h3>
            <p className="mega-menu__featured-description">{featured.description}</p>
          </div>
          <div className="mega-menu__featured-actions">
            <OptimizedLink
              href={featured.ctaHref}
              onClick={onClose}
              className="mega-menu-featured-cta mega-menu-featured-cta--primary"
            >
              {featured.ctaLabel}
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </OptimizedLink>
            {featured.secondaryLabel && featured.secondaryHref ? (
              <OptimizedLink
                href={featured.secondaryHref}
                onClick={onClose}
                className="mega-menu-featured-cta mega-menu-featured-cta--secondary"
              >
                {featured.secondaryLabel}
              </OptimizedLink>
            ) : null}
          </div>
        </aside>

        {/* Content area (all remaining width) */}
        <div className="mega-menu__content">
          {items ? (
            /* Flat item grid (Industries, Verticals without groups) */
            <div className={`mega-menu__grid mega-menu__grid--items mega-menu__grid--${variant}`}>
              {items.map((item) => (
                <NavMenuItemRow
                  key={item.id}
                  item={item}
                  active={activeHref === item.href}
                  onNavigate={onClose}
                />
              ))}
            </div>
          ) : (
            /* Labelled group columns (Services, Solutions, Verticals, Skills, Trainer) */
            <div className={`mega-menu__grid mega-menu__grid--groups mega-menu__grid--${variant}`}>
              {(groups ?? []).map((group) => (
                <section key={group.id} className="mega-menu-group">
                  <h4 className="mega-menu-group__title">{group.title}</h4>
                  <div className="mega-menu-group__items">
                    {group.items.map((item) => (
                      <NavMenuItemRow
                        key={item.id}
                        item={item}
                        active={activeHref === item.href}
                        onNavigate={onClose}
                      />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
