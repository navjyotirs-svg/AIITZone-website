import { ServicePageData } from "./serviceTypes";

export const businessSoftwareServices: ServicePageData[] = [
  {
    id: "erp-software",
    slug: "erp-software",
    category: "Business Software",
    title: "Custom ERP Software Development Company",
    eyebrow: "ERP Software",
    heroHeadline: "Connect your finance, operations, inventory, and sales in one secure platform",
    heroDescription: "We engineer custom ERP solutions tailored to your operational workflows, eliminating disconnected systems and providing centralized, real-time reports.",
    primaryCTA: "Request an ERP Consultation",
    secondaryCTA: "Book a Software Demo",
    heroImage: "/images/erp-development-premium.webp",
    heroImageAlt: "Unified enterprise resource planning dashboard and reporting system",
    overviewTitle: "Simplify multi-department operations",
    overviewDescription: [
      "Operating a business with fragmented, offline systems makes it impossible to track true inventory status, purchase pipelines, cash flows, and staff approvals.",
      "Our custom ERP systems consolidate your sales, inventory, procurement, human resources, accounting, and task workflows, allowing your leadership team to coordinate actions based on accurate data."
    ],
    problems: [
      { title: "Siloed data", description: "Finance, sales, and warehouse teams use different logs, causing tracking errors.", iconName: "Shuffle" },
      { title: "Manual reporting lag", description: "Compiling business reports takes days of manual Excel consolidation.", iconName: "Clock" },
      { title: "Approval delays", description: "Purchase and billing requests get stuck in offline email threads.", iconName: "Lock" }
    ],
    capabilities: [
      { title: "Financial Ledger", description: "Track ledger balances, expenses, tax logs, and cash accounts.", iconName: "BookOpen" },
      { title: "Procurement & Purchase", description: "Automate purchase orders, vendor rates, and approval cycles.", iconName: "ShoppingCart" },
      { title: "Inventory Coordination", description: "Real-time stock tracking across multiple branches and warehouses.", iconName: "Package" },
      { title: "Sales & Dispatch", description: "Log customer orders, generate shipping labels, and track delivery status.", iconName: "Truck" },
      { title: "Workflow Approvals", description: "Set automatic trigger rules for management sign-offs.", iconName: "CheckSquare" },
      { title: "Analytics Reports", description: "Consolidated, printable PDF dashboards showing department stats.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Unified Operations", description: "All departments use the same system, ensuring data consistency.", iconName: "Layers" },
      { title: "Fast Decisions", description: "Access real-time reports on sales, costs, and stock margins.", iconName: "Zap" },
      { title: "Controlled Leakage", description: "Granular access permissions and auditable logs prevent stock discrepancies.", iconName: "Shield" }
    ],
    useCases: [
      {
        title: "Multi-branch Retail Group",
        problem: "Group had separate database nodes for each warehouse, making inventory tracking difficult.",
        solution: "A cloud-centralized ERP system with automated stock transfers and dispatch rules.",
        benefit: "Stock reconciliation errors dropped by 95% and transfer log times fell to seconds."
      }
    ],
    process: [
      { step: 1, title: "Operational Discovery", description: "Auditing departmental workflows, user roles, and ledger rules." },
      { step: 2, title: "Database Mapping", description: "Structuring data entities, accounting ledgers, and purchase stages." },
      { step: 3, title: "Module Customization", description: "Coding database logic, user forms, and dashboard layouts." },
      { step: 4, title: "API Integration", description: "Connecting email/SMS triggers, payment gateways, and shipping APIs." },
      { step: 5, title: "Training & Launch", description: "Conducting user tests, training staff, and launching live systems." }
    ],
    technologies: ["Node.js", "React/Next.js", "PostgreSQL", "Docker", "AWS Cloud", "TypeScript"],
    deliverables: ["ERP blueprint layout", "Modular system codebase", "Custom database scripts", "User workflow guides", "Admin credentials"],
    industries: ["Manufacturing", "Logistics", "Retail", "Hospitality", "Education"],
    FAQs: [
      { question: "Can the ERP system handle multi-currency accounting?", answer: "Yes. We build custom multi-currency features with manual rate tables or live automated API connections for accurate tax reports." },
      { question: "Who maintains the ERP after deployment?", answer: "We provide comprehensive support agreements covering software updates, backups, bug fixes, and feature expansions." }
    ],
    relatedServiceSlugs: ["crm-development", "inventory-management", "api-integrations"]
  },
  {
    id: "crm-development",
    slug: "crm-development",
    category: "Business Software",
    title: "Custom CRM Development Company",
    eyebrow: "CRM Software",
    heroHeadline: "Convert more leads and automate your sales pipeline",
    heroDescription: "We build custom CRM solutions featuring automated lead routing, pipeline stages, follow-up alerts, and customer communication histories.",
    primaryCTA: "Plan Your Custom CRM",
    secondaryCTA: "Book a CRM Demo",
    heroImage: "/images/crm-development-premium.webp",
    heroImageAlt: "Custom sales pipeline CRM showing customer records and follow-ups",
    overviewTitle: "Never lose another customer query",
    overviewDescription: [
      "Relying on memory or manual note logs to follow up with potential clients leads to missed meetings, delayed quotes, and lost revenue.",
      "We design custom CRM platforms that capture inquiries from web forms, WhatsApp, and emails, assigning tasks automatically and tracking sales pipeline progress."
    ],
    problems: [
      { title: "Missed follow-ups", description: "Losing track of lead queries causes direct drops in conversion rates.", iconName: "PhoneOff" },
      { title: "No customer history", description: "Sales staff lack centralized logs of previous client interactions.", iconName: "FileX" },
      { title: "Desynced teams", description: "Inability to assign accounts causes duplicate client emails.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Automated Lead Capture", description: "Instantly ingest inquiries from websites, ads, and phone APIs.", iconName: "Download" },
      { title: "Sales Pipeline Stages", description: "Visual kanban boards to drag leads from query to closed status.", iconName: "Layers" },
      { title: "Task Alerts", description: "Auto-generate follow-up alerts and sync them with Google Calendar.", iconName: "Bell" },
      { title: "Communication History", description: "Consolidated logs showing emails, SMS, and notes in one client dashboard.", iconName: "MessageSquare" },
      { title: "Custom Quotations", description: "One-click PDF invoice and quotation generator directly from lead record.", iconName: "FileText" },
      { title: "Sales Team Metrics", description: "Track conversion rates, phone logs, and response times of team members.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Increased Sales", description: "No lead is forgotten, boosting conversion rates and customer satisfaction.", iconName: "TrendingUp" },
      { title: "Centralized Logs", description: "Sales managers get a clear overview of previous customer interactions.", iconName: "FolderOpen" },
      { title: "Higher Sales Speed", description: "Automated templates and reminders accelerate the sales cycle.", iconName: "Zap" }
    ],
    useCases: [
      {
        title: "B2B Professional Services",
        problem: "Sales representatives used separate diaries to log client calls, causing confusion.",
        solution: "A unified cloud CRM system with auto-assignment and notification logs.",
        benefit: "Lead response times dropped from 24 hours to 15 minutes, boosting sales by 30%."
      }
    ],
    process: [
      { step: 1, title: "Sales Analysis", description: "Analyzing target audience, query touchpoints, and sales steps." },
      { step: 2, title: "Layout Mapping", description: "Designing kanban layouts, contact forms, and email triggers." },
      { step: 3, title: "Core Engineering", description: "Coding frontend components, customer cards, and API backend routes." },
      { step: 4, title: "Integrations", description: "Connecting calendar APIs, Twilio SMS alerts, and lead capture hooks." },
      { step: 5, title: "Launch & Support", description: "Conducting user tests, onboarding sales teams, and launching CRM." }
    ],
    technologies: ["React", "Next.js", "Node.js", "TypeScript", "PostgreSQL", "Firebase"],
    deliverables: ["CRM wireframe layouts", "Modular codebase files", "Twilio API configuration setup", "Lead database scripts", "User guides"],
    industries: ["Professional Services", "Real Estate", "Startups", "Hospitality", "Education"],
    FAQs: [
      { question: "Can the CRM import data from Excel files?", answer: "Yes. We build secure CSV import and export modules with manual mapping steps to ensure easy migration." },
      { question: "Is the CRM accessible on mobile devices?", answer: "Yes, we design mobile-responsive dashboards, allowing sales staff to update logs on the go." }
    ],
    relatedServiceSlugs: ["erp-software", "api-integrations", "technical-support"]
  },
  {
    id: "hrms-development",
    slug: "hrms-development",
    category: "Business Software",
    title: "HRMS and Payroll Software Development",
    eyebrow: "HRMS Software",
    heroHeadline: "Simplify employee management, attendance, and payroll processing",
    heroDescription: "We build custom HRMS portals that automate attendance logging, payroll processing, leave requests, and performance evaluations.",
    primaryCTA: "Consult HRMS Engineers",
    secondaryCTA: "Book a Product Demo",
    heroImage: "/images/hrms-software-premium.webp",
    heroImageAlt: "Polished HRMS employee directory and salary processing dashboard",
    overviewTitle: "Streamline back-office HR administration",
    overviewDescription: [
      "Manually tracking paper logs for office check-ins, leaves, and salary structures wastes staff hours and causes errors.",
      "We design custom HRMS portals featuring biometric check-ins, automated salary processing, leave approvals, and employee profile records."
    ],
    problems: [
      { title: "Desynced logs", description: "Manual data entries for check-ins and check-outs lead to payroll delays.", iconName: "CalendarOff" },
      { title: "Manual salary math", description: "Calculating tax structures, bonuses, and leaves manually is error-prone.", iconName: "Calculator" },
      { title: "No self-service options", description: "HR teams spend time answering simple balance and slip questions.", iconName: "UserMinus" }
    ],
    capabilities: [
      { title: "Employee Directory", description: "Store contracts, profiles, resumes, and bank details securely.", iconName: "Folder" },
      { title: "Attendance & Leaves", description: "Log check-ins, leaves, holidays, and biometric data.", iconName: "CheckCircle" },
      { title: "Automated Payroll", description: "Automated calculations for tax structures, deductions, and bonuses.", iconName: "Calculator" },
      { title: "Employee Portal", description: "Self-service dashboard for pay slips, leave requests, and balance reviews.", iconName: "User" },
      { title: "Performance Reviews", description: "Bespoke feedback loops and evaluation templates.", iconName: "Award" },
      { title: "HR Compliance Logs", description: "Automate reports for local tax, insurance, and audit rules.", iconName: "FileSpreadsheet" }
    ],
    benefits: [
      { title: "Zero Administrative Stress", description: "Routine operations run on autopilot, reducing HR email backlogs.", iconName: "Coffee" },
      { title: "Faster Payroll Cycles", description: "Calculations are completed instantly on month-end.", iconName: "Zap" },
      { title: "Controlled Access", description: "Only authorized personnel can view sensitive payroll structures.", iconName: "Lock" }
    ],
    useCases: [
      {
        title: "Education Academy HRMS",
        problem: "Academy used separate registers for teacher attendance and payroll, causing billing errors.",
        solution: "Unified HRMS portal with automated check-in logs and salary calculations.",
        benefit: "Payroll processing time cut by 80% and data errors reduced to zero."
      }
    ],
    process: [
      { step: 1, title: "HR Audit", description: "Auditing shift structures, check-in methods, and tax rules." },
      { step: 2, title: "Schema Design", description: "Mapping employee profiles, holiday parameters, and database schemas." },
      { step: 3, title: "Module Development", description: "Coding leave approval logic, directories, and admin panels." },
      { step: 4, title: "Integration Phase", description: "Connecting biometric scanner APIs and cloud payroll systems." },
      { step: 5, title: "QA & Rollout", description: "Auditing payroll calculations, training staff, and launching HRMS portal." }
    ],
    technologies: ["React", "Node.js", "TypeScript", "PostgreSQL", "Biometric SDKs", "AWS"],
    deliverables: ["HRMS feature blueprint", "Code repository files", "Biometric mapping script", "Employee training manual", "Database schema layouts"],
    industries: ["Education", "Professional Services", "Logistics", "Hospitality"],
    FAQs: [
      { question: "Can the HRMS integrate with biometric face scanners?", answer: "Yes, we integrate with devices using TCP/IP protocols or local APIs to sync check-ins automatically." },
      { question: "Does the system support complex shift schedules?", answer: "Yes, we design custom shift calendars with dynamic grace-period check rules for flexible shifts." }
    ],
    relatedServiceSlugs: ["erp-software", "custom-software-development", "technical-support"]
  },
  {
    id: "restaurant-software",
    slug: "restaurant-software",
    category: "Business Software",
    title: "Restaurant Management Software Company",
    eyebrow: "Restaurant Software",
    heroHeadline: "Consolidate your POS billing, kitchen tickets, and inventory operations",
    heroDescription: "We build high-performance restaurant POS software featuring multi-table billing, kitchen order tickets (KOT), recipe inventory tracking, and sales analytics.",
    primaryCTA: "Plan Your POS System",
    secondaryCTA: "Book a Live Demo",
    heroImage: "/images/restaurant-software-premium.webp",
    heroImageAlt: "Restaurant POS terminal displaying table layouts, billing, and menus",
    overviewTitle: "Ditch slow POS systems and paper tickets",
    overviewDescription: [
      "Slow POS checkouts and manual kitchen tickets lead to long customer wait times, order errors, and incorrect inventory tracking.",
      "We design custom restaurant software that links POS billing, table screens, kitchen order displays, recipe inventories, and sales reports in one system."
    ],
    problems: [
      { title: "Order processing lag", description: "Waiters spend time writing down and manually delivering KOTs.", iconName: "Clock" },
      { title: "Ingredient theft", description: "Lack of recipe-level stock tracking leads to ingredient leakage.", iconName: "AlertTriangle" },
      { title: "Desynced branches", description: "Multi-location groups cannot view consolidated sales reports.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Multi-Table POS Billing", description: "Fast, single-click table selection, order modification, and invoice generation.", iconName: "Store" },
      { title: "Kitchen Order Display", description: "Dynamic kitchen screens replacing paper tickets for chefs.", iconName: "Monitor" },
      { title: "Recipe Inventory Tracking", description: "Automatic stock deductions for ingredients on POS checkouts.", iconName: "Package" },
      { title: "Multi-Branch Management", description: "Centralized control panels to edit menus and view branch reports.", iconName: "Building" },
      { title: "Digital Wallet Integration", description: "Razorpay, Paytm, UPI, and credit card POS sync.", iconName: "CreditCard" },
      { title: "Daily Sales Reports", description: "Instant PDF summaries showing category sales, costs, and payment modes.", iconName: "FileText" }
    ],
    benefits: [
      { title: "Faster Table Turnovers", description: "KOTs appear on kitchen screens instantly, accelerating service.", iconName: "Zap" },
      { title: "Controlled Leakage", description: "Recipe-level tracking logs precise usage, minimizing waste.", iconName: "Shield" },
      { title: "Clear Business Metrics", description: "Consolidated sales data is accessible from any device.", iconName: "TrendingUp" }
    ],
    useCases: [
      {
        title: "15-Outlet Quick Service Chain",
        problem: "Chain had separate offline billing tools, making multi-outlet inventory tracking impossible.",
        solution: "A cloud POS system with central menu control and real-time inventory tracking.",
        benefit: "Menu edits updated across all outlets instantly, and inventory leakage fell by 18%."
      }
    ],
    process: [
      { step: 1, title: "Operation Study", description: "Reviewing kitchen setup, menu structure, and checkout steps." },
      { step: 2, title: "Database & UI Design", description: "Mapping table layouts, menu categories, and recipe tables." },
      { step: 3, title: "Frontend & Backend Dev", description: "Coding the local POS billing screen and backend API routes." },
      { step: 4, title: "Integration Phase", description: "Connecting KOT screens, local receipt printers, and payment cards." },
      { step: 5, title: "Onsite QA & Launch", description: "Bi-directional stress tests, device checks, and outlet launch." }
    ],
    technologies: ["React", "Node.js", "Electron", "PostgreSQL", "WebSocket", "AWS"],
    deliverables: ["POS interface layouts", "Desktop Electron app build", "Backend cloud API code", "Receipt printer scripts", "Admin credentials"],
    industries: ["Hospitality", "Startups", "Retail"],
    FAQs: [
      { question: "Will the POS work offline if the internet drops?", answer: "Yes, we use a local SQLite cache. The POS processes bills offline and syncs data to the cloud once connection is restored." },
      { question: "Does the system support delivery app integrations?", answer: "Yes, we integrate with Zomato and Swiggy APIs to centralize online and dine-in orders on one screen." }
    ],
    relatedServiceSlugs: ["billing-pos-software", "inventory-management", "custom-software-development"]
  },
  {
    id: "inventory-management",
    slug: "inventory-management",
    category: "Business Software",
    title: "Inventory Management Software Development",
    eyebrow: "Inventory Software",
    heroHeadline: "Real-time stock visibility across all warehouses and channels",
    heroDescription: "We build custom inventory management software featuring multi-warehouse tracking, batch control, barcode scanning, and auto-reorder alerts.",
    primaryCTA: "Consult Inventory Experts",
    secondaryCTA: "Book a Product Demo",
    heroImage: "/images/inventory-management-premium.webp",
    heroImageAlt: "Operations manager checking warehouse inventory levels on tablet",
    overviewTitle: "Optimize your stock levels",
    overviewDescription: [
      "Holding excess inventory ties up working capital, while stockouts lead to delayed dispatches, cancelled orders, and frustrated clients.",
      "We design custom inventory software that logs stock movements, tracks batches, auto-generates purchase requisitions, and integrates with barcode scanners."
    ],
    problems: [
      { title: "Double-entry lag", description: "Recording stock transfers manually across different nodes leads to tracking errors.", iconName: "Shuffle" },
      { title: "Batch wastage", description: "Inability to track batch expiry dates leads to material waste.", iconName: "TrendingDown" },
      { title: "Desynced warehouses", description: "Staff are unsure which facility contains the required parts.", iconName: "FileSearch" }
    ],
    capabilities: [
      { title: "Multi-Warehouse Stock", description: "Track inventory quantities, bins, and allocations across facilities.", iconName: "Building" },
      { title: "Batch & Serial Tracking", description: "Assign unique IDs to batches to track movement and expiry dates.", iconName: "Layers" },
      { title: "Barcode Scanner Sync", description: "Instantly update inventory records using USB/Bluetooth barcode scanners.", iconName: "Cpu" },
      { title: "Reorder Point Alerts", description: "Auto-generate purchase requests when stock falls below set levels.", iconName: "Bell" },
      { title: "Inter-Warehouse Transfers", description: "Audited stock movement trails with approval workflows.", iconName: "Shuffle" },
      { title: "Valuation Reports", description: "Instant calculations for FIFO/LIFO valuations and profit margins.", iconName: "FileSpreadsheet" }
    ],
    benefits: [
      { title: "Optimized Cash Flow", description: "Maintains optimal stock levels, freeing up cash for operations.", iconName: "CreditCard" },
      { title: "Zero Dispatch Delays", description: "Accurate stock data ensures you only sell available items.", iconName: "Zap" },
      { title: "Auditable Log Trails", description: "Every stock movement is recorded with timestamp and username.", iconName: "Shield" }
    ],
    useCases: [
      {
        title: "Hardware Manufacturing Company",
        problem: "Company manually logged raw materials, causing production halts.",
        solution: "Custom inventory management platform with reorder alerts and barcode scanners.",
        benefit: "Material shortages dropped by 95% and stock taking time decreased from days to hours."
      }
    ],
    process: [
      { step: 1, title: "Inventory Audit", description: "Analyzing barcode types, bin structures, and batch parameters." },
      { step: 2, title: "Database Schema Design", description: "Mapping stock units, warehouses, transfers, and ledger entries." },
      { step: 3, title: "Module Development", description: "Coding barcode workflows, transfer approval logic, and alerts." },
      { step: 4, title: "Integration Phase", description: "Integrating barcode scanners, ERP APIs, and billing pathways." },
      { step: 5, title: "QA & Deployment", description: "Bi-directional stress tests, training warehouse teams, and launching portal." }
    ],
    technologies: ["Node.js", "React/Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
    deliverables: ["Inventory layout blueprint", "Complete system codebase", "Barcode lookup scripts", "Employee training manual", "Database schemas"],
    industries: ["Logistics", "Retail", "Manufacturing"],
    FAQs: [
      { question: "Can the system work with existing hand-held scanners?", answer: "Yes, our web and desktop interfaces accept keyboard-wedge inputs from standard USB/Bluetooth barcode devices." },
      { question: "Does the software support FIFO stock valuation?", answer: "Yes, our database automatically uses First-In, First-Out (FIFO) calculations for batch valuations and tax audits." }
    ],
    relatedServiceSlugs: ["erp-software", "billing-pos-software", "custom-software-development"]
  },
  {
    id: "billing-pos-software",
    slug: "billing-pos-software",
    category: "Business Software",
    title: "Billing and POS Software Development",
    eyebrow: "Billing & POS",
    heroHeadline: "Accelerate your counter checkouts and simplify GST billing",
    heroDescription: "We build custom POS billing systems featuring single-click invoice generation, barcode catalog lookup, multi-mode payments, and daily closing reports.",
    primaryCTA: "Consult POS Developers",
    secondaryCTA: "Book a POS Demo",
    heroImage: "/images/pos-software-premium.webp",
    heroImageAlt: "Polished retail POS screen and checkout counter database",
    overviewTitle: "Fast, reliable checkout systems",
    overviewDescription: [
      "Slow, unresponsive billing screens lead to long checkout lines, customer frustration, and manual inventory sync errors.",
      "We design custom POS billing systems with barcode scanners, tax rules, offline support, receipt printer connections, and daily sales dashboards."
    ],
    problems: [
      { title: "Checkout queues", description: "Slow catalog queries cause checkout delays during peak hours.", iconName: "Clock" },
      { title: "Complex tax audits", description: "Calculating IGST/CGST/SGST manually for invoices leads to audit errors.", iconName: "Calculator" },
      { title: "Desynced registers", description: "Managers struggle to reconcile cash registers with sales logs.", iconName: "AlertCircle" }
    ],
    capabilities: [
      { title: "Fast Checkout POS", description: "Barcode scans add items to invoices instantly, ensuring quick checkouts.", iconName: "Zap" },
      { title: "GST-Ready Invoices", description: "Automated calculations for local and interstate GST rules.", iconName: "FileSpreadsheet" },
      { title: "Product Catalog Search", description: "Optimized database queries for instant item search.", iconName: "Search" },
      { title: "Multi-Mode Payments", description: "Reconcile Cash, Cards, Paytm, and UPI payments in one invoice.", iconName: "CreditCard" },
      { title: "Receipt Printer Setup", description: "Connect with ESC/POS thermal printers for instant receipts.", iconName: "Printer" },
      { title: "Daily Cash Closing", description: "Auto-generate register balance sheets on day-end.", iconName: "Briefcase" }
    ],
    benefits: [
      { title: "Faster Checkouts", description: "Optimized catalog lookups speed up counter checkouts.", iconName: "Zap" },
      { title: "Error-Free Accounting", description: "Automated tax and balance calculations reduce manual audits.", iconName: "CheckCircle" },
      { title: "Accurate Cash Records", description: "Reconcile daily card, cash, and online receipts instantly.", iconName: "Folder" }
    ],
    useCases: [
      {
        title: "Multi-store Retail Chain",
        problem: "Chain had separate billing logs, making daily cash reconciliation difficult.",
        solution: "A unified cloud POS billing system with central inventory controls.",
        benefit: "Reconciliation time dropped from hours to seconds, and inventory logs remained synced."
      }
    ],
    process: [
      { step: 1, title: "Hardware Audit", description: "Reviewing barcode devices, receipt printers, and cash drawers." },
      { step: 2, title: "Catalog Design", description: "Structuring inventory items, GST brackets, and price tables." },
      { step: 3, title: "POS Development", description: "Coding the checkout interface and backend calculation routes." },
      { step: 4, title: "Device Integration", description: "Connecting ESC/POS thermal printers and barcode scanners." },
      { step: 5, title: "QA & Rollout", description: "Testing offline states, auditing tax calculations, and launching POS." }
    ],
    technologies: ["React", "Node.js", "Electron", "SQLite", "PostgreSQL", "AWS"],
    deliverables: ["POS interface layouts", "Desktop POS app build", "Backend cloud API code", "Thermal receipt templates", "User guides"],
    industries: ["Retail", "Logistics", "Hospitality"],
    FAQs: [
      { question: "Will the POS work offline if the internet drops?", answer: "Yes, we use a local SQLite cache. The POS processes bills offline and syncs data to the cloud once connection is restored." },
      { question: "Does the system support delivery app integrations?", answer: "Yes, we integrate with Zomato and Swiggy APIs to centralize online and dine-in orders on one screen." }
    ],
    relatedServiceSlugs: ["restaurant-software", "inventory-management", "custom-software-development"]
  }
];
