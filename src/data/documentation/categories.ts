import type { DocumentationCategory } from "./types";

export const documentationCategories: DocumentationCategory[] = [
  {
    id: "getting-started",
    name: "Getting Started",
    iconName: "rocket",
    description: "First-time setup, accounts, roles and core platform navigation.",
  },
  {
    id: "business-software",
    name: "Business Software",
    iconName: "layers",
    description: "ERP, CRM, HRMS, inventory, billing and workflow approvals.",
  },
  {
    id: "industry-software",
    name: "Industry Software",
    iconName: "briefcase",
    description: "Restaurant, hotel, education and healthcare industry guides.",
  },
  {
    id: "ai-automation",
    name: "AI & Automation",
    iconName: "brain",
    description: "AI agents, chatbots and process workflow automation.",
  },
  {
    id: "cloud-integrations",
    name: "Cloud & Integrations",
    iconName: "cloud",
    description: "Deployment, APIs, payments, backups and security.",
  },
  {
    id: "troubleshooting",
    name: "Troubleshooting",
    iconName: "wrench",
    description: "Resolve common login, access, sync and performance issues.",
  },
];