import { Code2, GraduationCap, HeartPulse, ShoppingCart, Utensils } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type SolutionSubSolution = {
  label: string;
  href: string;
};

export type SolutionPrimaryCTA = {
  label: string;
  href: string;
};

export type SolutionCategoryCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: LucideIcon;
  capabilities: string[];
  subSolutions?: SolutionSubSolution[];
  primaryCTA: SolutionPrimaryCTA;
};

const img = (name: string) => `/images/${name}-premium.webp`;

/**
 * Top-level solution categories shown as premium cards. These consolidate
 * related product platforms under broader, clearly named categories while
 * every child solution keeps its own detail page and route.
 */
export const solutionCategories: SolutionCategoryCard[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "High-performance corporate websites, landing pages and web applications designed for speed, SEO, accessibility and conversion.",
    image: img("website-development"),
    imageAlt: "Development team reviewing a high-performance website and digital interface",
    icon: Code2,
    capabilities: [
      "Corporate Website",
      "Landing Pages",
      "Web Application",
      "Next.js Architecture",
      "SEO Schema",
      "Lead Forms & Analytics",
    ],
    subSolutions: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Web Application Development", href: "/services/web-application-development" },
      { label: "Landing Page Development", href: "/services/landing-page-development" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
      { label: "SEO Optimization", href: "/services/seo-optimization" },
    ],
    primaryCTA: {
      label: "Explore Web Development",
      href: "/services/website-development",
    },
  },
  {
    id: "ecommerce",
    title: "E-Commerce Solutions",
    description:
      "Secure and scalable online commerce platforms with product catalogues, checkout, payments, inventory, customer management and campaign landing pages.",
    image: img("ecommerce-development"),
    imageAlt: "E-commerce operations dashboard with product, order and fulfilment workflows",
    icon: ShoppingCart,
    capabilities: [
      "Product Catalogue",
      "Payment Integration",
      "Order Management",
      "Inventory Integration",
      "CRM Integration",
      "Campaign Pages & Analytics",
    ],
    primaryCTA: {
      label: "Explore E-Commerce Solutions",
      href: "/services/ecommerce-development",
    },
  },
  {
    id: "hospitality",
    title: "Hospitality Software",
    description:
      "Connected software platforms for restaurants, hotels and hospitality businesses covering reservations, POS, billing, kitchen, rooms, guests, inventory and reporting.",
    image: img("restaurant-software"),
    imageAlt: "Restaurant POS and hotel operations in one connected hospitality platform",
    icon: Utensils,
    capabilities: [
      "Restaurant POS & Kitchen",
      "Table & Menu Control",
      "Hotel Reservations",
      "Room & Guest Management",
      "Inventory & Billing",
      "Reporting",
    ],
    subSolutions: [
      { label: "Restaurant Software", href: "/services/restaurant-software" },
      { label: "Hotel Management Software", href: "/services/hotel-management-software" },
    ],
    primaryCTA: {
      label: "Explore Hospitality Software",
      href: "/solutions/hospitality-software",
    },
  },
  {
    id: "education-erp",
    title: "Education ERP",
    description:
      "Flexible ERP platforms for schools, colleges and universities covering admissions, student records, academics, attendance, fees, examinations, communication and reporting.",
    image: img("school-erp"),
    imageAlt: "Education administration team reviewing student, attendance, academic and institutional dashboards",
    icon: GraduationCap,
    capabilities: [
      "Admissions",
      "Student Records",
      "Attendance & Fees",
      "Academic Workflows",
      "Examinations",
      "Reporting & Analytics",
    ],
    subSolutions: [
      { label: "School ERP", href: "/services/school-erp" },
      { label: "College ERP", href: "/services/college-erp" },
      { label: "University ERP", href: "/services/university-erp" },
    ],
    primaryCTA: {
      label: "Explore Education ERP",
      href: "/solutions/education-erp",
    },
  },
  {
    id: "healthcare",
    title: "Healthcare Software",
    description:
      "Secure healthcare-management platforms for hospitals and clinics covering patient registration, appointments, OPD, IPD, doctors, pharmacy, laboratory, billing and medical records.",
    image: img("hospital-management"),
    imageAlt: "Healthcare administration environment using appointments, patient and operations software",
    icon: HeartPulse,
    capabilities: [
      "Patient Registration",
      "Appointments & Queue",
      "OPD & IPD",
      "Pharmacy & Laboratory",
      "Billing",
      "Medical Records",
    ],
    subSolutions: [
      { label: "Hospital Management System", href: "/services/hospital-management-system" },
      { label: "Clinic Management", href: "/services/clinic-management" },
    ],
    primaryCTA: {
      label: "Explore Healthcare Software",
      href: "/solutions/healthcare-software",
    },
  },
];