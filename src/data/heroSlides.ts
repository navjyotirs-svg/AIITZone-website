export type HeroSlide = {
  category: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  features: [string, string, string];
};

export const heroSlides: HeroSlide[] = [
  {
    category: "Custom Software & ERP",
    title: "Enterprise software built around your operations",
    description: "Connected workflows, role-based access, and real-time reporting in one scalable system.",
    image: "/images/erp-development-premium.webp",
    alt: "Enterprise ERP dashboard with operational reports and workflow modules",
    features: ["ERP Ready", "CRM Ready", "Automation Ready"],
  },
  {
    category: "Web & Commerce",
    title: "High-performance websites that generate business",
    description: "Fast, responsive digital experiences designed for visibility, trust, and conversion.",
    image: "/images/ecommerce-development-premium.webp",
    alt: "Modern ecommerce platform dashboard with products, orders, and performance reporting",
    features: ["SEO Ready", "Mobile First", "Conversion Focused"],
  },
  {
    category: "Education ERP",
    title: "Connected education management systems",
    description: "Bring admissions, academics, fees, and communication into a dependable campus platform.",
    image: "/images/university-erp-premium.webp",
    alt: "University ERP dashboard for admissions, academics, fees, and administration",
    features: ["Admissions", "Academics", "Fees"],
  },
  {
    category: "Healthcare",
    title: "Smarter healthcare operations",
    description: "Coordinate patient journeys, appointments, billing, pharmacy, and clinical workflows.",
    image: "/images/hospital-management-premium.webp",
    alt: "Hospital management dashboard with patient, doctor, pharmacy, and billing modules",
    features: ["OPD & IPD", "Appointments", "Billing"],
  },
  {
    category: "Hospitality",
    title: "Faster service from counter to back office",
    description: "Unify POS, kitchen, inventory, billing, and management reporting for hospitality teams.",
    image: "/images/restaurant-software-premium.webp",
    alt: "Restaurant software dashboard for point of sale, kitchen, inventory, and billing",
    features: ["POS", "Inventory", "Kitchen Flow"],
  },
  {
    category: "AI & Intelligence",
    title: "Automation that turns data into action",
    description: "Use practical AI, intelligent workflows, and live dashboards to make decisions sooner.",
    image: "/images/ai-solutions-premium.webp",
    alt: "AI business intelligence dashboard with automation and performance insights",
    features: ["AI Workflows", "Live Insights", "Smart Alerts"],
  },
];
