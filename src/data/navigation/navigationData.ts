import { LayoutGrid } from "lucide-react";
import { companyMenu } from "./companyMenu";
import { servicesMenu } from "./servicesMenu";
import { solutionsMenu } from "./solutionsMenu";
import { resourcesMenu } from "./resourcesMenu";
import { industryNavigation } from "@/data/industries/industryNavigation";
import type { MegaMenuConfig, NavigationItem, TopLevelItem } from "./navigationTypes";

/** Industries mega menu built from the shared industry navigation data. */
export const industriesMenuConfig: MegaMenuConfig = {
  kind: "mega",
  variant: "industries",
  featured: {
    heading: "Technology designed for your industry",
    description:
      "Explore software, automation, and digital platforms built around the workflows and operational challenges of your sector.",
    ctaLabel: "Explore All Industries",
    ctaHref: "/industries",
    secondaryLabel: "Book a Demo",
    secondaryHref: "/book-demo",
    icon: LayoutGrid,
  },
  items: industryNavigation.map<NavigationItem>((industry) => ({
    id: industry.id,
    label: industry.title,
    href: industry.href,
    description: industry.tagline,
    icon: industry.icon,
  })),
};

/**
 * Single source of truth for the top-level navigation. Desktop menu, mobile
 * accordions, active states, and footer links all derive from this list.
 */
export const topLevelItems: TopLevelItem[] = [
  { id: "home", label: "Home", href: "/", active: ["/"], exact: true },
  { id: "services", label: "Services", href: "/services", active: ["/services"], menu: servicesMenu },
  { id: "solutions", label: "Solutions", href: "/solutions", active: ["/solutions"], menu: solutionsMenu },
  { id: "industries", label: "Industries", href: "/industries", active: ["/industries"], menu: industriesMenuConfig },
  { id: "company", label: "Company", href: "/company", active: ["/company"], menu: companyMenu },
  { id: "resources", label: "Resources", href: "/resources", active: ["/resources"], menu: resourcesMenu },
];

/** Returns true when a top-level item represents the current route. */
export function isNavItemActive(item: TopLevelItem, pathname: string): boolean {
  if (item.exact) return pathname === item.href;
  return item.active.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Flatten a top-level item's menu into a list of child links. */
export function getMenuLinks(item: TopLevelItem): NavigationItem[] {
  const menu = item.menu;
  if (!menu) return [];
  if (menu.kind === "dropdown") return menu.items;
  return menu.items ?? (menu.groups ?? []).flatMap((group) => group.items);
}
