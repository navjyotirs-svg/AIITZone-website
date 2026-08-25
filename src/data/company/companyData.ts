import {
  Code2,
  Palette,
  ShieldCheck,
  Workflow,
  Cloud,
  Headset,
  Lock,
  Sparkles,
  Users,
  CheckCircle2,
  Brain,
  Database,
  Smartphone,
  Terminal,
  Globe,
  Award,
  Heart,
  TrendingUp,
  Zap,
  Search,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface CompanyStat {
  value: string;
  label: string;
  subtext: string;
  icon: LucideIcon;
}

export const companyStats: CompanyStat[] = [
  {
    value: "10+",
    label: "Industries Served",
    subtext: "Restaurants, schools, hospitals, retail, startups, and more.",
    icon: Globe,
  },
  {
    value: "50+",
    label: "Solutions Delivered",
    subtext: "Custom software, websites, dashboards, and automation tools.",
    icon: Code2,
  },
  {
    value: "100%",
    label: "Client Commitment",
    subtext: "We treat every project like our own — from start to success.",
    icon: Users,
  },
  {
    value: "On-Time, Every Time",
    label: "Delivery You Can Count On",
    subtext: "Disciplined execution and transparent communication at every step.",
    icon: CheckCircle2,
  },
];

export interface TeamDiscipline {
  id: string;
  title: string;
  icon: LucideIcon;
  description: string;
  capabilities: string[];
}

export const teamDisciplines: TeamDiscipline[] = [
  {
    id: "engineering",
    title: "Engineering",
    icon: Code2,
    description: "Architecting resilient, high-performance software systems.",
    capabilities: [
      "Backend & API Development",
      "Web & Mobile Applications",
      "System Integrations & Automation",
      "Performance & Scalability Tuning",
    ],
  },
  {
    id: "design",
    title: "UI/UX Design",
    icon: Palette,
    description: "Crafting intuitive, accessible, and elegant user experiences.",
    capabilities: [
      "User Research & Journey Mapping",
      "Information Architecture",
      "Interface & Visual Design",
      "Interactive Prototyping & Design Systems",
    ],
  },
  {
    id: "qa",
    title: "Quality Assurance",
    icon: ShieldCheck,
    description: "Validating software stability, security, and performance standards.",
    capabilities: [
      "Comprehensive Test Planning",
      "Manual & Exploratory Testing",
      "Automated Testing Suites",
      "Security & Load Validation",
    ],
  },
  {
    id: "delivery",
    title: "Project Delivery",
    icon: Workflow,
    description: "Ensuring transparent timelines, milestone clarity, and smooth launches.",
    capabilities: [
      "Agile Project Coordination",
      "Scope & Milestone Management",
      "Stakeholder Communication",
      "Deployment & Handover Strategy",
    ],
  },
  {
    id: "devops",
    title: "DevOps & Cloud",
    icon: Cloud,
    description: "Building automated CI/CD pipelines and cloud infrastructure.",
    capabilities: [
      "Cloud Infrastructure Setup",
      "CI/CD Automation Pipelines",
      "Environment Monitoring & Alerts",
      "Database Backup & Security Hardening",
    ],
  },
  {
    id: "support",
    title: "Support & Maintenance",
    icon: Headset,
    description: "Providing long-term technical reliability, updates, and assistance.",
    capabilities: [
      "SLA Technical Assistance",
      "System Maintenance & Patching",
      "Feature Enhancements",
      "Team Training & Documentation",
    ],
  },
];

export interface TeamPrinciple {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const teamPrinciples: TeamPrinciple[] = [
  {
    title: "Ownership",
    description: "We take full ownership, deliver on promises, and treat every project like our own.",
    icon: ShieldCheck,
  },
  {
    title: "Quality First",
    description: "We follow disciplined engineering processes to build secure, reliable, and scalable solutions.",
    icon: Award,
  },
  {
    title: "Clear Communication",
    description: "We stay transparent, keep communication clear, and set the right expectations at every stage.",
    icon: Zap,
  },
  {
    title: "Continuous Improvement",
    description: "We learn, adapt, and improve — for our clients, our products, and our team.",
    icon: TrendingUp,
  },
  {
    title: "One Team",
    description: "Designers, developers, testers, and consultants — we work together as one unified team.",
    icon: Users,
  },
];

export interface CareerRole {
  id: string;
  title: string;
  department: string;
  type: string;
  arrangement: string;
  location: string;
  summary: string;
  skills: string[];
}

export const careerRoles: CareerRole[] = [
  {
    id: "full-stack-dev",
    title: "Senior Full Stack Developer",
    department: "Engineering",
    type: "Full-time",
    arrangement: "Remote / Hybrid",
    location: "Gurugram, India",
    summary: "Build robust web applications and scalable APIs using Next.js, React, Node.js, and modern databases.",
    skills: ["TypeScript", "Next.js", "Node.js", "PostgreSQL", "REST/GraphQL APIs"],
  },
  {
    id: "ui-ux-designer",
    title: "UI/UX Designer",
    department: "Design",
    type: "Full-time",
    arrangement: "Remote / Hybrid",
    location: "Gurugram, India",
    summary: "Design intuitive interfaces, responsive web apps, and design systems for enterprise clients.",
    skills: ["Figma", "User Research", "Wireframing", "Design Systems", "Prototyping"],
  },
  {
    id: "qa-automation",
    title: "QA Automation Engineer",
    department: "Quality Assurance",
    type: "Full-time",
    arrangement: "Remote / Hybrid",
    location: "Gurugram, India",
    summary: "Design and implement end-to-end automated test suites for web applications and APIs.",
    skills: ["Playwright", "Cypress", "API Testing", "Jest", "CI/CD Integration"],
  },
  {
    id: "business-analyst",
    title: "IT Business Analyst",
    department: "Operations",
    type: "Full-time",
    arrangement: "Remote / Hybrid",
    location: "Gurugram, India",
    summary: "Bridge client requirements with technical scope to define functional specifications and workflows.",
    skills: ["Requirement Gathering", "Process Mapping", "UAT", "Agile User Stories", "Client Comm"],
  },
];

export interface CareerBenefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const careerBenefits: CareerBenefit[] = [
  {
    title: "Learn & Grow",
    description: "Work on real-world enterprise projects and continuously level up your tech skills.",
    icon: Sparkles,
  },
  {
    title: "Great Culture",
    description: "Collaborative, respectful, open-door team environment that values every voice.",
    icon: Heart,
  },
  {
    title: "Make an Impact",
    description: "Build software that powers digital transformation for real businesses every day.",
    icon: Zap,
  },
  {
    title: "Work-Life Balance",
    description: "Flexible work arrangements that respect your time, health, and wellbeing.",
    icon: ShieldCheck,
  },
  {
    title: "Practical Projects",
    description: "Work with modern tech stacks: React, Next.js, AI tools, Node.js, and cloud platforms.",
    icon: Code2,
  },
  {
    title: "Ownership & Growth",
    description: "Take ownership of features and project components with mentorship and clear growth paths.",
    icon: TrendingUp,
  },
];

export interface ProcessPhase {
  number: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  deliverables: string[];
  activityType: string;
}

export const processPhases: ProcessPhase[] = [
  {
    number: "01",
    title: "Requirements",
    icon: Search,
    summary: "We understand business goals, users, workflows, constraints, integrations, and success criteria.",
    deliverables: ["Requirement Specification", "Workflow Mapping", "Feasibility Assessment"],
    activityType: "Discovery & Analysis",
  },
  {
    number: "02",
    title: "Planning",
    icon: Workflow,
    summary: "We define scope, milestones, dependencies, technical architecture, and delivery responsibilities.",
    deliverables: ["Project Roadmap", "Milestone Schedule", "Risk Management Plan"],
    activityType: "Strategy & Architecture",
  },
  {
    number: "03",
    title: "UX and Architecture",
    icon: Palette,
    summary: "We create user journeys, responsive interface wireframes, data models, and API blueprints.",
    deliverables: ["Figma Prototypes", "Database Schema", "API Contracts"],
    activityType: "Design & Prototyping",
  },
  {
    number: "04",
    title: "Development",
    icon: Code2,
    summary: "We build frontend, backend, database models, and administrative workflows in iterative sprints.",
    deliverables: ["Clean Source Code", "Sprint Demos", "Modular Components"],
    activityType: "Engineering & Build",
  },
  {
    number: "05",
    title: "Integration",
    icon: Zap,
    summary: "We connect payment gateways, SMS/WhatsApp APIs, CRMs, ERPs, and third-party web services.",
    deliverables: ["API Gateways", "Third-Party Connectors", "Webhooks Setup"],
    activityType: "Connectivity & APIs",
  },
  {
    number: "06",
    title: "Testing",
    icon: ShieldCheck,
    summary: "We validate functionality, cross-browser responsiveness, security hardening, and speed performance.",
    deliverables: ["QA Reports", "Security Audits", "UAT Sign-off"],
    activityType: "Validation & QA",
  },
  {
    number: "07",
    title: "Launch",
    icon: Cloud,
    summary: "We deploy code, configure production environments/DNS, migrate data, and complete release checks.",
    deliverables: ["Production Deployment", "SSL & Domain Config", "Handover Documentation"],
    activityType: "Deployment & Go-Live",
  },
  {
    number: "08",
    title: "Support & Optimisation",
    icon: Headset,
    summary: "We monitor uptime, apply security updates, train staff, and continuously optimize software performance.",
    deliverables: ["SLA Technical Support", "System Backups", "Feature Updates"],
    activityType: "Maintenance & Growth",
  },
];

export interface TechStackCategory {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  technologies: {
    name: string;
    useCase: string;
    tag: string;
  }[];
}

export const techStackCategories: TechStackCategory[] = [
  {
    id: "frontend",
    name: "Frontend",
    icon: Code2,
    description: "Modern web user interfaces engineered for lightning speed, SEO, and accessibility.",
    technologies: [
      { name: "React 19", useCase: "Component-driven interactive UI development", tag: "Core UI" },
      { name: "Next.js 15", useCase: "App Router, SSR, SSG, and optimized page loads", tag: "Framework" },
      { name: "TypeScript", useCase: "Strict type safety and robust developer tooling", tag: "Language" },
      { name: "Tailwind CSS", useCase: "Custom utility styling and responsive design systems", tag: "Styling" },
      { name: "GSAP & Framer Motion", useCase: "Smooth micro-animations and scroll-reveal interactions", tag: "Animation" },
    ],
  },
  {
    id: "backend",
    name: "Backend",
    icon: Terminal,
    description: "Secure, scalable server architectures and REST/GraphQL APIs.",
    technologies: [
      { name: "Node.js", useCase: "High-concurrency asynchronous runtime", tag: "Runtime" },
      { name: "Express / NestJS", useCase: "Modular microservices & API routing", tag: "API Framework" },
      { name: "Python / FastAPI", useCase: "AI model integration & data processing APIs", tag: "Services" },
      { name: "REST & GraphQL", useCase: "Standardized data serialization and endpoints", tag: "Protocol" },
    ],
  },
  {
    id: "mobile",
    name: "Mobile",
    icon: Smartphone,
    description: "Cross-platform mobile apps delivering native performance on iOS and Android.",
    technologies: [
      { name: "React Native", useCase: "Cross-platform iOS and Android mobile app build", tag: "Mobile Core" },
      { name: "Flutter", useCase: "High-fidelity custom canvas UI mobile applications", tag: "UI Framework" },
      { name: "Progressive Web Apps (PWA)", useCase: "Installable web apps with offline cache support", tag: "Web Mobile" },
    ],
  },
  {
    id: "databases",
    name: "Databases",
    icon: Database,
    description: "High-performance relational, document, and cache data stores.",
    technologies: [
      { name: "PostgreSQL", useCase: "ACID-compliant relational database for core business data", tag: "Relational DB" },
      { name: "MongoDB", useCase: "Document-store database for flexible JSON schemas", tag: "NoSQL DB" },
      { name: "Redis", useCase: "In-memory caching, session storage, and rate limiting", tag: "In-Memory Cache" },
      { name: "Prisma ORM", useCase: "Type-safe database queries and migrations", tag: "ORM" },
    ],
  },
  {
    id: "cloud",
    name: "Cloud & DevOps",
    icon: Cloud,
    description: "Resilient cloud infrastructure, containerization, and continuous deployment.",
    technologies: [
      { name: "Amazon Web Services (AWS)", useCase: "EC2, S3, RDS, Lambda, and CloudFront hosting", tag: "Cloud Infrastructure" },
      { name: "Docker", useCase: "Containerized application packaging and environment consistency", tag: "Containerization" },
      { name: "Vercel & Nginx", useCase: "Edge deployment and high-performance reverse proxies", tag: "Deployment" },
      { name: "GitHub Actions", useCase: "Automated CI/CD build, test, and release pipelines", tag: "Automation" },
    ],
  },
  {
    id: "ai",
    name: "AI & Automation",
    icon: Brain,
    description: "Practical artificial intelligence, smart chatbots, and workflow automation.",
    technologies: [
      { name: "OpenAI API & Claude LLMs", useCase: "Generative AI assistants, NLP, and document summary", tag: "Gen AI" },
      { name: "LangChain", useCase: "RAG knowledge base integration and AI agent workflows", tag: "AI Framework" },
      { name: "Automation Webhooks", useCase: "Event-driven workflow triggers between business tools", tag: "Integration" },
    ],
  },
  {
    id: "security",
    name: "Security & Testing",
    icon: Lock,
    description: "Enterprise security standards, role-based access control, and automated QA.",
    technologies: [
      { name: "OAuth 2.0 & JWT", useCase: "Secure user authentication and token authorization", tag: "Auth Security" },
      { name: "Playwright & Jest", useCase: "End-to-end testing and automated unit test suites", tag: "Testing" },
      { name: "SSL & Rate Limiting", useCase: "Data encryption in transit and DDoS protection", tag: "Hardening" },
    ],
  },
];

export interface CoreValue {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const coreValues: CoreValue[] = [
  {
    title: "Integrity",
    description: "We communicate honestly, set clear expectations, and operate with complete transparency in every engagement.",
    icon: ShieldCheck,
  },
  {
    title: "Ownership",
    description: "We take personal responsibility for deliverables, project success, and post-launch stability.",
    icon: CheckCircle2,
  },
  {
    title: "Quality First",
    description: "We follow disciplined engineering, thorough QA testing, and clean architecture standards on every line of code.",
    icon: Award,
  },
  {
    title: "Customer Focus",
    description: "We design software around your actual business operations, user adoption, and long-term business goals.",
    icon: Users,
  },
  {
    title: "Innovation with Purpose",
    description: "We adopt modern technology, AI, and automation where it solves real problems — not just to follow trends.",
    icon: Sparkles,
  },
  {
    title: "Clear Communication",
    description: "We provide regular updates, documented milestone progress, and straightforward project reporting.",
    icon: Zap,
  },
  {
    title: "Continuous Improvement",
    description: "We constantly refine our skills, development methodologies, and user experiences.",
    icon: TrendingUp,
  },
  {
    title: "Long-Term Partnership",
    description: "Our commitment extends beyond launch with ongoing technical assistance, security updates, and enhancements.",
    icon: Headset,
  },
];
