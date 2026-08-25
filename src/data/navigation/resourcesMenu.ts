import {
  BookOpen,
  FolderOpen,
  HelpCircle,
  LifeBuoy,
  Newspaper,
  PhoneCall,
  Tag,
  Workflow,
} from "lucide-react";
import type { DropdownMenuConfig } from "./navigationTypes";

export const resourcesMenu: DropdownMenuConfig = {
  kind: "dropdown",
  items: [
    {
      id: "case-studies",
      label: "Case Studies",
      href: "/resources/case-studies",
      description: "Business challenges and the solutions we delivered.",
      icon: FolderOpen,
    },
    {
      id: "process",
      label: "Development Process",
      href: "/company/process",
      description: "Understand how delivery, review, and launch works.",
      icon: Workflow,
    },
    {
      id: "help",
      label: "Documentation / Help Centre",
      href: "/resources/documentation",
      description: "Getting started guides and how-to documentation.",
      icon: BookOpen,
    },
    {
      id: "faqs",
      label: "FAQs",
      href: "/resources/faqs",
      description: "Answers on process, pricing, AI, and support.",
      icon: HelpCircle,
    },
    {
      id: "blog",
      label: "Blog and Insights",
      href: "/resources/blog",
      description: "Practical articles on software, ERP, AI, and growth.",
      icon: Newspaper,
    },
    {
      id: "pricing",
      label: "Pricing and Engagement Models",
      href: "/resources/pricing",
      description: "How projects are estimated, quoted, and engaged.",
      icon: Tag,
    },
    {
      id: "support",
      label: "Support",
      href: "/resources/support",
      description: "Report issues, get help, and request feature improvements.",
      icon: LifeBuoy,
    },
    {
      id: "consultation",
      label: "Request a Consultation",
      href: "/contact",
      description: "Talk to our team about your project requirements.",
      icon: PhoneCall,
    },
  ],
};
