import { ServicePageData } from "./serviceTypes";

export const coreDevelopmentServices: ServicePageData[] = [
  {
    id: "website-development",
    slug: "website-development",
    category: "Core Development",
    title: "Website Development Company in Gurugram",
    eyebrow: "Website Development",
    heroHeadline: "High-performance websites designed for conversion and brand trust",
    heroDescription: "We build secure, responsive Next.js websites that load instantly, rank higher on Google, and convert casual visitors into qualified business leads.",
    primaryCTA: "Plan Your Website Project",
    secondaryCTA: "Request a Free Quote",
    heroImage: "/images/website-development-premium.webp",
    heroImageAlt: "Responsive marketing website layout displayed across multiple screens",
    overviewTitle: "Why standard template websites hold your business back",
    overviewDescription: [
      "Slow load times, broken layouts, and poor mobile readability directly hurt your brand's credibility. If your website takes more than 3 seconds to load, over 50% of your visitors will leave before seeing your offerings.",
      "AIITZone designs custom corporate websites from scratch. We combine modern design systems, clean code, SEO schema markup, and optimized conversion pathways to ensure your site functions as an active marketing engine 24/7."
    ],
    problems: [
      { title: "Slow page speed", description: "Heavy templates cause high bounce rates and hurt Google rankings.", iconName: "ZapOff" },
      { title: "Poor lead capture", description: "Complex contact forms and lack of CTA focus result in lost conversions.", iconName: "UserX" },
      { title: "Insecure platforms", description: "Unmaintained legacy builders are highly vulnerable to hacks and spam.", iconName: "ShieldOff" }
    ],
    capabilities: [
      { title: "Corporate Websites", description: "Polished corporate presence demonstrating business trust and experience.", iconName: "Building" },
      { title: "Next.js & React Build", description: "Blazing fast load times with static generation and server rendering.", iconName: "Code" },
      { title: "SEO Foundation", description: "Structured metadata, schema markups, XML sitemaps, and speed tweaks.", iconName: "Search" },
      { title: "Lead Form Funnels", description: "Optimized user conversion pathways to increase direct lead flow.", iconName: "FileText" },
      { title: "Analytics Tracking", description: "Google Tag Manager, Google Analytics 4, and conversion logs.", iconName: "BarChart" },
      { title: "CMS Integrations", description: "Easy-to-use content portals like headless WordPress or Sanity.", iconName: "Settings" }
    ],
    benefits: [
      { title: "Reduced Bounce Rates", description: "Fast-loading pages keep visitors engaged and browsing.", iconName: "Zap" },
      { title: "Increased Leads", description: "Clear visual hierarchy and direct CTAs drive form submissions.", iconName: "Users" },
      { title: "Zero Hosting Stress", description: "Deployed on secure, highly reliable cloud infrastructures.", iconName: "Cloud" }
    ],
    useCases: [
      {
        title: "Enterprise Logistics Site",
        problem: "A major logistics provider was losing leads due to a slow, non-responsive site.",
        solution: "A modern Next.js site featuring inline tracking links and optimized query forms.",
        benefit: "Page load time decreased by 60% and query submissions increased by 38%."
      }
    ],
    process: [
      { step: 1, title: "Discovery", description: "Understanding your audience, branding, and conversion goals." },
      { step: 2, title: "UI/UX Design", description: "Figma wireframes and high-fidelity layouts for mobile/desktop." },
      { step: 3, title: "Development", description: "Writing clean, modular Next.js code with Tailwind CSS styling." },
      { step: 4, title: "SEO & Form Setup", description: "Integrating lead capture funnels and testing Google Analytics." },
      { step: 5, title: "QA & Launch", description: "Cross-device performance testing, speed optimization, and deployment." }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"],
    deliverables: ["Responsive Figma layouts", "Optimized Next.js codebase", "Lead database integrations", "GA4 and GTM setups", "SEO baseline audit"],
    industries: ["Logistics", "Education", "Real Estate", "Professional Services", "Recruitment"],
    FAQs: [
      { question: "How long does a website project take?", answer: "A corporate website usually takes 3 to 6 weeks depending on page counts, copy requirements, and approval speeds." },
      { question: "Will my website be mobile responsive?", answer: "Yes, every website we build is fully responsive, looking and performing perfectly on mobile, tablet, and desktop screens." },
      { question: "Can I update the content myself after launch?", answer: "Yes, we can integrate a headless Content Management System (CMS) that allows your team to edit text, upload blogs, and add team bios easily." }
    ],
    relatedServiceSlugs: ["seo-optimization", "landing-page-development", "website-maintenance"]
  },
  {
    id: "web-application-development",
    slug: "web-application-development",
    category: "Core Development",
    title: "Web Application Development Services",
    eyebrow: "Web Applications",
    heroHeadline: "Scalable cloud applications built to automate your operations",
    heroDescription: "We build secure dashboards, client portals, and bespoke workflow systems that centralize business processes and eliminate manual Excel sheets.",
    primaryCTA: "Discuss Your App Idea",
    secondaryCTA: "Request Technical Consultation",
    heroImage: "/images/custom-software-development-premium.webp",
    heroImageAlt: "Polished web application dashboard showing real-time statistics",
    overviewTitle: "Ditch legacy software for tailored web platforms",
    overviewDescription: [
      "Using fragmented tools or spreadsheets to manage daily operations causes communication leaks, double-entry errors, and lack of real-time management visibility.",
      "We design custom web applications with clear user permissions, relational databases, responsive dashboards, and API connections, ensuring your back-office and field teams stay synced."
    ],
    problems: [
      { title: "Fragmented systems", description: "Using separate tools for billing, inventory, and operations wastes time.", iconName: "Shuffle" },
      { title: "Excel dependency", description: "Manual spreadsheet updates lead to tracking errors and data loss.", iconName: "FileSpreadsheet" },
      { title: "No mobile access", description: "Legacy software cannot be operated by field staff on the go.", iconName: "Smartphone" }
    ],
    capabilities: [
      { title: "Custom Dashboards", description: "Unified control panels displaying real-time operational metrics.", iconName: "BarChart" },
      { title: "Client Portals", description: "Secure, login-guaranteed panels for customer self-service.", iconName: "Users" },
      { title: "Role-Based Access", description: "Granular permissions for admin, staff, and customers.", iconName: "Shield" },
      { title: "RESTful API Dev", description: "Robust API structures connecting web, mobile, and third-party systems.", iconName: "Link" },
      { title: "Database Architecture", description: "Optimized relational (PostgreSQL) and NoSQL database schemas.", iconName: "Database" },
      { title: "Cloud Scale", description: "Auto-scaling deployment on AWS or Google Cloud platforms.", iconName: "Cloud" }
    ],
    benefits: [
      { title: "Centralized Workflows", description: "Everything happens in one place, from requests to final billing.", iconName: "Briefcase" },
      { title: "Real-time Visibility", description: "Management gets immediate stats on operations and team productivity.", iconName: "Eye" },
      { title: "Reduced Manual Overhead", description: "Automated calculations and notifications speed up daily tasks.", iconName: "Cpu" }
    ],
    useCases: [
      {
        title: "B2B Vendor Portal",
        problem: "A distributor managed vendor orders and approvals manually via WhatsApp.",
        solution: "A custom vendor portal featuring automated order entries, status tracking, and invoicing.",
        benefit: "Order processing time dropped by 75% and invoice reconciliation errors fell to zero."
      }
    ],
    process: [
      { step: 1, title: "Requirement Mapping", description: "Defining system modules, user personas, and data schemas." },
      { step: 2, title: "Database & UI Design", description: "Wireframing the layout and mapping database tables." },
      { step: 3, title: "Frontend & Backend Dev", description: "Coding the logic using React/Next.js and Node.js backend APIs." },
      { step: 4, title: "API Integration", description: "Connecting databases, authentication gateways, and payment routes." },
      { step: 5, title: "QA, Audit & Launch", description: "Performance testing under load, code review, and cloud deployment." }
    ],
    technologies: ["Next.js", "Node.js", "Express", "TypeScript", "PostgreSQL", "AWS"],
    deliverables: ["Product specification doc", "Frontend code repository", "Backend API routes", "Database schema layouts", "Cloud setup logs"],
    industries: ["Logistics", "Startups", "Professional Services", "E-commerce"],
    FAQs: [
      { question: "Can the web app integrate with my existing CRM?", answer: "Yes. We specialize in building secure API connectors to sync data between your new web app and tools like HubSpot, Salesforce, or custom ERPs." },
      { question: "How do you handle application security?", answer: "We implement standard security guardrails including HTTPS, JWT-based user authentication, role-based access control (RBAC), SQL injection guards, and automatic cloud backups." }
    ],
    relatedServiceSlugs: ["custom-software-development", "api-integrations", "cloud-solutions"]
  },
  {
    id: "mobile-app-development",
    slug: "mobile-app-development",
    category: "Core Development",
    title: "Mobile App Development Company in Gurugram",
    eyebrow: "Mobile Apps",
    heroHeadline: "High-performance iOS and Android applications",
    heroDescription: "We build polished native and cross-platform (Flutter/React Native) mobile apps that engage customers and keep your field team connected.",
    primaryCTA: "Discuss Your App Project",
    secondaryCTA: "Book a Tech Demo",
    heroImage: "/images/mobile-app-development-premium.webp",
    heroImageAlt: "Developers designing and testing cross-platform mobile apps",
    overviewTitle: "Bridge the gap with customer-ready mobile apps",
    overviewDescription: [
      "Mobile access is no longer a luxury. Customers expect immediate service through secure mobile apps, and field staff require offline-ready tools to log daily operations.",
      "We design mobile apps with smooth navigation, push notifications, offline local databases, GPS tracking, and secure backends, guiding you through store deployment and maintenance."
    ],
    problems: [
      { title: "Laggy interfaces", description: "Slow mobile loads frustrate users and lead to immediate app uninstalls.", iconName: "ZapOff" },
      { title: "No offline support", description: "App crashes when field workers lose internet connection in remote zones.", iconName: "WifiOff" },
      { title: "Store rejection", description: "Failing to meet strict Google/Apple submission guidelines delays launch.", iconName: "HelpCircle" }
    ],
    capabilities: [
      { title: "React Native Apps", description: "Single-codebase cross-platform development for faster iOS & Android launch.", iconName: "Code" },
      { title: "Flutter Development", description: "Smooth interfaces and rapid UI customisation.", iconName: "Cpu" },
      { title: "Offline Storage", description: "SQLite local databases to log records without internet access.", iconName: "Database" },
      { title: "Push Notification Funnels", description: "Engage users with target alerts using Firebase.", iconName: "MessageSquare" },
      { title: "Location Tracking", description: "GPS mapping and routes for logistics and delivery apps.", iconName: "MapPin" },
      { title: "App Store Publishing", description: "End-to-end guidance for Apple App Store and Google Play submissions.", iconName: "UploadCloud" }
    ],
    benefits: [
      { title: "Higher User Engagement", description: "Push notifications and home screen presence drive regular interactions.", iconName: "Smartphone" },
      { title: "Empowered Field Teams", description: "Workers can log data, scan barcodes, and capture signatures anywhere.", iconName: "CheckCircle" },
      { title: "Secure Data Sync", description: "Data auto-syncs securely with central databases upon internet reconnection.", iconName: "Cloud" }
    ],
    useCases: [
      {
        title: "Field Service Log System",
        problem: "Inspection reports were logged on papers and manually entered at the office next day.",
        solution: "Offline-ready React Native app with local image uploads and automated sync features.",
        benefit: "Field data available on dashboards immediately, saving 15 staff hours weekly."
      }
    ],
    process: [
      { step: 1, title: "UX Wireframing", description: "Interactive Figma design focused on touch points and thumb zones." },
      { step: 2, title: "API Development", description: "Building secure backend endpoints to connect database records." },
      { step: 3, title: "Mobile Coding", description: "Writing cross-platform mobile logic with Flutter or React Native." },
      { step: 4, title: "System Integrations", description: "Setting up Google Maps, push notifications, and payment gateways." },
      { step: 5, title: "App Store Launch", description: "Deploying apps to Apple TestFlight, Google Play console, and live stores." }
    ],
    technologies: ["React Native", "Flutter", "TypeScript", "Node.js", "Firebase", "PostgreSQL"],
    deliverables: ["Polished UI layouts in Figma", "React Native/Flutter app codebase", "API backend codebase", "App Store build files", "Data sync logs"],
    industries: ["Logistics", "Hospitality", "Startups", "Education"],
    FAQs: [
      { question: "Should I build a hybrid app or native app?", answer: "For 90% of business applications, hybrid development (React Native or Flutter) is the ideal choice. It allows you to build once and launch on both iOS and Android, saving 40% in cost and time." },
      { question: "How long does it take to get approved on the App Store?", answer: "Google Play usually takes 3 to 7 days to approve apps. Apple App Store reviews are typically completed in 2 to 4 days, provided the app conforms fully to their design and privacy guidelines." }
    ],
    relatedServiceSlugs: ["web-application-development", "api-integrations", "technical-support"]
  },
  {
    id: "custom-software-development",
    slug: "custom-software-development",
    category: "Core Development",
    title: "Custom Software Development Company",
    eyebrow: "Custom Software",
    heroHeadline: "Bespoke software built for your workflows—not the other way around",
    heroDescription: "We engineer secure, scalable, and custom-designed business software that fits your specific data fields, operations, and legacy systems.",
    primaryCTA: "Consult Our Engineers",
    secondaryCTA: "Book a Project Call",
    heroImage: "/images/custom-software-development-premium.webp",
    heroImageAlt: "Custom software architecture map showing workflows and modules",
    overviewTitle: "Custom software: The ultimate operational advantage",
    overviewDescription: [
      "Rigid off-the-shelf software forces you to change your workflows, charge extra monthly licenses, and trap your data. It does not scale as your business grows.",
      "Our team designs software around your specific operations. You get full code ownership, zero per-user licensing fees, custom dashboard layouts, and scalable architectures built to last."
    ],
    problems: [
      { title: "User licensing fees", description: "Paying monthly fees for every new employee adds massive overhead.", iconName: "CreditCard" },
      { title: "Rigid workflows", description: "Ready-made software cannot adapt to your custom approval chains.", iconName: "Lock" },
      { title: "Legacy bottlenecks", description: "Older systems fail to connect with modern messaging or CRM databases.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Bespoke System Dev", description: "Design modules from scratch for finance, HR, logistics, or operations.", iconName: "Code" },
      { title: "Legacy Migration", description: "Port legacy offline databases securely to modern web architectures.", iconName: "RefreshCw" },
      { title: "Custom BI Reports", description: "Bespoke query builders to generate PDF reports and xls data exports.", iconName: "FileText" },
      { title: "Role-Based Access", description: "Precise permissions to shield sensitive customer and payment databases.", iconName: "Shield" },
      { title: "Payment Gateways", description: "Integrating checkout routes like Razorpay, PayU, and international cards.", iconName: "ShoppingCart" },
      { title: "API Microservices", description: "Clean API models that separate different business modules.", iconName: "Layers" }
    ],
    benefits: [
      { title: "100% Code Ownership", description: "You own the complete codebase intellectual property with zero licensing fees.", iconName: "Award" },
      { title: "Matches Your Operations", description: "Modules conform exactly to your terms, workflows, and hierarchies.", iconName: "GitMerge" },
      { title: "Secure and Scalable", description: "Built with modern frameworks designed to handle millions of transactions.", iconName: "Zap" }
    ],
    useCases: [
      {
        title: "Logistics ERP System",
        problem: "Logistics provider had separate tools for driver billing, fleet log, and customer orders.",
        solution: "A unified custom ERP system linking fleet logs, automated route billing, and accounts.",
        benefit: "Unified driver bills generated instantly on trip completion, cutting billing lag by 90%."
      }
    ],
    process: [
      { step: 1, title: "Discovery Sprint", description: "Mapping user paths, database entities, and project goals." },
      { step: 2, title: "Software Architecture", description: "Designing database tables, API structures, and Figma wireframes." },
      { step: 3, title: "Core Engineering", description: "Developing responsive frontend code and robust backend API logic." },
      { step: 4, title: "Integrations & API", description: "Connecting databases, SMS gateways, and cloud storage systems." },
      { step: 5, title: "UAT & Deployment", description: "User acceptance testing, security audits, and cloud deployment." }
    ],
    technologies: ["Node.js", "React/Next.js", "TypeScript", "PostgreSQL", "Docker", "AWS"],
    deliverables: ["Architecture blueprint docs", "Complete source code files", "Relational database scripts", "API reference documentation", "User training guide"],
    industries: ["Logistics", "Education", "Healthcare", "Hospitality", "Startups"],
    FAQs: [
      { question: "Who owns the software source code?", answer: "You do. Upon project completion and launch, we hand over full ownership of the source code repository, assets, and database schemas directly to your company." },
      { question: "Can you customize the software as our business grows?", answer: "Yes. Because we build using modular MVC and microservice architectures, adding new columns, fields, or integrations down the line is fast and straightforward." }
    ],
    relatedServiceSlugs: ["web-application-development", "erp-software", "database-development"]
  },
  {
    id: "ecommerce-development",
    slug: "ecommerce-development",
    category: "Core Development",
    title: "E-Commerce Development Services",
    eyebrow: "E-Commerce",
    heroHeadline: "Convert browsers into buyers with lightning-fast e-commerce stores",
    heroDescription: "We build secure, optimized e-commerce platforms with smooth checkouts, robust catalogs, real-time inventory sync, and CRM integrations.",
    primaryCTA: "Start Your E-Commerce Store",
    secondaryCTA: "Book a Platform Demo",
    heroImage: "/images/ecommerce-development-premium.webp",
    heroImageAlt: "Modern e-commerce dashboard showing catalog management and orders",
    overviewTitle: "Capture every sales opportunity",
    overviewDescription: [
      "Slow page speeds, confusing checkout pages, and hidden shipping charges account for over 70% of shopping cart abandonments in online retail.",
      "AIITZone builds high-performance e-commerce platforms that load under 2 seconds. We design intuitive checkout experiences, integrate reliable payment channels, and link inventory systems directly."
    ],
    problems: [
      { title: "Cart abandonment", description: "Complex, slow checkouts frustrate buyers and lead to lost sales.", iconName: "ShoppingCart" },
      { title: "Desynced inventory", description: "Customers order out-of-stock items, causing refunds and complaints.", iconName: "RefreshCw" },
      { title: "Unoptimized mobile UX", description: "Poor mobile catalogs prevent shopping on phones.", iconName: "Smartphone" }
    ],
    capabilities: [
      { title: "Custom Storefronts", description: "Stunning, conversion-focused e-commerce designs.", iconName: "Code" },
      { title: "Payment Integration", description: "Razorpay, PayU, Stripe, UPI, and cash-on-delivery options.", iconName: "CreditCard" },
      { title: "Catalog Systems", description: "Manage thousands of products, variants, sizes, and pricing easily.", iconName: "Layers" },
      { title: "Real-Time Stock Sync", description: "Automated warehouse database updates on order placement.", iconName: "RefreshCw" },
      { title: "Discount & Coupon Engine", description: "Flexible rules to set up seasonal promos and coupons.", iconName: "Percent" },
      { title: "Order Management", description: "Consolidated dispatch status tracking and auto-updates.", iconName: "Package" }
    ],
    benefits: [
      { title: "Lower Cart Bounce", description: "Fast, single-page checkouts reduce abandoned carts.", iconName: "Zap" },
      { title: "Automated Operations", description: "Auto-generated bills, shipping slips, and stock adjustments.", iconName: "Settings" },
      { title: "Higher Average Order Value", description: "Integrated upsell widgets and related product suggestions.", iconName: "TrendingUp" }
    ],
    useCases: [
      {
        title: "B2C Fashion Store Launch",
        problem: "An apparel label had high traffic but low conversions due to a slow Shopify layout.",
        solution: "Custom Next.js headless e-commerce store with optimized image loads and single-page checkout.",
        benefit: "Conversion rates increased by 42% and site loading time dropped from 4.8s to 1.6s."
      }
    ],
    process: [
      { step: 1, title: "UX Layout Design", description: "Mapping product grids, filters, cart, and checkout flow." },
      { step: 2, title: "Catalog Setup", description: "Defining product attributes, variants, category filters, and tax rules." },
      { step: 3, title: "Payment Setup", description: "Configuring secure payment channels and SSL certification." },
      { step: 4, title: "Admin Portal Dev", description: "Building a dashboard to manage orders, customer accounts, and stock." },
      { step: 5, title: "Performance Tuning", description: "Optimizing images, prefetching routes, and launching live store." }
    ],
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Shopify API", "Razorpay", "Tailwind CSS"],
    deliverables: ["E-commerce UX wireframes", "Storefront codebase", "Admin dashboard portal", "Payment gateway certifications", "Product import templates"],
    industries: ["Retail", "Hospitality", "Manufacturing", "Logistics"],
    FAQs: [
      { question: "Can you build a Shopify store?", answer: "Yes, we build both custom Shopify setups and headless Next.js e-commerce platforms connected to Shopify or custom backends, depending on your scale and customization needs." },
      { question: "How do you handle COD (Cash on Delivery) verification?", answer: "We can set up automated OTP verification via SMS (using Twilio or MSG91) before checking out COD orders, preventing fake orders and reducing return-to-origin (RTO) costs." }
    ],
    relatedServiceSlugs: ["website-development", "digital-marketing", "landing-page-development"]
  },
  {
    id: "saas-development",
    slug: "saas-development",
    category: "Core Development",
    title: "SaaS Product Development Company",
    eyebrow: "SaaS Products",
    heroHeadline: "Accelerate your SaaS journey from MVP design to global scale",
    heroDescription: "We build multi-tenant SaaS applications featuring secure billing models, user onboarding, analytics dashboards, and modular microservices.",
    primaryCTA: "Build Your SaaS Product",
    secondaryCTA: "Book a Consult Call",
    heroImage: "/images/custom-software-development-premium.webp",
    heroImageAlt: "Engineering dashboard showing cloud deployment and subscriptions",
    overviewTitle: "Build a reliable, scalable SaaS product",
    overviewDescription: [
      "Launching a successful SaaS product requires more than coding features. You need secure multi-tenancy, flexible billing cycles, scalable database partitioning, and quick loading speeds.",
      "AIITZone acts as your technical co-founder. We design, engineer, and deploy SaaS MVPs using clean, documented microservice architectures ready to support millions of active accounts."
    ],
    problems: [
      { title: "Slow MVP launch", description: "Taking too long to build complex custom modules delays market feedback.", iconName: "Clock" },
      { title: "Complex billing", description: "Setting up custom subscription models and payment routes manually is highly error-prone.", iconName: "CreditCard" },
      { title: "No database scaling", description: "Poor database designs cause performance lag as user numbers grow.", iconName: "Database" }
    ],
    capabilities: [
      { title: "Multi-Tenant Setup", description: "Securely separated user workspaces sharing centralized resources.", iconName: "Layers" },
      { title: "Subscription Billing", description: "Stripe, Razorpay Subscriptions, and meter-based billing setups.", iconName: "CreditCard" },
      { title: "User Onboarding UX", description: "Smooth onboarding pathways, invite models, and setup wizards.", iconName: "Users" },
      { title: "Microservice Dev", description: "Separated APIs for billing, data processing, and user access.", iconName: "Cpu" },
      { title: "Product Analytics", description: "Built-in telemetry to log active features and retention.", iconName: "BarChart" },
      { title: "API Gateways", description: "Documented API endpoints allowing client integrations.", iconName: "Link" }
    ],
    benefits: [
      { title: "Faster Time-to-Market", description: "Launch a functional SaaS MVP in weeks using scalable tech stacks.", iconName: "Zap" },
      { title: "Auto-Scaling Ready", description: "Cloud-native architectures that dynamically scale with user volume.", iconName: "Cloud" },
      { title: "Clean Documentation", description: "Fully documented codebases making it easy to onboard internal developers.", iconName: "FileText" }
    ],
    useCases: [
      {
        title: "HR Analytics SaaS",
        problem: "Startup wanted to build an HR analytics platform but lacked internal cloud architects.",
        solution: "A multi-tenant Next.js platform featuring Stripe integration and secure database separation.",
        benefit: "SaaS MVP launched in 8 weeks, helping the startup secure seed funding."
      }
    ],
    process: [
      { step: 1, title: "SaaS Architecture", description: "Mapping tenants, subscriptions, database partitions, and user roles." },
      { step: 2, title: "UX Layouts", description: "Designing dashboard wireframes and self-service onboarding flows." },
      { step: 3, title: "Backend Database", description: "Building multi-tenant models and setting up subscription Webhooks." },
      { step: 4, title: "Feature Development", description: "Coding the core business logic and dashboard analytics modules." },
      { step: 5, title: "Audit & Cloud Setup", description: "Security audits, performance checks, and AWS cloud deployment." }
    ],
    technologies: ["React", "Next.js", "Node.js", "PostgreSQL", "Docker", "Stripe API"],
    deliverables: ["Tenant logic schematics", "Clean source code repo", "Subscription webhook handlers", "API documentation (Swagger)", "DevOps deploy scripts"],
    industries: ["Startups", "Education", "Healthcare", "Recruitment"],
    FAQs: [
      { question: "How do you protect data between different tenants?", answer: "We implement logical tenant isolation at the database layer (using tenant ID columns and strict row-level security policy filters) or physical schema separation, depending on security requirements." },
      { question: "Can we switch payment gateways later?", answer: "Yes, we build a decoupled billing layer, allowing you to switch or add payment processors (like Razorpay, Stripe, or Paddle) without rebuilding the core subscription logic." }
    ],
    relatedServiceSlugs: ["custom-software-development", "devops-deployment", "database-development"]
  }
];
