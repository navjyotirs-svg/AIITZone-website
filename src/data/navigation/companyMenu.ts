import { Building2, Briefcase, ShieldCheck, Users, Workflow, Layers, HeartHandshake } from "lucide-react";
import type { DropdownMenuConfig } from "./navigationTypes";

export const companyMenu: DropdownMenuConfig = {
  kind: "dropdown",
  items: [
    {
      id: "about",
      label: "About AIITZone",
      href: "/company/about",
      description: "Learn who we are, what we build, and how we deliver.",
      icon: Building2,
    },
    {
      id: "why-choose-us",
      label: "Why Choose Us",
      href: "/company/why-choose-us",
      description: "See how our disciplined approach creates reliable outcomes.",
      icon: ShieldCheck,
    },
    {
      id: "team",
      label: "Our Team",
      href: "/company/team",
      description: "Meet the product-minded disciplines behind every project.",
      icon: Users,
    },
    {
      id: "careers",
      label: "Careers",
      href: "/company/careers",
      description: "Explore opportunities and share your profile with us.",
      icon: Briefcase,
    },
    {
      id: "development-process",
      label: "Development Process",
      href: "/company/development-process",
      description: "Understand how projects move from idea to launch.",
      icon: Workflow,
    },
    {
      id: "technology-stack",
      label: "Technology Stack",
      href: "/company/technology-stack",
      description: "Explore the technologies used across our software solutions.",
      icon: Layers,
    },
    {
      id: "mission-vision-values",
      label: "Mission, Vision & Values",
      href: "/company/mission-vision-values",
      description: "See the guiding principles that shape our work.",
      icon: HeartHandshake,
    },
  ],
};
