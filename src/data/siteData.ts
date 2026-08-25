import {
  Building2,
  ChartNoAxesCombined,
  CheckCircle2,
  Cloud,
  Code2,
  GraduationCap,
  HeartPulse,
  Hotel,
  Megaphone,
  PackageCheck,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Users,
  Utensils,
  Warehouse,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  industryImageAssets,
  productImageAssets,
  serviceImageAssets,
} from "@/data/imageAssets";

export const company = {
  name: "Navjyoti Global Solutions Pvt. Ltd.",
  shortName: "AIITZone",
  location: "Gurugram, Haryana, India",
  phone: "+91 84485 55350",
  email: "future.navjyoti@gmail.com",
  whatsapp: "918448555350",
  mission: "Helping businesses digitally transform with modern software solutions.",
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about-us" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Products", href: "/products" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact-us" },
];

export const stats = [
  { value: "220+", label: "Projects delivered" },
  { value: "95+", label: "Active clients" },
  { value: "18", label: "Industries served" },
  { value: "7+", label: "Years building software" },
];

export const differentiators = [
  {
    icon: ShieldCheck,
    title: "Enterprise discipline for growing teams",
    description:
      "Structured discovery, clean architecture, documentation, testing, and deployment readiness from the first sprint.",
  },
  {
    icon: Sparkles,
    title: "AI-ready digital transformation",
    description:
      "Modern applications with automation, analytics, CRM workflows, and AI-assisted operations where they create measurable value.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Lead and revenue focused",
    description:
      "Websites and software are designed around conversion, operational clarity, and lower manual effort.",
  },
];

export type RichCard = {
  title: string;
  slug: string;
  image?: string;
  alt?: string;
  icon?: LucideIcon;
  description: string;
  features: string[];
  childLinks?: { label: string; href: string }[];
  ctaHref?: string;
  ctaLabel?: string;
};

