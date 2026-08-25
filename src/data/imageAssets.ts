export type CardImageAsset = {
  title: string;
  slug: string;
  image: string;
  alt: string;
};

const imagePath = (fileName: string) => `/images/${fileName}-premium.webp`;

export const serviceImageAssets: CardImageAsset[] = [
  {
    title: "Website Development",
    slug: "website-development",
    image: imagePath("website-development"),
    alt: "Premium website development team photo",
  },
  {
    title: "E-Commerce Development",
    slug: "ecommerce-development",
    image: imagePath("ecommerce-development"),
    alt: "E-commerce dashboard and package fulfillment photo",
  },
  {
    title: "Restaurant Software",
    slug: "restaurant-software",
    image: imagePath("restaurant-software"),
    alt: "Restaurant POS and billing software photo",
  },
  {
    title: "Hotel Management Software",
    slug: "hotel-management-software",
    image: imagePath("hotel-management-software"),
    alt: "Hotel management software at reception photo",
  },
  {
    title: "School ERP",
    slug: "school-erp",
    image: imagePath("school-erp"),
    alt: "School ERP administration office photo",
  },
  {
    title: "College ERP",
    slug: "college-erp",
    image: imagePath("college-erp"),
    alt: "College ERP campus administration photo",
  },
  {
    title: "University ERP",
    slug: "university-erp",
    image: imagePath("university-erp"),
    alt: "University ERP administration photo",
  },
  {
    title: "Hospital Management System",
    slug: "hospital-management-system",
    image: imagePath("hospital-management"),
    alt: "Hospital management software reception photo",
  },
  {
    title: "Clinic Management",
    slug: "clinic-management",
    image: imagePath("clinic-management"),
    alt: "Clinic appointment and patient management photo",
  },
  {
    title: "CRM Development",
    slug: "crm-development",
    image: imagePath("crm-development"),
    alt: "CRM customer analytics dashboard photo",
  },
  {
    title: "ERP Development",
    slug: "erp-development",
    image: imagePath("erp-development"),
    alt: "Enterprise ERP analytics meeting photo",
  },
  {
    title: "HRMS",
    slug: "hrms",
    image: imagePath("hrms-software"),
    alt: "HRMS employee management dashboard photo",
  },
  {
    title: "Payroll Software",
    slug: "payroll-software",
    image: imagePath("payroll-software"),
    alt: "Payroll software finance desk photo",
  },
  {
    title: "Billing Software",
    slug: "billing-software",
    image: imagePath("billing-software"),
    alt: "Billing software invoice dashboard photo",
  },
  {
    title: "Inventory Software",
    slug: "inventory-software",
    image: imagePath("inventory-management"),
    alt: "Inventory management stockroom photo",
  },
  {
    title: "Warehouse Management",
    slug: "warehouse-management",
    image: imagePath("warehouse-management"),
    alt: "Warehouse stock management photo",
  },
  {
    title: "POS Software",
    slug: "pos-software",
    image: imagePath("pos-software"),
    alt: "Point of sale terminal software photo",
  },
  {
    title: "Mobile App Development",
    slug: "mobile-app-development",
    image: imagePath("mobile-app-development"),
    alt: "Mobile app development desk photo",
  },
  {
    title: "Android Apps",
    slug: "android-apps",
    image: imagePath("android-app-development"),
    alt: "Android application testing photo",
  },
  {
    title: "iOS Apps",
    slug: "ios-apps",
    image: imagePath("ios-app-development"),
    alt: "iOS application testing photo",
  },
  {
    title: "Desktop Applications",
    slug: "desktop-applications",
    image: imagePath("desktop-application-development"),
    alt: "Desktop application workstation photo",
  },
  {
    title: "Cloud Solutions",
    slug: "cloud-solutions",
    image: imagePath("cloud-solutions"),
    alt: "Cloud infrastructure monitoring photo",
  },
  {
    title: "AI Solutions",
    slug: "ai-solutions",
    image: imagePath("ai-solutions"),
    alt: "AI analytics dashboard team photo",
  },
  {
    title: "Automation",
    slug: "automation",
    image: imagePath("automation-solutions"),
    alt: "Business automation workflow dashboard photo",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    image: imagePath("digital-marketing"),
    alt: "Digital marketing analytics team photo",
  },
  {
    title: "SEO",
    slug: "seo",
    image: imagePath("seo-services"),
    alt: "SEO performance dashboard photo",
  },
  {
    title: "UI UX Design",
    slug: "ui-ux-design",
    image: imagePath("ui-ux-design"),
    alt: "UI UX design workspace photo",
  },
  {
    title: "Software Maintenance",
    slug: "software-maintenance",
    image: imagePath("software-maintenance"),
    alt: "Software maintenance monitoring photo",
  },
  {
    title: "Custom Software Development",
    slug: "custom-software-development",
    image: imagePath("custom-software-development"),
    alt: "Custom software development team photo",
  },
];

