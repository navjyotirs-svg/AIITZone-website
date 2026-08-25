import {
  Factory,
  GraduationCap,
  HeartPulse,
  Hotel,
  Landmark,
  School,
  Stethoscope,
  Utensils,
} from "lucide-react";
import type { IndustryNavigationConfig } from "@/data/industries/industryTypes";

const img = (name: string) => `/images/${name}-premium.webp`;

/**
 * Single typed source of truth for the eight core industry entries shown in the
 * navbar mega dropdown, the /industries card grid, the mobile accordion and the
 * footer. Page-level content (challenges, modules, process, FAQs...) lives in
 * `industryPages.ts` keyed by the same `slug`.
 */
export const industryNavigation: IndustryNavigationConfig = [
  {
    id: "industry-restaurant",
    slug: "restaurant",
    category: "Hospitality",
    title: "Restaurant",
    tagline: "POS, kitchen, inventory, ordering and reporting solutions.",
    description:
      "POS billing, table service, kitchen workflows, takeaway, delivery, inventory and daily reporting for restaurants and cloud kitchens.",
    href: "/industries/restaurant",
    icon: Utensils,
    heroImage: img("restaurant-industry"),
    heroImageAlt: "Restaurant manager using a POS and kitchen management system during service",
    keySolutions: ["POS Billing", "Kitchen Display", "Inventory", "Daily Reports"],
  },
  {
    id: "industry-hotel",
    slug: "hotel",
    category: "Hospitality",
    title: "Hotel",
    tagline: "Reservations, rooms, guests, billing and property operations.",
    description:
      "Reservations, room status, guest profiles, front-desk billing, housekeeping and multi-property reporting for hotels and resorts.",
    href: "/industries/hotel",
    icon: Hotel,
    heroImage: img("hotel-industry"),
    heroImageAlt: "Hotel front-desk manager using reservation, guest and room management software",
    keySolutions: ["Reservations", "Room Status", "Guest CRM", "Billing"],
  },
  {
    id: "industry-school",
    slug: "school",
    category: "Education",
    title: "School",
    tagline: "Student management, attendance, fees, academics and communication.",
    description:
      "Student records, attendance, fees, examinations, timetable, transport and parent communication for K-12 schools and institutes.",
    href: "/industries/school",
    icon: School,
    heroImage: img("school-industry"),
    heroImageAlt: "School administration team reviewing student attendance, academic and fee dashboards",
    keySolutions: ["Admissions", "Fees", "Attendance", "Parent Portal"],
  },
  {
    id: "industry-college",
    slug: "college",
    category: "Education",
    title: "College",
    tagline: "Admissions, courses, examinations, fees and campus operations.",
    description:
      "Admissions, courses and departments, examinations, attendance, fees and placement coordination for degree and diploma colleges.",
    href: "/industries/college",
    icon: GraduationCap,
    heroImage: img("college-industry"),
    heroImageAlt: "College administrators using an academic, admission and examination dashboard",
    keySolutions: ["Admissions", "Exams", "Departments", "Accounts"],
  },
  {
    id: "industry-university",
    slug: "university",
    category: "Education",
    title: "University",
    tagline: "Multi-campus academics, administration, research and analytics.",
    description:
      "Multi-campus governance, credit and semester systems, examinations, research, hostels and consolidated institutional analytics.",
    href: "/industries/university",
    icon: Landmark,
    heroImage: img("university-industry"),
    heroImageAlt: "University administrative team reviewing multi-campus academic and institutional analytics",
    keySolutions: ["Multi-campus", "Approvals", "Analytics", "Role Access"],
  },
  {
    id: "industry-hospital",
    slug: "hospital",
    category: "Healthcare",
    title: "Hospital",
    tagline: "Patients, appointments, billing, pharmacy, laboratory and operations.",
    description:
      "Patient registration, OPD and IPD, bed management, pharmacy, laboratory, medical records and itemized billing for hospitals.",
    href: "/industries/hospital",
    icon: HeartPulse,
    heroImage: img("hospital-industry"),
    heroImageAlt: "Hospital administrators and medical staff using patient, appointment and operational dashboards",
    keySolutions: ["OPD/IPD", "Pharmacy", "Lab", "Patient Billing"],
  },
  {
    id: "industry-clinic",
    slug: "clinic",
    category: "Healthcare",
    title: "Clinic",
    tagline: "Appointments, patient records, prescriptions, billing and follow-ups.",
    description:
      "Appointment scheduling, consultation notes, prescriptions, billing, reminders and multi-doctor support for clinics and practices.",
    href: "/industries/clinic",
    icon: Stethoscope,
    heroImage: img("clinic-industry"),
    heroImageAlt: "Doctor and receptionist using appointment and patient-record software in a modern clinic",
    keySolutions: ["Appointments", "EMR", "Prescriptions", "Follow-ups"],
  },
  {
    id: "industry-manufacturing",
    slug: "manufacturing",
    category: "Manufacturing",
    title: "Manufacturing",
    tagline: "ERP, inventory, production, procurement, quality and dashboards.",
    description:
      "Manufacturing ERP with procurement, bill of materials, production planning, work orders, quality, costing and dispatch dashboards.",
    href: "/industries/manufacturing",
    icon: Factory,
    heroImage: img("manufacturing-industry"),
    heroImageAlt: "Manufacturing operations team reviewing production, inventory and procurement dashboards",
    keySolutions: ["Procurement", "Production", "Inventory", "Quality"],
  },
];