const serviceCopy: Record<string, Pick<RichCard, "icon" | "description" | "features">> = {
  "website-development": {
    icon: Code2,
    description:
      "High-performance corporate websites, landing pages, and conversion journeys built for speed, SEO, and trust.",
    features: ["Next.js architecture", "SEO schema", "Lead forms", "Analytics-ready"],
  },
  "ecommerce-development": {
    icon: ShoppingCart,
    description:
      "Secure ecommerce platforms with product catalogues, checkout flows, inventory hooks, and campaign landing pages.",
    features: ["Catalog design", "Payment flow", "Order management", "CRM integrations"],
  },
  "restaurant-software": {
    icon: Utensils,
    description:
      "Restaurant POS, billing, menu, kitchen, inventory, and reporting software for faster table and takeaway operations.",
    features: ["POS billing", "Kitchen orders", "Menu control", "Daily reports"],
  },
  "hotel-management-software": {
    icon: Hotel,
    description:
      "Hotel management systems for reservations, room status, billing, guest profiles, and team coordination.",
    features: ["Booking engine", "Room status", "Guest CRM", "Billing"],
  },
  "school-erp": {
    icon: GraduationCap,
    description:
      "School ERP for admissions, attendance, fee collection, academics, transport, parent communication, and reporting.",
    features: ["Admissions", "Fees", "Attendance", "Parent portal"],
  },
  "college-erp": {
    icon: GraduationCap,
    description:
      "College ERP platforms for departments, semester workflows, exams, student records, and finance operations.",
    features: ["Student records", "Exams", "Departments", "Accounts"],
  },
  "university-erp": {
    icon: GraduationCap,
    description:
      "University-scale ERP for multi-campus governance, admissions, academic workflows, approvals, and analytics.",
    features: ["Multi-campus", "Approvals", "Analytics", "Role access"],
  },
  "hospital-management-system": {
    icon: HeartPulse,
    description:
      "Hospital management systems covering OPD, IPD, doctors, pharmacy, laboratory, billing, and patient records.",
    features: ["OPD/IPD", "Pharmacy", "Lab reports", "Patient records"],
  },
  "clinic-management": {
    icon: HeartPulse,
    description:
      "Clinic software for appointments, prescriptions, patient history, billing, reminders, and doctor schedules.",
    features: ["Appointments", "EMR", "Prescriptions", "Follow-ups"],
  },
  "crm-development": {
    icon: Users,
    description:
      "Custom CRM systems that help sales, support, and operations teams manage leads, pipelines, tasks, and follow-ups.",
    features: ["Lead pipeline", "Tasks", "Reports", "Automation"],
  },
  "erp-development": {
    icon: Building2,
    description:
      "Custom ERP platforms that connect finance, inventory, HR, sales, operations, approvals, and management reporting.",
    features: ["Modules", "Approvals", "Dashboards", "Integrations"],
  },
  hrms: {
    icon: Users,
    description:
      "HRMS software for employee records, attendance, leave, payroll handoff, policies, and performance reviews.",
    features: ["Employee data", "Attendance", "Leave", "Performance"],
  },
  "payroll-software": {
    icon: ChartNoAxesCombined,
    description:
      "Payroll systems for salary processing, deductions, compliance reports, payslips, and approval workflows.",
    features: ["Payslips", "Deductions", "Compliance", "Approvals"],
  },
  "billing-software": {
    icon: CheckCircle2,
    description:
      "Fast billing and invoicing software with GST-ready records, customer history, payments, and sales reports.",
    features: ["Invoices", "Payments", "GST records", "Reports"],
  },
  "inventory-software": {
    icon: PackageCheck,
    description:
      "Inventory systems for stock movement, purchase, reorder levels, barcode workflows, and profitability visibility.",
    features: ["Stock ledger", "Purchase", "Barcode", "Reorder alerts"],
  },
  "warehouse-management": {
    icon: Warehouse,
    description:
      "Warehouse management tools for receiving, picking, dispatch, bin tracking, stock audits, and logistics visibility.",
    features: ["Bins", "Picking", "Dispatch", "Audits"],
  },
  "pos-software": {
    icon: Store,
    description:
      "POS systems for retail and restaurant counters with billing, discounts, taxes, staff roles, and daily closing.",
    features: ["Fast checkout", "Offers", "Tax rules", "Cash closing"],
  },
  "mobile-app-development": {
    icon: Smartphone,
    description:
      "Mobile apps for customers, staff, field teams, and operations with polished UX and secure APIs.",
    features: ["iOS/Android", "APIs", "Push alerts", "App analytics"],
  },
  "android-apps": {
    icon: Smartphone,
    description:
      "Android applications built for performance, offline-ready workflows, and business process automation.",
    features: ["Native-feel UI", "Offline states", "Secure login", "Release support"],
  },
  "ios-apps": {
    icon: Smartphone,
    description:
      "iOS apps with elegant interfaces, stable performance, secure data flows, and App Store deployment guidance.",
    features: ["Swift-ready UX", "Secure APIs", "Testing", "Deployment"],
  },
  "desktop-applications": {
    icon: Code2,
    description:
      "Desktop applications for back-office teams, internal operations, reporting, and specialized business workflows.",
    features: ["Windows apps", "Role access", "Reports", "Device workflows"],
  },
  "cloud-solutions": {
    icon: Cloud,
    description:
      "Cloud-ready deployment, hosting, backups, monitoring, and scalable infrastructure for business applications.",
    features: ["Hosting", "Backups", "Monitoring", "Scaling"],
  },
  "ai-solutions": {
    icon: Sparkles,
    description:
      "AI solutions for support, search, document workflows, reporting, recommendations, and internal productivity.",
    features: ["AI chat", "Insights", "Automation", "Knowledge search"],
  },
  automation: {
    icon: Workflow,
    description:
      "Automation workflows that reduce repetitive manual work across sales, operations, HR, finance, and support.",
    features: ["Workflow design", "Triggers", "Approvals", "Notifications"],
  },
  "digital-marketing": {
    icon: Megaphone,
    description:
      "Digital marketing systems and campaigns built around search visibility, conversion, and measurable lead growth.",
    features: ["Campaigns", "Analytics", "Funnels", "Reporting"],
  },
  seo: {
    icon: ChartNoAxesCombined,
    description:
      "Technical SEO, local SEO, content strategy, schema, and performance improvements for higher qualified traffic.",
    features: ["Technical SEO", "Local SEO", "Schema", "Content plan"],
  },
  "ui-ux-design": {
    icon: Sparkles,
    description:
      "Premium UI/UX design for websites, dashboards, mobile apps, and internal business tools.",
    features: ["Wireframes", "Design systems", "Dashboards", "Prototypes"],
  },
  "software-maintenance": {
    icon: ShieldCheck,
    description:
      "Ongoing maintenance for security updates, bug fixes, enhancements, monitoring, and performance tuning.",
    features: ["Updates", "Monitoring", "Bug fixes", "Enhancements"],
  },
  "custom-software-development": {
    icon: Code2,
    description:
      "Bespoke software built around your processes, data, users, integrations, and growth plans.",
    features: ["Discovery", "Architecture", "Development", "Support"],
  },
};

