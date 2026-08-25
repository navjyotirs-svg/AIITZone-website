import {
  BarChart3,
  Briefcase,
  Building2,
  CalendarClock,
  Clock3,
  DoorOpen,
  FileText,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Link2,
  Megaphone,
  Monitor,
  Plug,
  Rocket,
  School,
  ShieldCheck,
  Smartphone,
  Store,
  TrendingUp,
  Users,
  UsersRound,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

/**
 * Centralised data source for the AIITZone Business Packages ecosystem.
 *
 * Single source of truth used by:
 *  - the landing cards on the homepage
 *  - the package comparison section
 *  - the three detail pages (/solutions/*)
 *  - Book Demo / Request Quote CTA wiring
 *
 * Pricing is intentionally NOT expressed as a billing frequency and the two
 * range prices are "Starting / indicative package range" figures. Final
 * pricing depends on organisation size, employee count, selected modules,
 * customization, integrations and (where applicable) website/application
 * scope.
 */

export type PackagePrice = {
  /** "range" = displayed min–max indicative range, "custom" = no fixed figure, "fixed" = fixed price. */
  type: "range" | "custom" | "fixed";
  min?: string;
  max?: string;
  amount?: string;
  /** Compact label shown in the price row, e.g. "Custom Pricing". */
  label?: string;
  /** Qualifier shown under the price to avoid misleading the reader. */
  note: string;
};

export type PackageComparisonValue = "included" | "optional" | "not-included" | "customizable";

export type BusinessPackage = {
  id: string;
  slug: string;
  route: string;
  badge: string;
  title: string;
  shortTitle: string;
  description: string;
  price: PackagePrice;
  /** Compact landing-card content (kept separate from the richer detail copy). */
  card: {
    /** One concise sentence shown on the compact card. */
    description: string;
    /** 3–4 short highlight chips shown under the price. */
    chips: string[];
    /** Optional one-line note under the chips (e.g. add-on availability). */
    addonLine?: string;
    /** Compact primary CTA label. */
    ctaLabel: string;
  };
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  /** 4–6 key benefits shown on the compact landing card. */
  benefits: string[];
  /** Core capability chips shown on the landing card. */
  coreFeatures: string[];
  /** Optional modules (not implied as included in the base package). */
  optionalModules?: { label: string; note: string }[];
  /** Capability labels used on card 3 grouped visual. */
  capabilityGroups?: { label: string; items: string[] }[];
  /** Values for the comparison matrix. */
  comparison: Record<string, PackageComparisonValue>;
  ctaLabel: string;
  ctaHref: string;
  ctaSecondaryLabel: string;
  ctaSecondaryHref: string;
  /** Value passed to the Book Demo service selector. */
  bookDemoService: string;
  /** Value used when pre-selecting the request-quote service field. */
  quoteService: string;
  seo: {
    title: string;
    description: string;
    path: string;
    h1: string;
  };
};

export const BUSINESS_PACKAGES: BusinessPackage[] = [
  {
    id: "hrms",
    slug: "hrms-package",
    route: "/solutions/hrms-package",
    badge: "CORE HR PLATFORM",
    title: "HRMS",
    shortTitle: "Flexible HRMS Platform",
    description:
      "A configurable human resource management platform for employee records, attendance, leave, tasks, reporting and workforce operations.",
    card: {
      description:
        "Manage employees, attendance, leave, tasks and workforce operations through one configurable HR platform.",
      chips: ["Employees", "Attendance", "Leave", "Tasks"],
      addonLine: "CRM & Payroll available as add-ons",
      ctaLabel: "Explore HRMS",
    },
    price: {
      type: "custom",
      label: "Custom Pricing",
      note: "Based on organisation size and selected modules.",
    },
    image: "/images/hrms-employee-dashboard-premium.webp",
    imageAlt: "HRMS dashboard showing employees, attendance, leave, tasks and reports",
    icon: Briefcase,
    benefits: [
      "Centralised employee records",
      "Attendance and leave tracking",
      "Task and approval workflows",
      "Reports and role-based dashboards",
    ],
    coreFeatures: [
      "Employee Management",
      "Attendance Management",
      "Leave Management",
      "Task & Workflow Management",
      "Reports & Dashboards",
      "Role-Based Access",
    ],
    optionalModules: [
      { label: "CRM", note: "Optional add-on, not included in base HRMS." },
      { label: "Payroll", note: "Optional add-on, not included in base HRMS." },
      { label: "Additional workflow modules", note: "Configured on request." },
    ],
    comparison: {
      "Employee Management": "included",
      Attendance: "included",
      Leave: "included",
      Tasks: "included",
      Reports: "included",
      CRM: "optional",
      Payroll: "optional",
      "Visitor Management": "not-included",
      "Digital Gate Pass": "not-included",
      "Entry / Exit": "not-included",
      Website: "not-included",
      "Web Application": "not-included",
      "Mobile App": "not-included",
      Dashboard: "included",
      "API Integration": "customizable",
      "Payment Integration": "optional",
    },
    ctaLabel: "Explore HRMS",
    ctaHref: "/solutions/hrms-package",
    ctaSecondaryLabel: "Request Pricing",
    ctaSecondaryHref: "/request-quote?package=hrms",
    bookDemoService: "HRMS (Business Package)",
    quoteService: "HRMS Business Package",
    seo: {
      title: "HRMS Software for Businesses | AIITZone",
      description:
        "Manage employees, attendance, leave, tasks, approvals and reporting with a configurable HRMS platform from AIITZone — AI + IT Zone for growing businesses in India.",
      path: "/solutions/hrms-package",
      h1: "Manage your workforce from one connected HR platform",
    },
  },
  {
    id: "hrms-gatepass",
    slug: "hrms-digital-gatepass",
    route: "/solutions/hrms-digital-gatepass",
    badge: "BUSINESS OPERATIONS",
    title: "HRMS + Digital Gate Pass",
    shortTitle: "HRMS + Digital Gate Pass",
    description:
      "Combine employee management with a digital visitor and gate-pass system for better workforce, visitor, security and entry-exit operations.",
    card: {
      description:
        "Connect employee management with visitor registration, approvals and digital entry-exit workflows.",
      chips: ["HRMS", "Visitor Registration", "Digital Gate Pass", "Entry / Exit"],
      ctaLabel: "Explore Package",
    },
    price: {
      type: "fixed",
      amount: "₹15,000",
      label: "Fixed package price",
      note: "Fixed package price for listed configuration.",
    },
    image: "/images/custom-erp-software-premium.webp",
    imageAlt: "Office reception and gate-pass dashboard for visitors and employees",
    icon: DoorOpen,
    benefits: [
      "Employees and visitors in one workflow",
      "Digital gate-pass generation",
      "Approval-based entry and exit records",
      "Visitor history and reception dashboard",
    ],
    coreFeatures: [
      "Employees",
      "Attendance",
      "Leave",
      "Tasks",
      "Reports",
    ],
    capabilityGroups: [
      {
        label: "HRMS",
        items: ["Employees", "Attendance", "Leave", "Tasks", "Reports"],
      },
      {
        label: "Digital Gate Pass",
        items: ["Visitor Registration", "Visitor Verification", "Digital Gate Pass", "Entry / Exit Records", "Approval Workflow", "Visitor History"],
      },
    ],
    comparison: {
      "Employee Management": "included",
      Attendance: "included",
      Leave: "included",
      Tasks: "included",
      Reports: "included",
      CRM: "optional",
      Payroll: "optional",
      "Visitor Management": "included",
      "Digital Gate Pass": "included",
      "Entry / Exit": "included",
      Website: "not-included",
      "Web Application": "not-included",
      "Mobile App": "not-included",
      Dashboard: "included",
      "API Integration": "customizable",
      "Payment Integration": "optional",
    },
    ctaLabel: "Explore Package",
    ctaHref: "/solutions/hrms-digital-gatepass",
    ctaSecondaryLabel: "Book Demo",
    ctaSecondaryHref: "/book-demo?solution=hrms-gatepass",
    bookDemoService: "HRMS + Digital Gate Pass (Business Package)",
    quoteService: "HRMS + Digital Gate Pass Business Package",
    seo: {
      title: "HRMS & Digital Gate Pass Software | AIITZone",
      description:
        "Connect employee management with digital visitor registration, approvals, gate passes and entry-exit tracking through one integrated solution from AIITZone.",
      path: "/solutions/hrms-digital-gatepass",
      h1: "Connect workforce management with smarter visitor access",
    },
  },
  {
    id: "complete-digital",
    slug: "complete-digital-business-package",
    route: "/solutions/complete-digital-business-package",
    badge: "COMPLETE DIGITAL PACKAGE",
    title: "HRMS + Gate Pass + Custom Web & App",
    shortTitle: "Complete Digital Business Package",
    description:
      "An integrated business package combining workforce management, digital visitor operations and customized web or application development around your organisation's workflow.",
    card: {
      description:
        "Combine workforce management, visitor operations and customized digital solutions in one connected package.",
      chips: ["HRMS", "Gate Pass", "Website / Web App", "Custom Integration"],
      ctaLabel: "Explore Complete Package",
    },
    price: {
      type: "fixed",
      amount: "₹20,000",
      label: "Fixed package price",
      note: "Fixed package price for listed configuration.",
    },
    image: "/images/website-development-premium.webp",
    imageAlt: "Multi-device digital experience with website, application and HRMS dashboards",
    icon: Rocket,
    benefits: [
      "HRMS, gate pass and web in one package",
      "Customized business website or portal",
      "Web application and dashboard options",
      "Form, lead capture and API integrations",
    ],
    coreFeatures: ["HRMS", "Digital Gate Pass", "Custom Digital Experience"],
    capabilityGroups: [
      {
        label: "HRMS",
        items: ["Employee Management", "Attendance", "Leave", "Tasks", "Reporting"],
      },
      {
        label: "Digital Gate Pass",
        items: ["Visitor Registration", "Approval", "Gate Pass Generation", "Entry / Exit Tracking", "Visitor History"],
      },
      {
        label: "Custom Digital Experience",
        items: ["Customized Business Website", "Web Application", "Mobile-Friendly Portal", "Custom Dashboard", "Forms / Lead Capture", "API / Third-Party Integration"],
      },
    ],
    comparison: {
      "Employee Management": "included",
      Attendance: "included",
      Leave: "included",
      Tasks: "included",
      Reports: "included",
      CRM: "optional",
      Payroll: "optional",
      "Visitor Management": "included",
      "Digital Gate Pass": "included",
      "Entry / Exit": "included",
      Website: "customizable",
      "Web Application": "customizable",
      "Mobile App": "customizable",
      Dashboard: "customizable",
      "API Integration": "customizable",
      "Payment Integration": "customizable",
    },
    ctaLabel: "Explore Complete Package",
    ctaHref: "/solutions/complete-digital-business-package",
    ctaSecondaryLabel: "Discuss Custom Requirements",
    ctaSecondaryHref: "/request-quote?package=complete-digital",
    bookDemoService: "Complete Digital Business Package",
    quoteService: "Complete Digital Business Package",
    seo: {
      title: "HRMS, Gate Pass & Custom Software Package | AIITZone",
      description:
        "Combine HRMS, digital visitor management and customized website or application development in one configurable business technology package from AIITZone.",
      path: "/solutions/complete-digital-business-package",
      h1: "HR, visitor management and custom digital experiences in one package",
    },
  },
];

export function getBusinessPackageById(id: string): BusinessPackage | undefined {
  return BUSINESS_PACKAGES.find((pkg) => pkg.id === id);
}

export function getBusinessPackageBySlug(slug: string): BusinessPackage | undefined {
  return BUSINESS_PACKAGES.find((pkg) => pkg.slug === slug);
}

export const PACKAGE_COMPARISON_ROWS = [
  { key: "Employee Management", label: "Employee Management" },
  { key: "Attendance", label: "Attendance" },
  { key: "Leave", label: "Leave" },
  { key: "Tasks", label: "Tasks" },
  { key: "Reports", label: "Reports" },
  { key: "CRM", label: "CRM" },
  { key: "Payroll", label: "Payroll" },
  { key: "Visitor Management", label: "Visitor Management" },
  { key: "Digital Gate Pass", label: "Digital Gate Pass" },
  { key: "Entry / Exit", label: "Entry / Exit" },
  { key: "Website", label: "Website" },
  { key: "Web Application", label: "Web Application" },
  { key: "Mobile App", label: "Mobile App" },
  { key: "Dashboard", label: "Dashboard" },
  { key: "API Integration", label: "API Integration" },
  { key: "Payment Integration", label: "Payment Integration" },
] as const;

export type ComparisonRowKey = (typeof PACKAGE_COMPARISON_ROWS)[number]["key"];

/** Readable text + symbol for each comparison value state. */
export const COMPARISON_VALUE_META: Record<
  PackageComparisonValue,
  { symbol: string; label: string }
> = {
  included: { symbol: "✓", label: "Included" },
  optional: { symbol: "○", label: "Optional" },
  "not-included": { symbol: "—", label: "Not Included" },
  customizable: { symbol: "◇", label: "Customizable" },
};

/* ------------------------------------------------------------------ */
/*  Detail-page section configuration (data-driven, shared renderer)  */
/* ------------------------------------------------------------------ */

export type DetailSection =
  | {
      type: "modules";
      eyebrow: string;
      heading: string;
      description: string;
      items: { title: string; description: string; icon: LucideIcon }[];
    }
  | {
      type: "checklist";
      eyebrow: string;
      heading: string;
      description: string;
      items: string[];
    }
  | {
      type: "capabilityGroups";
      eyebrow: string;
      heading: string;
      description: string;
      groups: { label: string; items: string[] }[];
    }
  | {
      type: "whoFor";
      eyebrow: string;
      heading: string;
      description: string;
      items: { title: string; description: string; icon: LucideIcon }[];
    }
  | {
      type: "process";
      eyebrow: string;
      heading: string;
      description: string;
      steps: { title: string; description: string }[];
    }
  | {
      type: "workflow";
      eyebrow: string;
      heading: string;
      description: string;
      steps: string[];
    }
  | {
      type: "configurator";
      eyebrow: string;
      heading: string;
      description: string;
      /** BusinessPackage id used to build a PackageConfiguration. */
      packageId: string;
      baseLabel: string;
      /** Optional organisation-size bands offered in the configurator. */
      organisationSizes?: string[];
      /** Optional employee-count bands. */
      employeeCounts?: string[];
      options: string[];
      note: string;
      ctaLabel: string;
      ctaHref: string;
      /** "custom" shows a custom-quotation notice; "range" shows the indicative price. */
      pricingMode: "custom" | "range";
      priceMin?: string;
      priceMax?: string;
    }
  | {
      type: "optionalModules";
      eyebrow: string;
      heading: string;
      description: string;
      items: { label: string; description: string }[];
      note: string;
    }
  | {
      type: "purchase";
      eyebrow: string;
      heading: string;
      description: string;
      /** BusinessPackage id used to build a PackageConfiguration. */
      packageId: string;
      baseLabel: string;
      /** Base inclusions always present. */
      inclusions: string[];
      /** Optional / add-on selections the buyer can toggle. */
      options: string[];
      priceMin: string;
      priceMax: string;
      note: string;
      /** Payment gateway not yet connected — shown to avoid implying instant payment. */
      paymentNotice: string;
      primaryCta: string;
      secondaryCta: string;
      secondaryHref: string;
    }
  | {
      type: "customOptions";
      eyebrow: string;
      heading: string;
      description: string;
      items: { title: string; description: string; icon: LucideIcon }[];
      note: string;
      ctaLabel: string;
      ctaHref: string;
    };

export type PackageDetailData = {
  slug: string;
  sections: DetailSection[];
  finalCta: {
    eyebrow: string;
    heading: string;
    description: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
  };
  /** Related package ids rendered at the bottom of the page. */
  relatedIds: string[];
  /** Contextual links to relevant existing service pages. */
  relatedLinks?: { label: string; href: string }[];
};

export const PACKAGE_DETAILS: Record<string, PackageDetailData> = {
  "hrms-package": {
    slug: "hrms-package",
    sections: [
      {
        type: "modules",
        eyebrow: "Core HRMS Modules",
        heading: "Everything a connected HR team needs",
        description:
          "A configurable HRMS built around your organisation's workforce — from employee records to role-based access.",
        items: [
          { title: "Employee Management", description: "Centralised employee profiles, documents, roles and organisational structure.", icon: Users },
          { title: "Attendance Management", description: "Clock-in/out, shift and roster views with attendance reporting.", icon: Clock3 },
          { title: "Leave Management", description: "Leave requests, balances, approvals and leave calendars.", icon: CalendarClock },
          { title: "Task & Workflow Management", description: "Assign tasks, route approvals and track completion.", icon: Workflow },
          { title: "Reports & Analytics", description: "Workforce dashboards and reports for clear decision-making.", icon: BarChart3 },
          { title: "Role & Permission Management", description: "Control who sees and edits what with role-based access.", icon: ShieldCheck },
        ],
      },
      {
        type: "configurator",
        eyebrow: "Choose Your Modules",
        heading: "Start with HRMS, add what your team needs",
        description:
          "Select your organisation size and the modules your team needs. HRMS is the core — CRM, Payroll and additional workflows are optional additions.",
        packageId: "hrms",
        baseLabel: "Base HRMS",
        organisationSizes: ["1 – 25", "26 – 50", "51 – 100", "101 – 250", "250+"],
        employeeCounts: ["1 – 25", "26 – 50", "51 – 100", "101 – 250", "250+"],
        options: ["CRM", "Payroll", "Additional workflow modules"],
        note: "Final pricing depends on organisation size and selected modules.",
        ctaLabel: "Get Final Price",
        ctaHref: "/request-quote?package=hrms",
        pricingMode: "custom",
      },
      {
        type: "optionalModules",
        eyebrow: "Optional Modules",
        heading: "Add modules only if you need them",
        description:
          "HRMS works on its own. CRM, Payroll and additional workflow modules are optional add-ons you can switch on.",
        items: [
          { label: "CRM", description: "Customer and lead management linked to your workforce operations." },
          { label: "Payroll", description: "Salary and payroll processing connected to attendance and leave." },
          { label: "Additional workflow modules", description: "Extra approval and task workflows configured to your process." },
        ],
        note: "Optional modules are priced separately and configured on request.",
      },
      {
        type: "whoFor",
        eyebrow: "Who It Is For",
        heading: "Built to scale with your organisation",
        description:
          "Configure the same HRMS around your employee count, workflows and growth plans.",
        items: [
          { title: "Small Businesses", description: "Track employees, attendance, leave and tasks without spreadsheets.", icon: Store },
          { title: "Growing Companies", description: "Add modules and roles as your team expands.", icon: TrendingUp },
          { title: "Institutions", description: "Manage staff records and workflows across departments.", icon: GraduationCap },
          { title: "Service Organisations", description: "Keep field and office teams aligned on tasks and approvals.", icon: Building2 },
          { title: "Multi-Team Operations", description: "Separate views and permissions for every team and role.", icon: UsersRound },
        ],
      },
      {
        type: "process",
        eyebrow: "Implementation Process",
        heading: "A structured path from discovery to go-live",
        description:
          "We configure the HRMS around your processes, then train your team and support the launch.",
        steps: [
          { title: "Requirement Discovery", description: "We map your employees, attendance rules, leave policies and workflows." },
          { title: "Configuration", description: "The HRMS is configured for your structure, roles and modules." },
          { title: "Data / User Setup", description: "Employee records and user access are prepared and migrated." },
          { title: "Testing & Training", description: "We test the setup and train your team on daily usage." },
          { title: "Go Live & Support", description: "Deployment with monitoring and an ongoing support path." },
        ],
      },
    ],
    finalCta: {
      eyebrow: "Get started",
      heading: "Configure an HRMS around your team",
      description:
        "Share your employee count, modules and workflows. We will prepare a practical HRMS plan and indicative pricing.",
      primaryCta: "Request HRMS Pricing",
      primaryHref: "/request-quote?package=hrms",
      secondaryCta: "Book a Demo",
      secondaryHref: "/book-demo?solution=hrms",
    },
    relatedIds: ["hrms-gatepass", "complete-digital"],
    relatedLinks: [
      { label: "HRMS Development", href: "/services/hrms-development" },
      { label: "CRM Development", href: "/services/crm-development" },
      { label: "Business Software & ERP", href: "/services/business-software-erp" },
      { label: "Book a Demo", href: "/book-demo?solution=hrms" },
    ],
  },
  "hrms-digital-gatepass": {
    slug: "hrms-digital-gatepass",
    sections: [
      {
        type: "checklist",
        eyebrow: "HRMS Capabilities",
        heading: "Workforce management in one connected flow",
        description:
          "The HRMS side of the package keeps employee operations, approvals and reporting together.",
        items: ["Employees", "Attendance", "Leave", "Tasks", "Reports", "Approvals"],
      },
      {
        type: "checklist",
        eyebrow: "Digital Gate Pass",
        heading: "Visitor and gate-pass operations made digital",
        description:
          "A digital visitor and gate-pass system covering registration, verification, approvals and entry-exit records.",
        items: [
          "Visitor Registration",
          "Visitor Verification",
          "Host Selection",
          "Approval Workflow",
          "Gate Pass Generation",
          "Check-In / Check-Out",
          "Entry / Exit Records",
          "Visitor History",
          "Security / Reception Dashboard",
        ],
      },
      {
        type: "workflow",
        eyebrow: "Connected Workflow",
        heading: "How a visitor moves through your organisation",
        description:
          "The digital gate pass connects visitor arrival, host selection, approval and entry-exit into one visible flow.",
        steps: [
          "Visitor Arrives",
          "Visitor Details Entered",
          "Host / Employee Selected",
          "Approval",
          "Digital Gate Pass Generated",
          "Entry Recorded",
          "Checkout",
          "Visit Stored in History",
        ],
      },
      {
        type: "configurator",
        eyebrow: "Configure",
        heading: "Set up your connected operations",
        description:
          "HRMS and the digital gate pass form the base. Add notifications, advanced approvals and visitor reporting as your operations require.",
        packageId: "hrms-gatepass",
        baseLabel: "HRMS + Digital Gate Pass",
        organisationSizes: ["1 – 25", "26 – 50", "51 – 100", "101 – 250", "250+"],
        options: ["Notifications", "Advanced Approval Workflow", "Visitor Reporting"],
        note: "Indicative range ₹10,000 – ₹15,000 based on configuration.",
        ctaLabel: "Configure & Get Final Price",
        ctaHref: "/request-quote?package=hrms-gatepass",
        pricingMode: "range",
        priceMin: "₹10,000",
        priceMax: "₹15,000",
      },
      {
        type: "purchase",
        eyebrow: "Package Summary",
        heading: "Review and confirm your package",
        description:
          "See what is included and confirm your package. Payment is processed securely.",
        packageId: "hrms-gatepass",
        baseLabel: "HRMS + Digital Gate Pass",
        inclusions: ["Employees", "Attendance", "Leave", "Tasks", "Visitor Registration", "Digital Gate Pass", "Entry / Exit"],
        options: ["Notifications", "Advanced Approval Workflow", "Visitor Reporting"],
        priceMin: "₹15,000",
        priceMax: "₹15,000",
        note: "Fixed package price for listed configuration.",
        paymentNotice: "",
        primaryCta: "BUY NOW — ₹15,000",
        secondaryCta: "Request Custom Pricing",
        secondaryHref: "/request-quote?package=hrms-gatepass",
      },
      {
        type: "whoFor",
        eyebrow: "Ideal For",
        heading: "Built for organisations that manage visitors",
        description:
          "Wherever people, visitors and security matter, this package keeps operations connected.",
        items: [
          { title: "Business Offices", description: "Digital visitor check-in and employee operations in one flow.", icon: Building2 },
          { title: "Training Centres", description: "Track trainees, visitors and attendance together.", icon: GraduationCap },
          { title: "Schools / Institutions", description: "Manage staff, students and visitor entry-exit.", icon: School },
          { title: "Corporate Facilities", description: "Gate passes, security dashboards and visitor records.", icon: ShieldCheck },
          { title: "Multi-Department Organisations", description: "Role-based approvals across departments and locations.", icon: UsersRound },
        ],
      },
    ],
    finalCta: {
      eyebrow: "Get started",
      heading: "Manage employees and visitors from a connected digital workflow",
      description:
        "Direct purchase package for ₹15,000. Or request a custom configuration.",
      primaryCta: "BUY NOW — ₹15,000",
      primaryHref: "/checkout?product=hrms-digital-gatepass",
      secondaryCta: "Request Custom Pricing",
      secondaryHref: "/request-quote?package=hrms-gatepass",
    },
    relatedIds: ["hrms", "complete-digital"],
    relatedLinks: [
      { label: "HRMS", href: "/solutions/hrms-package" },
      { label: "HRMS Development", href: "/services/hrms-development" },
      { label: "Workflow & Approval System", href: "/solutions/workflow-approval" },
      { label: "Book a Demo", href: "/book-demo?solution=hrms-gatepass" },
    ],
  },
  "complete-digital-business-package": {
    slug: "complete-digital-business-package",
    sections: [
      {
        type: "checklist",
        eyebrow: "HRMS",
        heading: "Connected workforce management",
        description:
          "The HRMS side of the package keeps employee records, attendance, leave, tasks, approvals and reporting together.",
        items: ["Employee Management", "Attendance", "Leave", "Tasks", "Approvals", "Reporting"],
      },
      {
        type: "checklist",
        eyebrow: "Digital Gate Pass",
        heading: "Digital visitor operations",
        description:
          "A digital gate-pass system for registration, approvals, gate-pass generation, entry-exit and visitor records.",
        items: ["Visitor Registration", "Approvals", "Gate Pass Generation", "Entry / Exit", "Security Dashboard", "Visitor Records"],
      },
      {
        type: "customOptions",
        eyebrow: "Custom Website & Application",
        heading: "Available customization options",
        description:
          "Add a custom digital experience around your workflow. Not every option is included by default — select what your business needs.",
        items: [
          { title: "Corporate Website", description: "A professional business website for your brand and services.", icon: Globe },
          { title: "Business Website", description: "A conversion-focused site with service pages and lead forms.", icon: FileText },
          { title: "Customer Portal", description: "Self-service access for customers, students or members.", icon: Users },
          { title: "Employee Portal", description: "Internal access for staff to records, tasks and documents.", icon: Briefcase },
          { title: "Web Application", description: "A custom web application built around your workflow.", icon: Monitor },
          { title: "Mobile-Friendly Web App", description: "A responsive app experience for phones and tablets.", icon: Smartphone },
          { title: "Dashboard", description: "A custom dashboard for your operations and reports.", icon: LayoutDashboard },
          { title: "Lead Forms", description: "Forms and lead capture connected to your CRM or inbox.", icon: Megaphone },
          { title: "API Integrations", description: "Connect payment, CRM and third-party systems.", icon: Plug },
          { title: "Payment Integration", description: "Collect payments securely online.", icon: Link2 },
          { title: "CRM Integration", description: "Route leads and data into your CRM.", icon: UsersRound },
          { title: "Custom Workflow", description: "Automate the processes unique to your business.", icon: Workflow },
        ],
        note: "Customization and final project cost depend on the selected website/application requirements.",
        ctaLabel: "Discuss Custom Requirements",
        ctaHref: "/request-quote?package=complete-digital",
      },
      {
        type: "configurator",
        eyebrow: "Build Your Package",
        heading: "Select what your business needs",
        description:
          "HRMS and Digital Gate Pass form the base. Add the digital development options relevant to your business.",
        packageId: "complete-digital",
        baseLabel: "Base: HRMS + Digital Gate Pass",
        organisationSizes: ["1 – 25", "26 – 50", "51 – 100", "101 – 250", "250+"],
        options: ["Website", "Web Application", "Mobile Application", "Portal", "Dashboard", "API Integration"],
        note: "Based on your selections, our team will prepare a final scope and quotation.",
        ctaLabel: "Get Custom Quote",
        ctaHref: "/request-quote?package=complete-digital",
        pricingMode: "range",
        priceMin: "₹15,000",
        priceMax: "₹25,000",
      },
      {
        type: "purchase",
        eyebrow: "Package Summary",
        heading: "Review and confirm your complete package",
        description:
          "Review the base HRMS and gate pass foundation, add your digital development choices, then confirm. Payment is processed securely.",
        packageId: "complete-digital",
        baseLabel: "HRMS + Digital Gate Pass",
        inclusions: ["HRMS", "Digital Gate Pass", "Visitor Management"],
        options: ["Website", "Web Application", "Mobile Application", "Portal", "Dashboard", "API Integration", "Payment Integration"],
        priceMin: "₹20,000",
        priceMax: "₹20,000",
        note: "Fixed package price for listed configuration.",
        paymentNotice: "",
        primaryCta: "BUY NOW — ₹20,000",
        secondaryCta: "Request Custom Pricing",
        secondaryHref: "/request-quote?package=complete-digital",
      },
    ],
    finalCta: {
      eyebrow: "Get started",
      heading: "Build the digital operating system your business actually needs",
      description:
        "Direct purchase package for ₹20,000. Or request a custom configuration.",
      primaryCta: "BUY NOW — ₹20,000",
      primaryHref: "/checkout?product=complete-digital-package",
      secondaryCta: "Request Custom Pricing",
      secondaryHref: "/request-quote?package=complete-digital",
    },
    relatedIds: ["hrms", "hrms-gatepass"],
    relatedLinks: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Web Application Development", href: "/services/web-application-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "HRMS", href: "/solutions/hrms-package" },
      { label: "Digital Gate Pass", href: "/solutions/hrms-digital-gatepass" },
      { label: "API Integration", href: "/services/custom-software-development" },
      { label: "Book a Demo", href: "/book-demo?solution=complete-digital" },
    ],
  },
};