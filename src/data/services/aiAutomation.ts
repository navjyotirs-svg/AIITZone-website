import { ServicePageData } from "./serviceTypes";

export const aiAutomationServices: ServicePageData[] = [
  {
    id: "ai-agents",
    slug: "ai-agents",
    category: "AI & Automation",
    title: "AI Agent Development Services",
    eyebrow: "AI Agents",
    heroHeadline: "Deploy autonomous AI agents to handle complex operations and analysis",
    heroDescription: "We build smart AI agents that use local databases and LLM reasoning to qualify leads, automate document analyses, and answer user queries 24/7.",
    primaryCTA: "Discuss an AI Use Case",
    secondaryCTA: "Book an AI Demo",
    heroImage: "/images/automation-solutions-premium.webp",
    heroImageAlt: "Operations dashboard monitoring autonomous AI agent workflows",
    overviewTitle: "Scale your capabilities with AI agents",
    overviewDescription: [
      "Manual data extraction, initial lead qualification, and customer support queries require hours of repetitive staff labor and increase response delays.",
      "Our autonomous AI agents connect with your local files and databases. They analyze documents, qualify incoming leads, assign support tickets, and update CRMs based on reasoning frameworks."
    ],
    problems: [
      { title: "Manual data entry", description: "Spending hours copying document values into databases is slow and error-prone.", iconName: "Shuffle" },
      { title: "Delayed lead contact", description: "Leads wait hours for manual qualification, reducing conversions.", iconName: "Clock" },
      { title: "Overwhelmed support", description: "Support teams spend time answering repetitive customer questions.", iconName: "Users" }
    ],
    capabilities: [
      { title: "Lead Qualification Agents", description: "Engage, qualify, and score incoming inquiries automatically.", iconName: "UserCheck" },
      { title: "Knowledge Extraction", description: "Extract metadata and table figures from PDF logs and contracts.", iconName: "Search" },
      { title: "Support Routing Agents", description: "Analyze ticket context to assign issues or trigger auto-replies.", iconName: "Mail" },
      { title: "RAG Knowledge Search", description: "Provide staff with semantic search tools across local company files.", iconName: "Database" },
      { title: "Database Agents", description: "Convert natural language questions into database queries to compile reports.", iconName: "Terminal" },
      { title: "Human-in-the-Loop", description: "Seamless hand-off to support staff when complex queries arise.", iconName: "UserCheck" }
    ],
    benefits: [
      { title: "24/7 Actionable Tasks", description: "Agents process documents and log records instantly at any hour.", iconName: "Clock" },
      { title: "Increased Response Speed", description: "Leads are qualified and updated in CRMs within seconds.", iconName: "Zap" },
      { title: "Optimized Staff Hours", description: "Your team focuses on creative tasks while AI handles routine operations.", iconName: "Award" }
    ],
    useCases: [
      {
        title: "Logistics Quote Automation",
        problem: "Logistics provider manually analyzed shipping bid files to calculate quote rates.",
        solution: "RAG AI Agent linked to rate charts and customer email routes.",
        benefit: "Quote response times fell from hours to under 2 minutes, boosting bid wins by 22%."
      }
    ],
    process: [
      { step: 1, title: "Use-Case Audit", description: "Analyzing target workflows, document types, and database boundaries." },
      { step: 2, title: "Knowledge Mapping", description: "Structuring vector indexes, document parsers, and prompt guardrails." },
      { step: 3, title: "Agent Engineering", description: "Coding LangChain agents, database APIs, and user interfaces." },
      { step: 4, title: "API Integration", description: "Connecting WhatsApp interfaces, CRM pipelines, and LLM APIs." },
      { step: 5, title: "Guardrails & Launch", description: "Testing response boundaries, verifying compliance, and deploying agent." }
    ],
    technologies: ["Python", "Node.js", "LangChain", "OpenAI API", "Pinecone", "AWS"],
    deliverables: ["Agent workflow blueprints", "Vector store integrations", "LLM prompt templates", "Code repository files", "User guide"],
    industries: ["Professional Services", "Startups", "Education", "Healthcare"],
    FAQs: [
      { question: "How do you prevent the AI from hallucinating?", answer: "We use Retrieval-Augmented Generation (RAG) and strict prompt parameters, limiting the AI to search only verified local databases." },
      { question: "Is our company data kept secure?", answer: "Yes. We configure dedicated API pipelines and secure vector databases, ensuring your files are never used to train public LLM models." }
    ],
    relatedServiceSlugs: ["ai-chatbots", "process-automation", "api-integrations"]
  },
  {
    id: "process-automation",
    slug: "process-automation",
    category: "AI & Automation",
    title: "Business Process Automation Services",
    eyebrow: "Process Automation",
    heroHeadline: "Eliminate repetitive manual tasks with automated API pipelines",
    heroDescription: "We build secure process automation pipelines that sync databases, trigger email updates, and update CRM records automatically.",
    primaryCTA: "Discuss an Automation Use Case",
    secondaryCTA: "Book a Pipeline Demo",
    heroImage: "/images/automation-solutions-premium.webp",
    heroImageAlt: "Operations dashboard monitoring automated database and API pipelines",
    overviewTitle: "Connect your business applications",
    overviewDescription: [
      "Manually copying records across different business applications is slow, expensive, and leads to data entry errors.",
      "We design custom process automation pipelines that link your billing tools, databases, CRM accounts, and communication channels."
    ],
    problems: [
      { title: "Manual data copy", description: "Spending time copying transaction records between apps causes errors.", iconName: "Shuffle" },
      { title: "Communication gaps", description: "Teams forget to notify customers when purchase status updates.", iconName: "BellOff" },
      { title: "Fragmented database entries", description: "Customer records are out of sync across invoicing and CRM tools.", iconName: "FileX" }
    ],
    capabilities: [
      { title: "Data Synchronization", description: "Bi-directional database sync between custom apps and SaaS tools.", iconName: "RefreshCw" },
      { title: "Triggered Alerts", description: "Auto-send WhatsApp or email alerts when transaction status changes.", iconName: "Bell" },
      { title: "File Movement Pipelines", description: "Automated document upload, renaming, and filing workflows.", iconName: "FolderOpen" },
      { title: "Report Generation", description: "Generate sales and operations reports on weekly schedules.", iconName: "FileText" },
      { title: "Invoicing Integration", description: "Create invoices and send tax records automatically on sales.", iconName: "CreditCard" },
      { title: "Bulk Data Imports", description: "Automated scripts to parse and clean incoming CSV/XLS vendor logs.", iconName: "Download" }
    ],
    benefits: [
      { title: "Reduced Human Errors", description: "Data transfers are managed by APIs, eliminating entry slips.", iconName: "CheckCircle" },
      { title: "Faster Operations", description: "Updates and alerts trigger instantly, saving time.", iconName: "Zap" },
      { title: "Lower Operating Costs", description: "Automated workflows handle tasks without increasing staff count.", iconName: "TrendingDown" }
    ],
    useCases: [
      {
        title: "E-commerce ERP Sync",
        problem: "Sales orders were manually copied from Shopify into an offline inventory database daily.",
        solution: "Custom Webhook pipeline linking Shopify purchases directly to database scripts.",
        benefit: "Stock levels update instantly, saving 10 manual admin hours weekly."
      }
    ],
    process: [
      { step: 1, title: "Workflow Audit", description: "Mapping application APIs, triggers, and data structures." },
      { step: 2, title: "API Configuration", description: "Configuring API authentication credentials and webhook endpoints." },
      { step: 3, title: "Pipeline Development", description: "Writing translation code, filter rules, and error logs." },
      { step: 4, title: "Exception Handling", description: "Setting retry rules and discord/email alerts for failed events." },
      { step: 5, title: "Launch & Test", description: "Running volume checks, auditing database transfers, and launching pipeline." }
    ],
    technologies: ["Node.js", "TypeScript", "REST APIs", "Webhooks", "n8n", "AWS"],
    deliverables: ["Pipeline integration map", "Translation script codebase", "Error logger configs", "API keys credentials", "User guides"],
    industries: ["Logistics", "Manufacturing", "Retail", "Education"],
    FAQs: [
      { question: "How do you handle API down-times?", answer: "We build retry databases with exponential backoff schedules and email error alerts to ensure no data is lost." },
      { question: "Can you automate legacy software without API support?", answer: "Yes. If the legacy tool has database access, we can build custom script queries to sync logs directly." }
    ],
    relatedServiceSlugs: ["workflow-automation", "api-integrations", "custom-software-development"]
  },
  {
    id: "ai-chatbots",
    slug: "ai-chatbots",
    category: "AI & Automation",
    title: "AI Chatbot Development Services",
    eyebrow: "AI Chatbots",
    heroHeadline: "Convert website visitors and support customers 24/7 with custom AI chatbots",
    heroDescription: "We build intelligent, brand-aligned AI chatbots for websites, WhatsApp, and Telegram that answer FAQs, capture leads, and book consultation calls.",
    primaryCTA: "Plan Your Chatbot",
    secondaryCTA: "Book a Chatbot Demo",
    heroImage: "/images/ai-solutions-premium.webp",
    heroImageAlt: "Website displaying interactive AI support chatbot layout",
    overviewTitle: "Automate customer support queries",
    overviewDescription: [
      "Leaving website queries unanswered for hours directly reduces lead conversions and customer satisfaction rates.",
      "We design custom AI chatbots that load instantly on your website. They qualify leads, schedule consultation calls, and answer product FAQs 24/7."
    ],
    problems: [
      { title: "Missed inquiries", description: "Inquiries submitted outside office hours go unanswered, reducing sales.", iconName: "MessageSquareOff" },
      { title: "Repetitive support work", description: "Staff spend time answering the same product FAQ calls daily.", iconName: "Users" },
      { title: "Low lead conversion", description: "Static contact forms fail to engage active website visitors.", iconName: "TrendingDown" }
    ],
    capabilities: [
      { title: "24/7 Support Chat", description: "Answer product FAQs and service terms instantly at any hour.", iconName: "Clock" },
      { title: "WhatsApp & Telegram API", description: "Deploy chatbots across WhatsApp Business and Telegram channels.", iconName: "Smartphone" },
      { title: "Lead Capture Funnel", description: "Qualify user queries and collect email/phone details inline.", iconName: "Download" },
      { title: "Appointment Scheduler", description: "Integrated calendar modules to schedule consultation calls.", iconName: "Calendar" },
      { title: "Multilingual Support", description: "Engage visitors in English, Hindi, and other regional languages.", iconName: "Languages" },
      { title: "Live Agent Handoff", description: "Auto-notify support staff when complex queries arise.", iconName: "UserCheck" }
    ],
    benefits: [
      { title: "Instant Response Times", description: "No wait times for customers, maximizing lead engagement.", iconName: "Zap" },
      { title: "Reduced Support Load", description: "Chatbots handle up to 70% of routine product FAQs automatically.", iconName: "Coffee" },
      { title: "Higher Lead Volumes", description: "Interactive conversations convert more visitors than static forms.", iconName: "TrendingUp" }
    ],
    useCases: [
      {
        title: "Education Institute Support",
        problem: "Admissions office was overwhelmed with calls regarding fee structures and course details.",
        solution: "A custom website AI chatbot loaded with the institute course guide.",
        benefit: "Chatbot resolved 65% of queries directly, and admissions forms increased by 28%."
      }
    ],
    process: [
      { step: 1, title: "FAQ Compilation", description: "Auditing product guides, service terms, and support logs." },
      { step: 2, title: "Chatbot UI Design", description: "Customizing chat window colors, layouts, and greeting scripts." },
      { step: 3, title: "Knowledge Training", description: "Structuring vector databases with company guides and test queries." },
      { step: 4, title: "Integration Phase", description: "Integrating chat widgets on websites and setting up WhatsApp webhook APIs." },
      { step: 5, title: "QA & Launch", description: "Testing chat boundaries, refining intent models, and launching chatbot." }
    ],
    technologies: ["React", "Python", "LangChain", "OpenAI API", "Pinecone", "WebSockets"],
    deliverables: ["Chatbot script widget", "Knowledge base vector store", "Dialog flow diagrams", "Admin dashboard logs", "User guides"],
    industries: ["Education", "Hospitality", "Startups", "Professional Services"],
    FAQs: [
      { question: "How does the chatbot hand off to a human agent?", answer: "When a user asks a complex question or requests human support, the chatbot notifies staff via email or dashboard chat tools." },
      { question: "Is the chatbot data updated automatically?", answer: "Yes, we build admin dashboards where you can add, edit, or delete FAQ files to keep chatbot answers updated." }
    ],
    relatedServiceSlugs: ["ai-agents", "process-automation", "website-maintenance"]
  },
  {
    id: "workflow-automation",
    slug: "workflow-automation",
    category: "AI & Automation",
    title: "Workflow Automation Services",
    eyebrow: "Workflow Automation",
    heroHeadline: "Connect your teams and automate approval chains",
    heroDescription: "We build custom workflow automation systems that coordinate tasks, assign project leads, and sync documents across departments.",
    primaryCTA: "Design Your Workflow",
    secondaryCTA: "Book a Pipeline Consultation",
    heroImage: "/images/automation-solutions-premium.webp",
    heroImageAlt: "Workflow builder dashboard showing steps, triggers, and approvals",
    overviewTitle: "Coordinate team activities automatically",
    overviewDescription: [
      "Project delays, communication gaps, and manual assignment sheets lead to lost operational efficiency and staff mistakes.",
      "We design custom workflow automation systems that assign tasks, coordinate team actions, track approvals, and log audit history in one platform."
    ],
    problems: [
      { title: "Project bottlenecks", description: "Tasks get stuck in offline email approvals, causing project delays.", iconName: "Clock" },
      { title: "Manual assignment slips", description: "Managers manually assign tasks daily, wasting time.", iconName: "Shuffle" },
      { title: "No audit history", description: "Inability to track who approved changes leads to accountability gaps.", iconName: "AlertTriangle" }
    ],
    capabilities: [
      { title: "Task Assignment Chains", description: "Auto-assign tasks to project leads based on order category and load.", iconName: "Users" },
      { title: "Approval Gateways", description: "Set step-by-step manager sign-off stages for purchase requests.", iconName: "CheckSquare" },
      { title: "SLA Tracker Alerts", description: "Auto-notify managers when task deadlines are missed.", iconName: "Bell" },
      { title: "Status Sync Webhooks", description: "Synchronize project status across CRM, billing, and team chats.", iconName: "RefreshCw" },
      { title: "Custom PDF Generators", description: "Create work reports, slip files, and audits on workflow completion.", iconName: "FileText" },
      { title: "Activity Audit Trail", description: "Securely record username and timestamp logs for every workflow step.", iconName: "Shield" }
    ],
    benefits: [
      { title: "Faster Operations", description: "Tasks move automatically from stage to stage, eliminating delays.", iconName: "Zap" },
      { title: "Clear Responsibility", description: "Staff and managers get clear, visual dashboards showing assigned tasks.", iconName: "CheckCircle" },
      { title: "Full Operational Audit", description: "Every action, change, and approval log is searchable and auditable.", iconName: "FolderOpen" }
    ],
    useCases: [
      {
        title: "Multi-department PO Approval",
        problem: "Purchase orders got delayed in managers' physical sign-off folders.",
        solution: "A centralized cloud workflow system with auto-reminders and dashboard approvals.",
        benefit: "Approval times dropped from weeks to hours, saving 8 business days monthly."
      }
    ],
    process: [
      { step: 1, title: "Workflow Mapping", description: "Analyzing departmental roles, steps, approval limits, and triggers." },
      { step: 2, title: "Database & UI Design", description: "Mapping status fields, task cards, and approval screens." },
      { step: 3, title: "Core Coding Phase", description: "Developing custom workflow logic and email/SMS triggers." },
      { step: 4, title: "SLA Integration", description: "Configuring SLA tracking scripts, escalation rules, and report cards." },
      { step: 5, title: "UAT & Launch", description: "Testing approval loops, training managers, and launching workflow platform." }
    ],
    technologies: ["Node.js", "React/Next.js", "TypeScript", "PostgreSQL", "n8n", "AWS"],
    deliverables: ["Workflow layout diagrams", "Complete system codebase", "SLA tracking scripts", "User training manual", "Database schema plans"],
    industries: ["Logistics", "Manufacturing", "Professional Services", "Education"],
    FAQs: [
      { question: "Can we set dynamic approval limits?", answer: "Yes. We design flexible rule tables where you can set different approval paths based on request amount or department." },
      { question: "Does the system support mobile check-ins?", answer: "Yes, the workflow portal is mobile responsive, allowing managers to approve requests on their phones." }
    ],
    relatedServiceSlugs: ["process-automation", "api-integrations", "custom-software-development"]
  },
  {
    id: "data-analytics",
    slug: "data-analytics",
    category: "AI & Automation",
    title: "Data Analytics & Dashboard Development",
    eyebrow: "Data Analytics",
    heroHeadline: "Consolidate business data into real-time KPI dashboards",
    heroDescription: "We build custom analytics dashboards that pull data from your CRM, ERP, and databases to display operational metrics and sales targets.",
    primaryCTA: "Consult Analytics Engineers",
    secondaryCTA: "Book a Dashboard Demo",
    heroImage: "/images/billing-software-dashboard-premium.webp",
    heroImageAlt: "Executive dashboard displaying real-time database analytics and charts",
    overviewTitle: "Data-driven business decisions",
    overviewDescription: [
      "Managing operations without real-time metrics is like flying blind. If you compile reports manually once a month, you react to problems after they occur.",
      "We design custom business intelligence dashboards that connect directly to your operations database, displaying real-time metrics, pipeline projections, and cost margins."
    ],
    problems: [
      { title: "Manual report math", description: "Managers spend days compiling Excel reports, causing decision lag.", iconName: "Clock" },
      { title: "No real-time stats", description: "Unable to track daily sales margins, stock movements, and lead counts.", iconName: "AlertTriangle" },
      { title: "Disconnected dashboards", description: "Operations data is spread across separate tools, obscuring the big picture.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Unified KPI Dashboards", description: "Operations dashboards displaying sales target progress, inventory values, and margins.", iconName: "BarChart" },
      { title: "Real-Time DB Sync", description: "Connect directly to PostgreSQL/MySQL databases for live updates.", iconName: "RefreshCw" },
      { title: "Role-Based Metric Views", description: "Executive dashboard summaries and team progress screens.", iconName: "Users" },
      { title: "Automated Reports", description: "Schedule PDF operations reports to be sent to managers weekly.", iconName: "FileText" },
      { title: "Custom Query Builders", description: "Filter metrics by branch, date, employee, and product category.", iconName: "Search" },
      { title: "Data Export Modules", description: "One-click export for raw CSV/XLS metrics for further audits.", iconName: "Download" }
    ],
    benefits: [
      { title: "Immediate Visibility", description: "Access real-time sales progress, costs, and margins from any device.", iconName: "Eye" },
      { title: "Zero Manual Excel Math", description: "Automated database calculations replace manual report compilation.", iconName: "CheckCircle" },
      { title: "Fact-Based Decisions", description: "Identify product margins and operational bottlenecks based on data.", iconName: "TrendingUp" }
    ],
    useCases: [
      {
        title: "Multi-branch Retail Operations",
        problem: "Company manually compiled weekly branch logs, causing decision lag.",
        solution: "A unified cloud analytics dashboard connected to POS registers.",
        benefit: "Consolidated sales and margin metrics updated in real-time, saving 5 administrative days monthly."
      }
    ],
    process: [
      { step: 1, title: "KPI Discovery", description: "Defining operational metrics, database sources, and layout designs." },
      { step: 2, title: "Data Consolidation", description: "Writing aggregation scripts to clean and merge database records." },
      { step: 3, title: "Frontend Charting", description: "Coding responsive UI charts, filter widgets, and tables." },
      { step: 4, title: "Automated Scheduling", description: "Configuring PDF report schedules and email triggers." },
      { step: 5, title: "QA & Deployment", description: "Verifying metric calculations, checking responsive screens, and launching dashboard." }
    ],
    technologies: ["React", "Next.js", "Chart.js", "TypeScript", "PostgreSQL", "AWS"],
    deliverables: ["Dashboard layout blueprints", "Complete frontend codebase", "Data aggregation queries", "PDF report templates", "Admin logins"],
    industries: ["Logistics", "Retail", "Manufacturing", "Hospitality", "Startups"],
    FAQs: [
      { question: "Can the dashboard pull data from separate databases?", answer: "Yes, we write data connector scripts to consolidate logs from PostgreSQL, MySQL, and cloud SaaS tools in one dashboard." },
      { question: "Is the dashboard data updated in real-time?", answer: "Yes. The dashboard queries the database in real-time or pulls cached records updated on short intervals to maintain server speed." }
    ],
    relatedServiceSlugs: ["custom-software-development", "erp-software", "database-development"]
  },
  {
    id: "api-integrations",
    slug: "api-integrations",
    category: "AI & Automation",
    title: "API & Third-Party Integration Services",
    eyebrow: "API Integrations",
    heroHeadline: "Connect your applications and database systems securely",
    heroDescription: "We build robust API connectors, secure webhook handlers, and custom integrations that sync payment, logistics, and CRM databases.",
    primaryCTA: "Consult API Developers",
    secondaryCTA: "Book a Tech Call",
    heroImage: "/images/automation-solutions-premium.webp",
    heroImageAlt: "Database map displaying secure API endpoints and integrations",
    overviewTitle: "Connect your business systems",
    overviewDescription: [
      "Operating custom business software in isolation is inefficient. You need data to move between CRM tools, payment channels, messaging tools, and shipping logs.",
      "We design custom API integrations and secure webhook pathways, ensuring automated data transfer and record consistency across your systems."
    ],
    problems: [
      { title: "Fragmented logs", description: "Manually copying transaction details across systems wastes time.", iconName: "Shuffle" },
      { title: "API down-times", description: "Poor error handling causes lost transaction data when endpoints fail.", iconName: "AlertTriangle" },
      { title: "Legacy bottlenecks", description: "Inability to connect custom software with modern CRM or messaging tools.", iconName: "Lock" }
    ],
    capabilities: [
      { title: "Payment Integration", description: "Connect Razorpay, Paytm, UPI, and card gateways to your checkout flows.", iconName: "CreditCard" },
      { title: "CRM Sync APIs", description: "Automated customer data transfer to tools like HubSpot or Salesforce.", iconName: "Users" },
      { title: "Logistics Tracking", description: "Connect shipping APIs like Shiprocket to track packages in real-time.", iconName: "Truck" },
      { title: "SMS & Chat Alerts", description: "Auto-send notifications via WhatsApp (Twilio/MSG91) on billing.", iconName: "MessageSquare" },
      { title: "Custom API Development", description: "Build documented RESTful endpoints to share data with partners.", iconName: "Code" },
      { title: "Webhook Gateways", description: "Secure listener routes to parse incoming data from third-party apps.", iconName: "Link" }
    ],
    benefits: [
      { title: "Centralized Records", description: "Transactional and customer data remains synced across platforms.", iconName: "FolderOpen" },
      { title: "No Administrative Overhead", description: "Automated API transfers eliminate manual data copy work.", iconName: "CheckCircle" },
      { title: "Zero Lost Transactions", description: "Queue-based retry logic protects database updates during API lag.", iconName: "Shield" }
    ],
    useCases: [
      {
        title: "B2C Retail Checkout Sync",
        problem: "Invoices were manually created from Shopify orders, causing shipment delays.",
        solution: "A webhook integration syncing Shopify orders with thermal printer software.",
        benefit: "Shipping slips printed instantly on purchase, saving hours of daily administrative work."
      }
    ],
    process: [
      { step: 1, title: "API Audit", description: "Reviewing endpoint structures, authentication models, and load limits." },
      { step: 2, title: "Integration Mapping", description: "Mapping data schemas, trigger events, and webhook targets." },
      { step: 3, title: "Connector Development", description: "Coding API requests, parameter translations, and response handlers." },
      { step: 4, title: "Retry Logic Setup", description: "Building data buffers and queue parameters to handle down-times." },
      { step: 5, title: "QA & Launch", description: "Running stress tests, verifying data payload schemas, and launching integration." }
    ],
    technologies: ["Node.js", "TypeScript", "REST APIs", "Webhooks", "JSON Schema", "AWS"],
    deliverables: ["API integration diagram", "Connector codebase repository", "Queue database configurations", "API credentials map", "User guides"],
    industries: ["Logistics", "Retail", "Manufacturing", "Startups", "Hospitality"],
    FAQs: [
      { question: "How do you protect API access keys?", answer: "We use secure vault databases like AWS Secrets Manager or encrypted environment variables on cloud nodes." },
      { question: "Will my custom API handle peak traffic?", answer: "Yes. We build lightweight Node.js routers with request limiting to protect databases during traffic spikes." }
    ],
    relatedServiceSlugs: ["custom-software-development", "process-automation", "devops-deployment"]
  }
];