export const services: RichCard[] = serviceImageAssets.map((asset) => ({
  ...asset,
  ...(serviceCopy[asset.slug] ?? serviceCopy["custom-software-development"]),
}));

export const industries: RichCard[] = industryImageAssets.map((asset) => ({
  ...asset,
  icon: Building2,
  description: `${asset.title} businesses get tailored software modules, reporting, automation, and digital experiences designed around daily operations and lead growth.`,
  features: ["Operations dashboard", "CRM and follow-ups", "Billing workflows", "Role-based reporting"],
}));

export const products: RichCard[] = productImageAssets.map((asset) => ({
  ...asset,
  icon: PackageCheck,
  description: `${asset.title} is packaged for fast implementation, clear pricing, essential modules, and optional customization for your business process.`,
  features: ["Core modules", "Admin dashboard", "Reports", "Demo available"],
}));

export const landingServices: RichCard[] = [
  {
    title: "Web & Digital Experience",
    slug: "web-digital-experience",
    image: "/images/website-development-premium.webp",
    alt: "Professional software team reviewing websites and digital interfaces",
    icon: Code2,
    description:
      "High-performance websites, web applications and conversion journeys designed for speed, accessibility, SEO and business growth.",
    features: ["Corporate websites", "Web applications", "Landing pages", "Next.js architecture", "Lead forms", "Analytics integration"],
    childLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Web Application Development", href: "/services/web-application-development" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
    ctaHref: "/services/website-development",
    ctaLabel: "Explore Web Solutions",
  },
  {
    title: "E-Commerce Solutions",
    slug: "ecommerce-solutions",
    image: "/images/ecommerce-development-premium.webp",
    alt: "Order, fulfilment, payments and inventory dashboard",
    icon: ShoppingCart,
    description:
      "Secure online commerce platforms with catalogues, checkout, payments, inventory integrations, CRM and order workflows.",
    features: ["Product catalogue", "Payment integration", "Order management", "Inventory sync", "CRM integration", "Campaign landing pages"],
    ctaHref: "/services/ecommerce-development",
    ctaLabel: "Explore E-Commerce",
  },
  {
    title: "Business Software & ERP",
    slug: "business-software-erp",
    image: "/images/erp-development-premium.webp",
    alt: "Enterprise business software and ERP dashboard environment",
    icon: Building2,
    description:
      "Connected enterprise applications for finance, employees, sales, inventory, approvals, billing and operational reporting.",
    features: ["ERP", "CRM", "HRMS", "Inventory", "Billing", "Workflow automation"],
    childLinks: [
      { label: "ERP Development", href: "/services/erp-software" },
      { label: "CRM Development", href: "/services/crm-development" },
      { label: "HRMS Development", href: "/services/hrms-development" },
      { label: "Inventory Software", href: "/services/inventory-management" },
      { label: "Billing & POS", href: "/services/billing-pos-software" },
    ],
    ctaHref: "/services/erp-software",
    ctaLabel: "Explore Business Software",
  },
  {
    title: "Hospitality Software",
    slug: "hospitality-software",
    image: "/images/restaurant-software-premium.webp",
    alt: "Restaurant and hotel operations represented in one cohesive scene",
    icon: Utensils,
    description:
      "Connected platforms for restaurant and hotel operations covering POS, kitchen, reservations, rooms, guests, inventory, billing and reporting.",
    features: ["Restaurant POS", "Kitchen operations", "Hotel reservations", "Room management", "Guest CRM", "Multi-branch reporting"],
    childLinks: [
      { label: "Restaurant Software", href: "/services/restaurant-software" },
      { label: "Hotel Management Software", href: "/services/hotel-management-software" },
    ],
    ctaHref: "/services/restaurant-software",
    ctaLabel: "Explore Hospitality Software",
  },
  {
    title: "Education ERP",
    slug: "education-erp",
    image: "/images/school-erp-premium.webp",
    alt: "Education administration and student-management dashboard applicable across institutions",
    icon: GraduationCap,
    description:
      "Flexible education-management platforms for schools, colleges and universities covering admissions, academics, attendance, fees, examinations and reporting.",
    features: ["Admissions", "Student records", "Attendance", "Fees", "Examinations", "Multi-campus reporting"],
    childLinks: [
      { label: "School ERP", href: "/services/school-erp" },
      { label: "College ERP", href: "/services/college-erp" },
      { label: "University ERP", href: "/services/university-erp" },
    ],
    ctaHref: "/solutions/education-erp",
    ctaLabel: "Explore Education ERP",
  },
  {
    title: "Healthcare Software",
    slug: "healthcare-software",
    image: "/images/hospital-management-premium.webp",
    alt: "Hospital and clinic operations with healthcare-management software",
    icon: HeartPulse,
    description:
      "Healthcare-management platforms for hospitals and clinics covering patients, appointments, OPD, IPD, pharmacy, laboratory, billing and records.",
    features: ["Patient registration", "Appointments", "OPD and IPD", "Pharmacy", "Laboratory", "Medical records"],
    childLinks: [
      { label: "Hospital Management System", href: "/services/hospital-management-system" },
      { label: "Clinic Management", href: "/services/clinic-management" },
    ],
    ctaHref: "/services/hospital-management-system",
    ctaLabel: "Explore Healthcare Software",
  },
  {
    title: "AI & Automation",
    slug: "ai-automation",
    image: "/images/ai-solutions-premium.webp",
    alt: "AI agents and workflow automation dashboard",
    icon: Sparkles,
    description:
      "Intelligent assistants, workflow automation and connected data systems that reduce repetitive work and improve responsiveness.",
    features: ["AI agents", "AI chatbots", "Lead qualification", "Recruitment automation", "Workflow automation", "API integrations"],
    ctaHref: "/solutions/ai-business-assistants",
    ctaLabel: "Explore AI Solutions",
  },
  {
    title: "Cloud, Growth & Support",
    slug: "cloud-growth-support",
    image: "/images/cloud-solutions-premium.webp",
    alt: "Cloud infrastructure and growth support environment",
    icon: Cloud,
    description:
      "Cloud infrastructure, deployment, security, search visibility and ongoing technical support for reliable digital operations.",
    features: ["Cloud deployment", "CI/CD", "Cybersecurity", "SEO", "Digital marketing", "Maintenance"],
    ctaHref: "/services/cloud-solutions",
    ctaLabel: "Explore Cloud & Growth",
  },
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
    image: "/images/custom-software-development-premium.webp",
    alt: "Custom software architecture map showing workflows and modules",
    icon: Code2,
    description:
      "Bespoke business software engineered around your specific data fields, operations, and legacy systems—not the other way around.",
    features: ["Bespoke system design", "Legacy migration", "Custom BI reports", "Role-based access", "Payment gateways", "API microservices"],
    childLinks: [
      { label: "Custom Software", href: "/services/custom-software-development" },
      { label: "UI/UX Design", href: "/services/ui-ux-design" },
      { label: "Software Maintenance", href: "/services/software-maintenance" },
    ],
    ctaHref: "/services/custom-software-development",
    ctaLabel: "Explore Custom Software",
  },
];

