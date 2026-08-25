import type { LucideIcon } from "lucide-react";

/**
 * A single navigation entry inside a menu (dropdown or mega-menu group).
 * Used as the single source of truth for both desktop and mobile.
 */
export type NavigationItem = {
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: LucideIcon;
};

export type NavigationGroup = {
  id: string;
  title: string;
  items: NavigationItem[];
};

export type FeaturedPanel = {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  icon?: LucideIcon;
};

export type MegaMenuConfig = {
  kind: "mega";
  /** Determines the content-grid variant: group columns (services/solutions)
   *  or flat item rows (industries). */
  variant: "services" | "industries" | "solutions";
  featured: FeaturedPanel;
  /** Rendered as labelled columns (Services, Solutions). */
  groups?: NavigationGroup[];
  /** Flat item grid layout (Industries). */
  items?: NavigationItem[];
};

export type DropdownMenuConfig = {
  kind: "dropdown";
  items: NavigationItem[];
};

export type NavMenuConfig = MegaMenuConfig | DropdownMenuConfig;

export type TopLevelItem = {
  id: string;
  label: string;
  href: string;
  /** Path prefixes that mark this item as active (e.g. "/company", "/careers"). */
  active: string[];
  /** When true only the exact href is treated as active (e.g. Home). */
  exact?: boolean;
  menu?: NavMenuConfig;
};
