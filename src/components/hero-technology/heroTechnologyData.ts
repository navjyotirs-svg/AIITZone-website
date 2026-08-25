import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  Cloud,
  Code2,
  Headphones,
  Rocket,
  ShieldCheck,
  Smile,
  Smartphone,
  Users,
} from "lucide-react";

export type DashboardStateId = "development" | "deployment" | "analytics" | "performance" | "security";

export type HeroServiceCard = {
  id: string;
  title: string;
  compactTitle: string;
  status: string;
  icon: LucideIcon;
  dashboard: DashboardStateId;
  className: string;
};

export type HeroDashboardState = {
  id: DashboardStateId;
  label: string;
  status: string;
  panelTitle: string;
  panelValue: string;
};

export type HeroStat = {
  label: string;
  value: string;
  countTo?: number;
  suffix?: string;
  icon: LucideIcon;
};

export const heroServiceCards: HeroServiceCard[] = [
  {
    id: "development",
    title: "Software Development",
    compactTitle: "Development",
    status: "Active",
    icon: Code2,
    dashboard: "development",
    className: "hero-tech-card-development",
  },
  {
    id: "mobile",
    title: "Mobile Applications",
    compactTitle: "Mobile Apps",
    status: "Responsive",
    icon: Smartphone,
    dashboard: "development",
    className: "hero-tech-card-mobile",
  },
  {
    id: "cloud",
    title: "Cloud Solutions",
    compactTitle: "Cloud",
    status: "Synced",
    icon: Cloud,
    dashboard: "deployment",
    className: "hero-tech-card-cloud",
  },
  {
    id: "performance",
    title: "Performance",
    compactTitle: "Performance",
    status: "Optimized",
    icon: BarChart3,
    dashboard: "performance",
    className: "hero-tech-card-performance",
  },
  {
    id: "security",
    title: "Secure & Reliable",
    compactTitle: "Secure",
    status: "Protected",
    icon: ShieldCheck,
    dashboard: "security",
    className: "hero-tech-card-security",
  },
  {
    id: "experience",
    title: "User Experience",
    compactTitle: "UX",
    status: "Refined",
    icon: Users,
    dashboard: "analytics",
    className: "hero-tech-card-experience",
  },
];

export const heroDashboardStates: HeroDashboardState[] = [
  { id: "development", label: "Development", status: "Building modules", panelTitle: "Build", panelValue: "Live" },
  { id: "deployment", label: "Cloud Deployment", status: "Syncing release", panelTitle: "Release", panelValue: "Ready" },
  { id: "analytics", label: "Analytics", status: "Monitoring growth", panelTitle: "Growth", panelValue: "+32%" },
  { id: "performance", label: "Performance", status: "Optimizing score", panelTitle: "Score", panelValue: "98%" },
  { id: "security", label: "Security Monitoring", status: "Threat checks live", panelTitle: "Threats", panelValue: "0" },
];

export const heroStats: HeroStat[] = [
  { label: "Projects Delivered", value: "250+", countTo: 250, suffix: "+", icon: Rocket },
  { label: "Happy Clients", value: "180+", countTo: 180, suffix: "+", icon: Smile },
  { label: "Years of Experience", value: "12+", countTo: 12, suffix: "+", icon: Code2 },
  { label: "Support Available", value: "24/7", icon: Headphones },
];

export const dashboardCodeLines = [
  ["const", " solution", " = ", "build", "();"],
  ["deploy", "ToCloud", "({ status: ", "\"secure\"", " });"],
  ["sync", "Workflow", "(", "\"automation\"", ");"],
  ["performance", ".", "score", " = ", "98;"],
  ["monitor", "(", "\"uptime\"", ", alerts);"],
];

export const particleIndexes = Array.from({ length: 18 }, (_, index) => index);

export const launchIcon = Rocket;