export const landingIndustries: RichCard[] = [
  {
    title: "Hospitality",
    slug: "hospitality",
    image: "/images/restaurant-industry-premium.webp",
    alt: "Restaurant and hotel operations in one cohesive hospitality scene",
    icon: Hotel,
    description:
      "Software and digital platforms for restaurants, hotels, cloud kitchens and multi-location hospitality operations.",
    features: ["POS and billing", "Kitchen workflows", "Reservations", "Room operations", "Guest CRM", "Inventory"],
    childLinks: [
      { label: "Restaurant", href: "/industries/restaurant" },
      { label: "Hotel", href: "/industries/hotel" },
    ],
    ctaHref: "/industries/hospitality",
    ctaLabel: "Explore Hospitality",
  },
  {
    title: "Education",
    slug: "education",
    image: "/images/school-industry-premium.webp",
    alt: "Education administration and student-management dashboard",
    icon: GraduationCap,
    description:
      "Connected systems for schools, colleges and universities covering administration, academics, students, fees and communication.",
    features: ["Admissions", "Academics", "Attendance", "Fees", "Examinations", "Multi-campus management"],
    childLinks: [
      { label: "School", href: "/industries/school" },
      { label: "College", href: "/industries/college" },
      { label: "University", href: "/industries/university" },
    ],
    ctaHref: "/industries/education",
    ctaLabel: "Explore Education",
  },
  {
    title: "Healthcare",
    slug: "healthcare",
    image: "/images/hospital-industry-premium.webp",
    alt: "Hospital and clinic operations with healthcare management software",
    icon: HeartPulse,
    description:
      "Digital systems for hospitals and clinics covering patients, appointments, clinical workflows, billing and operational reporting.",
    features: ["Patient management", "Appointments", "OPD/IPD", "Pharmacy", "Laboratory", "Billing"],
    childLinks: [
      { label: "Hospital", href: "/industries/hospital" },
      { label: "Clinic", href: "/industries/clinic" },
    ],
    ctaHref: "/industries/healthcare",
    ctaLabel: "Explore Healthcare",
  },
  {
    title: "Retail & E-Commerce",
    slug: "retail-ecommerce",
    image: "/images/retail-industry-premium.webp",
    alt: "Retail and e-commerce operations dashboard",
    icon: ShoppingCart,
    description:
      "Digital platforms for retail and online commerce covering catalogues, checkout, inventory, CRM and campaign management.",
    features: ["Product catalogue", "Order management", "Inventory sync", "CRM integration", "Campaign landing pages", "Analytics"],
    ctaHref: "/industries/retail",
    ctaLabel: "Explore Retail",
  },
  {
    title: "Manufacturing",
    slug: "manufacturing",
    image: "/images/manufacturing-industry-premium.webp",
    alt: "Manufacturing production dashboard and operations",
    icon: Building2,
    description:
      "Software solutions for manufacturing operations covering production tracking, inventory, quality control and shop-floor reporting.",
    features: ["Production tracking", "Inventory", "Quality control", "Shop-floor reporting", "Workflow automation", "Analytics"],
    ctaHref: "/industries/manufacturing",
    ctaLabel: "Explore Manufacturing",
  },
  {
    title: "Logistics & Distribution",
    slug: "logistics-distribution",
    image: "/images/logistics-industry-premium.webp",
    alt: "Logistics route tracking and distribution dashboard",
    icon: Warehouse,
    description:
      "Software for logistics and distribution covering route tracking, fleet management, warehouse operations and delivery analytics.",
    features: ["Route tracking", "Fleet management", "Warehouse operations", "Delivery analytics", "Inventory sync", "Real-time visibility"],
    ctaHref: "/industries/logistics",
    ctaLabel: "Explore Logistics",
  },
  {
    title: "Real Estate",
    slug: "real-estate",
    image: "/images/real-estate-industry-premium.webp",
    alt: "Real estate CRM and property management dashboard",
    icon: Building2,
    description:
      "Digital platforms for real estate covering CRM, property management, lead tracking and transaction workflows.",
    features: ["CRM", "Property management", "Lead tracking", "Transaction workflows", "Reporting", "Client portals"],
    ctaHref: "/industries/real-estate",
    ctaLabel: "Explore Real Estate",
  },
  {
    title: "Professional Services",
    slug: "professional-services",
    image: "/images/organization-industry-premium.webp",
    alt: "Professional services operations and consulting dashboard",
    icon: Users,
    description:
      "Software solutions for professional services firms covering project management, billing, resource planning and client management.",
    features: ["Project management", "Billing", "Resource planning", "Client management", "Time tracking", "Reporting"],
    ctaHref: "/industries/professional-services",
    ctaLabel: "Explore Professional Services",
  },
  {
    title: "Startups & SaaS",
    slug: "startups-saas",
    image: "/images/startup-industry-premium.webp",
    alt: "Startup product analytics and SaaS dashboard",
    icon: Sparkles,
    description:
      "Scalable software platforms for startups and SaaS companies covering product analytics, user management and growth tooling.",
    features: ["Product analytics", "User management", "Growth tooling", "Scalable architecture", "API integrations", "Dashboards"],
    ctaHref: "/industries/startup",
    ctaLabel: "Explore Startups",
  },
];

