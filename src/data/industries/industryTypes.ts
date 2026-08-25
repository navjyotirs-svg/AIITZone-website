import type { LucideIcon } from "lucide-react";

export type IndustryNavigationItem = {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  href: string;
  icon: LucideIcon;
  heroImage: string;
  heroImageAlt: string;
  keySolutions: string[];
  category: string;
};

export type IndustryNavigationConfig = IndustryNavigationItem[];

export type IndustryPageSEO = {
  title: string;
  description: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
};