export const industryImageAssets: CardImageAsset[] = [
  {
    title: "Restaurant",
    slug: "restaurant",
    image: imagePath("restaurant-industry"),
    alt: "Restaurant operations software photo",
  },
  {
    title: "Hotel",
    slug: "hotel",
    image: imagePath("hotel-industry"),
    alt: "Hotel operations software photo",
  },
  {
    title: "School",
    slug: "school",
    image: imagePath("school-industry"),
    alt: "School administration software photo",
  },
  {
    title: "College",
    slug: "college",
    image: imagePath("college-industry"),
    alt: "College campus management software photo",
  },
  {
    title: "University",
    slug: "university",
    image: imagePath("university-industry"),
    alt: "University administration software photo",
  },
  {
    title: "Hospital",
    slug: "hospital",
    image: imagePath("hospital-industry"),
    alt: "Hospital operations software photo",
  },
  {
    title: "Clinic",
    slug: "clinic",
    image: imagePath("clinic-industry"),
    alt: "Clinic appointment software photo",
  },
  {
    title: "Manufacturing",
    slug: "manufacturing",
    image: imagePath("manufacturing-industry"),
    alt: "Manufacturing production dashboard photo",
  },
  {
    title: "Enterprise",
    slug: "enterprise",
    image: imagePath("enterprise-industry"),
    alt: "Enterprise operations dashboard photo",
  },
  {
    title: "Organization",
    slug: "organization",
    image: imagePath("organization-industry"),
    alt: "Organization management dashboard photo",
  },
  {
    title: "NGO",
    slug: "ngo",
    image: imagePath("ngo-industry"),
    alt: "NGO management dashboard photo",
  },
  {
    title: "Retail",
    slug: "retail",
    image: imagePath("retail-industry"),
    alt: "Retail shop software dashboard photo",
  },
  {
    title: "Logistics",
    slug: "logistics",
    image: imagePath("logistics-industry"),
    alt: "Logistics route tracking dashboard photo",
  },
  {
    title: "Real Estate",
    slug: "real-estate",
    image: imagePath("real-estate-industry"),
    alt: "Real estate CRM dashboard photo",
  },
  {
    title: "IT Company",
    slug: "it-company",
    image: imagePath("it-company-industry"),
    alt: "IT company operations dashboard photo",
  },
  {
    title: "Startup",
    slug: "startup",
    image: imagePath("startup-industry"),
    alt: "Startup product analytics dashboard photo",
  },
];

export const productImageAssets: CardImageAsset[] = [
  {
    title: "Restaurant POS",
    slug: "restaurant-pos",
    image: imagePath("restaurant-pos-software"),
    alt: "Restaurant POS product photo",
  },
  {
    title: "Restaurant Billing",
    slug: "restaurant-billing",
    image: imagePath("restaurant-billing-software"),
    alt: "Restaurant billing product photo",
  },
  {
    title: "Restaurant Inventory",
    slug: "restaurant-inventory",
    image: imagePath("restaurant-inventory-software"),
    alt: "Restaurant inventory product photo",
  },
  {
    title: "School ERP",
    slug: "school-erp",
    image: imagePath("school-erp-dashboard"),
    alt: "School ERP product photo",
  },
  {
    title: "College ERP",
    slug: "college-erp",
    image: imagePath("college-campus-dashboard"),
    alt: "College ERP product photo",
  },
  {
    title: "University ERP",
    slug: "university-erp",
    image: imagePath("university-administration-dashboard"),
    alt: "University ERP product photo",
  },
  {
    title: "Hospital Management",
    slug: "hospital-management",
    image: imagePath("hospital-operations-dashboard"),
    alt: "Hospital management product photo",
  },
  {
    title: "Clinic Software",
    slug: "clinic-software",
    image: imagePath("clinic-appointment-dashboard"),
    alt: "Clinic software product photo",
  },
  {
    title: "HRMS",
    slug: "hrms",
    image: imagePath("hrms-employee-dashboard"),
    alt: "HRMS product photo",
  },
  {
    title: "CRM",
    slug: "crm",
    image: imagePath("crm-dashboard"),
    alt: "CRM product photo",
  },
  {
    title: "Inventory",
    slug: "inventory",
    image: imagePath("warehouse-management-dashboard"),
    alt: "Inventory product photo",
  },
  {
    title: "Payroll",
    slug: "payroll",
    image: imagePath("payroll-software-dashboard"),
    alt: "Payroll product photo",
  },
  {
    title: "Accounting",
    slug: "accounting",
    image: imagePath("accounting-software"),
    alt: "Accounting software product photo",
  },
  {
    title: "Billing",
    slug: "billing",
    image: imagePath("billing-software-dashboard"),
    alt: "Billing product photo",
  },
  {
    title: "Custom ERP",
    slug: "custom-erp",
    image: imagePath("custom-erp-software"),
    alt: "Custom ERP product photo",
  },
];