export const landingProducts: RichCard[] = [
  {
    title: "Restaurant Management Platform",
    slug: "restaurant-management-platform",
    image: "/images/restaurant-pos-software-premium.webp",
    alt: "Restaurant POS, kitchen and inventory environment",
    icon: Utensils,
    description:
      "An integrated restaurant platform covering POS, billing, kitchen orders, menu management, inventory and daily reporting.",
    features: ["POS", "Billing", "Kitchen display", "Inventory", "Menu management", "Reports"],
    childLinks: [
      { label: "Restaurant POS", href: "/products/restaurant-pos" },
      { label: "Restaurant Billing", href: "/products/restaurant-billing" },
      { label: "Restaurant Inventory", href: "/products/restaurant-inventory" },
    ],
    ctaHref: "/products/restaurant-management-platform",
    ctaLabel: "View Restaurant Platform",
  },
  {
    title: "Hotel Management Platform",
    slug: "hotel-management-platform",
    image: "/images/hotel-industry-premium.webp",
    alt: "Hotel operations and reservation management environment",
    icon: Hotel,
    description:
      "A configurable hotel operations platform for reservations, rooms, guests, housekeeping, billing and management reporting.",
    features: ["Reservations", "Room status", "Guest CRM", "Housekeeping", "Billing", "Reports"],
    ctaHref: "/products/hotel-management-platform",
    ctaLabel: "View Hotel Platform",
  },
  {
    title: "Education ERP Suite",
    slug: "education-erp-suite",
    image: "/images/school-erp-dashboard-premium.webp",
    alt: "Modern education dashboard with student, academic and institutional metrics",
    icon: GraduationCap,
    description:
      "A configurable education platform with dedicated editions for schools, colleges and universities.",
    features: ["School ERP", "College ERP", "University ERP", "Admissions", "Student records", "Attendance", "Fees", "Exams", "Analytics"],
    childLinks: [
      { label: "School ERP", href: "/products/school-erp" },
      { label: "College ERP", href: "/products/college-erp" },
      { label: "University ERP", href: "/products/university-erp" },
    ],
    ctaHref: "/solutions/education-erp",
    ctaLabel: "View Education ERP",
  },
  {
    title: "Healthcare Management Platform",
    slug: "healthcare-management-platform",
    image: "/images/hospital-operations-dashboard-premium.webp",
    alt: "Healthcare management platform with patient and operations dashboards",
    icon: HeartPulse,
    description:
      "Healthcare software with configurable workflows for hospitals and clinics.",
    features: ["Hospital Management System", "Clinic Management", "Patients", "Appointments", "OPD/IPD", "Pharmacy", "Laboratory", "Billing"],
    childLinks: [
      { label: "Hospital Management System", href: "/products/hospital-management" },
      { label: "Clinic Management", href: "/products/clinic-software" },
    ],
    ctaHref: "/solutions/healthcare-management",
    ctaLabel: "View Healthcare Platform",
  },
  {
    title: "Enterprise Operations Suite",
    slug: "enterprise-operations-suite",
    image: "/images/erp-development-premium.webp",
    alt: "ERP dashboard showing finance, CRM, HR and inventory modules",
    icon: Building2,
    description:
      "Connected business applications for finance, employees, customers, inventory, billing and approvals.",
    features: ["ERP", "CRM", "HRMS", "Inventory", "Billing", "Approvals"],
    childLinks: [
      { label: "ERP", href: "/products/erp" },
      { label: "CRM", href: "/products/crm" },
      { label: "HRMS", href: "/products/hrms" },
      { label: "Inventory", href: "/products/inventory" },
      { label: "Billing", href: "/products/billing" },
    ],
    ctaHref: "/solutions/enterprise-operations",
    ctaLabel: "View Enterprise Suite",
  },
  {
    title: "AI Business Assistants",
    slug: "ai-business-assistants",
    image: "/images/ai-solutions-premium.webp",
    alt: "AI business assistants and automation dashboard",
    icon: Sparkles,
    description:
      "Configurable AI assistants for customer support, recruitment, lead qualification, internal knowledge and workflow automation.",
    features: ["Customer support", "Recruitment", "Lead qualification", "Knowledge assistant", "Workflow automation"],
    ctaHref: "/solutions/ai-business-assistants",
    ctaLabel: "Explore AI Assistants",
  },
];

