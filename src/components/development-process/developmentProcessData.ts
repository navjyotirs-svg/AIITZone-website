import type { LucideIcon } from "lucide-react";
import { Bug, Code2, Link2, PenTool, Rocket, Search, Settings } from "lucide-react";

export type ProcessStepData = {
  id: string;
  step: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  deliverables: string[];
  icon: LucideIcon;
};

export const developmentProcessSteps: ProcessStepData[] = [
  {
    id: "requirements",
    step: 1,
    title: "Requirements",
    shortDescription: "Define business model and goals",
    fullDescription:
      "We understand your business goals, users, challenges, technical requirements, budget, and expected outcomes.",
    deliverables: ["Business requirements", "User goals", "Functional scope", "Feasibility notes"],
    icon: Search,
  },
  {
    id: "strategy-planning",
    step: 2,
    title: "Strategy & Planning",
    shortDescription: "Roadmap, architecture, and wireframes",
    fullDescription:
      "We define the project roadmap, scope, architecture, milestones, user journeys, wireframes, and delivery strategy.",
    deliverables: ["Project roadmap", "Architecture plan", "Wireframes", "Delivery milestones"],
    icon: PenTool,
  },
  {
    id: "design-development",
    step: 3,
    title: "UI/UX & Development",
    shortDescription: "Design, frontend, backend, and database",
    fullDescription:
      "Our team designs the user experience and builds the frontend, backend, database, and core business functionality.",
    deliverables: ["Design system", "Responsive screens", "Frontend and backend", "Database setup"],
    icon: Code2,
  },
  {
    id: "integration",
    step: 4,
    title: "Integration",
    shortDescription: "APIs, payments, auth, and automation",
    fullDescription:
      "We securely connect APIs, payment systems, authentication, CRM tools, third-party platforms, and automation workflows.",
    deliverables: ["API connections", "Authentication", "Payment gateway", "Third-party tools"],
    icon: Link2,
  },
  {
    id: "testing-quality",
    step: 5,
    title: "Testing & QA",
    shortDescription: "Quality, security, and performance checks",
    fullDescription:
      "We perform functional, responsive, security, usability, compatibility, and performance testing across supported devices.",
    deliverables: ["QA report", "Compatibility validation", "Security checks", "Performance review"],
    icon: Bug,
  },
  {
    id: "launch-deployment",
    step: 6,
    title: "Launch & Deployment",
    shortDescription: "Production setup and release validation",
    fullDescription:
      "After final approval, we configure the production environment, deploy the solution, verify the release, and take it live.",
    deliverables: ["Production deployment", "Domain connection", "Release validation", "Launch monitoring"],
    icon: Rocket,
  },
  {
    id: "support-optimization",
    step: 7,
    title: "Support & Optimization",
    shortDescription: "Maintenance, updates, and improvements",
    fullDescription:
      "We provide maintenance, monitoring, technical support, security updates, performance improvements, and future enhancements.",
    deliverables: ["Monitoring", "Maintenance", "Security updates", "Technical assistance"],
    icon: Settings,
  },
];