export const portfolioItems = [
  {
    title: "Cloud ERP for Education Group",
    category: "ERP",
    image: "/images/university-erp-premium.webp",
    description:
      "Admissions, fee collection, attendance, and academic reporting unified for a multi-branch education organization.",
    stack: ["Next.js", "Node.js", "MongoDB", "Role Access"],
    result: "42% faster admin workflows",
  },
  {
    title: "Restaurant POS and Inventory Suite",
    category: "Apps",
    image: "/images/restaurant-software-premium.webp",
    description:
      "Counter billing, menu control, kitchen flow, stock deduction, and daily sales reporting for a restaurant chain.",
    stack: ["React", "Express", "MongoDB", "Thermal Print"],
    result: "28% lower billing time",
  },
  {
    title: "Lead Generation Website for B2B Brand",
    category: "Websites",
    image: "/images/website-development-premium.webp",
    description:
      "SEO-led corporate website with quote forms, service landing pages, schema markup, and conversion analytics.",
    stack: ["Next.js", "Tailwind", "SEO", "Analytics"],
    result: "3.4x inquiry growth",
  },
  {
    title: "Sales CRM for Service Company",
    category: "CRM",
    image: "/images/crm-development-premium.webp",
    description:
      "Lead pipeline, reminders, quotation tracking, WhatsApp follow-ups, and management dashboards.",
    stack: ["Node.js", "MongoDB", "JWT", "Reports"],
    result: "64% better follow-up discipline",
  },
];

export const caseStudies = [
  {
    title: "School ERP reduced fee-office pressure",
    problem: "Manual fee receipts, scattered student records, and slow parent communication.",
    solution: "A modular ERP with admissions, fees, attendance, notices, and parent access.",
    technology: "Next.js, Node.js, MongoDB, role-based dashboards",
    result: "Fee reporting became same-day and staff dependency dropped by 35%.",
  },
  {
    title: "Restaurant POS improved counter speed",
    problem: "Billing delays during rush hours and limited visibility into item sales.",
    solution: "A POS suite with menu management, kitchen order tickets, billing, and daily reporting.",
    technology: "React, Express, local print integration, analytics dashboard",
    result: "Average checkout time reduced by 28% across peak counters.",
  },
  {
    title: "Healthcare CRM streamlined appointments",
    problem: "Patients were calling repeatedly for appointments, reminders, and reports.",
    solution: "Clinic management software with appointments, patient records, reminders, and doctor schedules.",
    technology: "Next.js, secure APIs, automated notifications",
    result: "No-show appointments reduced and front desk coordination improved.",
  },
];

export const testimonials = [
  {
    name: "Director, Education Group",
    quote:
      "Navjyoti Global understood our day-to-day operations before writing code. The ERP feels practical, not over-engineered.",
  },
  {
    name: "Restaurant Owner, Gurugram",
    quote:
      "The billing and inventory workflow made our counter faster and gave us clearer item-wise sales reports.",
  },
  {
    name: "Operations Head, Service Company",
    quote:
      "Their CRM gave our sales team a cleaner follow-up process and management finally had reliable pipeline visibility.",
  },
];

export const pricing = [
  {
    name: "Basic Website",
    price: "₹25,000+",
    description: "For startups and local businesses needing a polished online presence.",
    features: ["5 pages", "Responsive UI", "Contact form", "Basic SEO"],
  },
  {
    name: "Professional",
    price: "₹60,000+",
    description: "For brands that need service pages, conversion copy, and stronger SEO foundations.",
    features: ["10-15 pages", "CMS-ready structure", "Lead forms", "Schema markup"],
  },
  {
    name: "Business",
    price: "₹1.25L+",
    description: "For companies that need premium design, landing pages, and analytics setup.",
    features: ["Custom UI", "Animations", "Blog setup", "Analytics dashboard"],
  },
  {
    name: "Custom Software",
    price: "Custom Quote",
    description: "For ERP, CRM, POS, apps, automation, and industry-specific platforms.",
    features: ["Discovery workshop", "Module planning", "Development sprints", "Support plan"],
  },
];
