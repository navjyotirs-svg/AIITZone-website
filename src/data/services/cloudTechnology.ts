import { ServicePageData } from "./serviceTypes";

export const cloudTechnologyServices: ServicePageData[] = [
  {
    id: "cloud-solutions",
    slug: "cloud-solutions",
    category: "Cloud & Tech",
    title: "Enterprise Cloud Solutions & Management",
    eyebrow: "Cloud Solutions",
    heroHeadline: "Secure, auto-scaling cloud infrastructure built to support your growth",
    heroDescription: "We design and manage AWS and Google Cloud environments featuring auto-scaling servers, secure networks, and automated database backups.",
    primaryCTA: "Plan Your Cloud Setup",
    secondaryCTA: "Book a Tech Call",
    heroImage: "/images/cloud-solutions-premium.webp",
    heroImageAlt: "Network diagram displaying secure AWS database replication and auto-scaling",
    overviewTitle: "High-performance cloud architectures",
    overviewDescription: [
      "Operating apps on unoptimized cloud setups leads to slow performance, surprise billing bills, and high data loss risks during database crashes.",
      "We build secure, auto-scaling cloud setups on AWS and GCP. We isolate databases, configure secure firewalls, set up caching, and monitor traffic pings."
    ],
    problems: [
      { title: "High hosting bills", description: "Unmanaged cloud nodes waste resources, driving up monthly billing.", iconName: "AlertTriangle" },
      { title: "Application down-times", description: "Traffic spikes crash single-server setups, losing active users.", iconName: "ZapOff" },
      { title: "Data loss risks", description: "Lacking automated off-site database backups leaves you vulnerable.", iconName: "DatabaseOff" }
    ],
    capabilities: [
      { title: "Cloud Migration", description: "Port local applications and database nodes securely to AWS or GCP.", iconName: "Cloud" },
      { title: "Auto-Scaling Servers", description: "Auto-scale server instances to handle traffic spikes smoothly.", iconName: "Layers" },
      { title: "Secure VPC Networks", description: "Isolate databases inside private networks, blocking direct web access.", iconName: "Shield" },
      { title: "CDN Configurations", description: "Deliver images and static files instantly using Cloudflare CDN.", iconName: "Zap" },
      { title: "Database Backups", description: "Configure hourly automated off-site backups on secure AWS S3 buckets.", iconName: "Database" },
      { title: "Resource Monitoring", description: "Monitor CPU load, memory, and database connections 24/7.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "99.99% App Uptime", description: "Load balancing and scaling parameters protect your site from crashes.", iconName: "CheckCircle" },
      { title: "Lower Hosting Costs", description: "Optimized server sizes and clean configurations reduce hosting bills.", iconName: "TrendingDown" },
      { title: "Automated Data Backups", description: "Off-site backups guarantee fast recovery during server issues.", iconName: "Award" }
    ],
    useCases: [
      {
        title: "B2B SaaS Cloud Optimization",
        problem: "A SaaS startup had slow page loads and high monthly AWS bills.",
        solution: "Configured auto-scaling groups and optimized RDS database settings.",
        benefit: "Monthly AWS bills fell by 40% and dashboard response times improved by 50%."
      }
    ],
    process: [
      { step: 1, title: "Resource Audit", description: "Auditing application code, database queries, and current hosting setups." },
      { step: 2, title: "Architecture Design", description: "Designing secure VPC configurations, load balancers, and database clusters." },
      { step: 3, title: "Cloud Migration", description: "Deploying code, migrating databases, and updating DNS records." },
      { step: 4, title: "Automation Setup", description: "Configuring auto-scaling groups, CDN caching, and database backup routines." },
      { step: 5, title: "Monitoring Launch", description: "Configuring performance metrics dashboards and launching operations pings." }
    ],
    technologies: ["Amazon Web Services", "Google Cloud", "PostgreSQL RDS", "Cloudflare CDN", "Docker", "Ubuntu Linux"],
    deliverables: ["Cloud network diagrams", "Infrastructure setup scripts", "Automated backup logs", "Uptime monitor portals", "Admin access map"],
    industries: ["Startups", "Retail", "Manufacturing", "Logistics", "Education"],
    FAQs: [
      { question: "How do auto-scaling groups work?", answer: "Auto-scaling groups monitor CPU load and spin up additional servers during traffic spikes, shutting them down once demand falls to save costs." },
      { question: "Where are our database backups stored?", answer: "Backups are encrypted and stored on off-site cloud storage nodes like AWS S3 with strict access policies." }
    ],
    relatedServiceSlugs: ["devops-deployment", "database-development", "custom-software-development"]
  },
  {
    id: "devops-deployment",
    slug: "devops-deployment",
    category: "Cloud & Tech",
    title: "DevOps & Cloud Deployment Services",
    eyebrow: "DevOps & Deployment",
    heroHeadline: "Accelerate releases with automated CI/CD pipelines and stable deployments",
    heroDescription: "We build automated build and test pipelines, configure container deployments, and manage server clusters.",
    primaryCTA: "Consult DevOps Engineers",
    secondaryCTA: "Book a Pipeline Demo",
    heroImage: "/images/it-company-industry-premium.webp",
    heroImageAlt: "Operations dashboard showing automated CI/CD pipeline runs and build states",
    overviewTitle: "Continuous deployment with zero downtime",
    overviewDescription: [
      "Manual code deployments are slow, error-prone, and lead to application downtime. Your developers should focus on coding features rather than server management.",
      "We design automated CI/CD pipelines using GitHub Actions and Docker containers, ensuring fast releases with automated tests and zero-downtime rollbacks."
    ],
    problems: [
      { title: "Manual deploy delays", description: "Copying code files to servers manually is slow and error-prone.", iconName: "Clock" },
      { title: "Release crashes", description: "Applications crash on updates due to inconsistent environment configs.", iconName: "AlertTriangle" },
      { title: "Downtime during updates", description: "Users experience service gaps when new builds are deployed.", iconName: "ZapOff" }
    ],
    capabilities: [
      { title: "CI/CD Pipelines", description: "Automate code build, lint, test, and deploy cycles using GitHub Actions.", iconName: "Workflow" },
      { title: "Docker Containerization", description: "Package applications in containers for identical run-states across dev/prod.", iconName: "Layers" },
      { title: "Kubernetes Orchestration", description: "Coordinate and scale multiple container nodes securely.", iconName: "Grid" },
      { title: "Zero Downtime Deploy", description: "Configure rolling update schedules to ensure continuous service during builds.", iconName: "Zap" },
      { title: "Infrastructure-as-Code", description: "Manage cloud nodes using code scripts (Terraform).", iconName: "Terminal" },
      { title: "Alert Logs Setup", description: "Sync server error alerts with email or Discord chat channels.", iconName: "Bell" }
    ],
    benefits: [
      { title: "Rapid Code Releases", description: "Deploy features and fixes in minutes on pull request approval.", iconName: "Zap" },
      { title: "Zero Update Downtimes", description: "Rolling builds ensure continuous service for active users.", iconName: "CheckCircle" },
      { title: "Identical Environments", description: "Docker configurations prevent 'works on my machine' errors.", iconName: "RefreshCw" }
    ],
    useCases: [
      {
        title: "B2B SaaS CI/CD Setup",
        problem: "Manual SaaS updates caused service downtime and required weekend developer shifts.",
        solution: "A GitHub Actions pipeline with Docker and AWS rolling deployments.",
        benefit: "Deployment time fell to minutes, and weekend maintenance shifts were eliminated."
      }
    ],
    process: [
      { step: 1, title: "Environment Study", description: "Analyzing current git branches, compilation steps, and hosting." },
      { step: 2, title: "Docker Setup", description: "Writing Dockerfiles and configuring compose configs." },
      { step: 3, title: "CI/CD Setup", description: "Creating GitHub Actions workflow scripts for lint, test, and deploy." },
      { step: 4, title: "Deploy Scripting", description: "Writing SSH deployment commands and setting environment variables." },
      { step: 5, title: "Verification Check", description: "Verifying rollback routines, checking build logs, and launching pipeline." }
    ],
    technologies: ["GitHub Actions", "Docker", "Kubernetes", "Terraform", "Nginx", "Linux Shell"],
    deliverables: ["GitHub workflow YAMLs", "Dockerfile settings", "Deployment shell scripts", "Server configuration files", "User guides"],
    industries: ["Startups", "Retail", "Logistics", "Professional Services"],
    FAQs: [
      { question: "What is Zero-Downtime deployment?", answer: "We spin up a new container node first, route traffic to it, and shut down the older version only after the new build passes health checks." },
      { question: "Do you configure rollbacks?", answer: "Yes, our scripts store previous stable build hashes, enabling single-click rollbacks if a release encounters errors." }
    ],
    relatedServiceSlugs: ["cloud-solutions", "database-development", "technical-support"]
  },
  {
    id: "cybersecurity",
    slug: "cybersecurity",
    category: "Cloud & Tech",
    title: "Application Cybersecurity & Audits",
    eyebrow: "Cybersecurity",
    heroHeadline: "Protect your customer records and business databases from web threats",
    heroDescription: "We perform security scans, configure strict firewalls, implement secure login layers, and audit access protocols to shield your applications.",
    primaryCTA: "Consult Security Team",
    secondaryCTA: "Book a Security Audit",
    heroImage: "/images/enterprise-industry-premium.webp",
    heroImageAlt: "Secure database lock visualization displaying firewalls and encryption",
    overviewTitle: "Shield your data from vulnerabilities",
    overviewDescription: [
      "Web applications handle sensitive customer information, order logs, and business databases. A single data breach can damage client trust and invite regulatory penalties.",
      "We implement robust security layers. We configure strict web application firewalls (WAF), enforce HTTPS, audit SQL injection risks, and set up secure user login frameworks."
    ],
    problems: [
      { title: "SQL injections", description: "Poor form queries allow hackers to extract database records.", iconName: "Lock" },
      { title: "Brute-force logins", description: "Lacking rate limit blocks allows bots to guess user credentials.", iconName: "Key" },
      { title: "Leaked API keys", description: "Unsecured variables leak database access credentials.", iconName: "ShieldAlert" }
    ],
    capabilities: [
      { title: "Security Vulnerability Scan", description: "Run scans to locate outdated server libraries and packages.", iconName: "Search" },
      { title: "SQL Injection Defense", description: "Audit database request layers to ensure strict parameterized queries.", iconName: "Code" },
      { title: "WAF Firewall Setup", description: "Deploy cloud WAF rules to block malicious bots and SQL scans.", iconName: "Shield" },
      { title: "Rate Limit Blocking", description: "Enforce IP rate limit caps on login and query routes.", iconName: "Lock" },
      { title: "Secure ENV configs", description: "Move API credentials to encrypted cloud vault environments.", iconName: "Key" },
      { title: "Logging & Alerts", description: "Set up audit logs to track and alert on suspicious system changes.", iconName: "Bell" }
    ],
    benefits: [
      { title: "Secure Customer Data", description: "Granular access rules and encrypted connections protect customer files.", iconName: "Lock" },
      { title: "Zero Bot Attack Risk", description: "IP rate limits and WAF rules filter out malicious search scripts.", iconName: "ShieldCheck" },
      { title: "Auditable Activity Logs", description: "Track all administrator changes and data actions with transaction trails.", iconName: "CheckCircle" }
    ],
    useCases: [
      {
        title: "B2B Portal Security Audit",
        problem: "A vendor portal had repeat unauthorized login queries from botnets.",
        solution: "Implemented Cloudflare WAF, IP rate limits, and secure JWT check routes.",
        benefit: "Botnet logins blocked, reducing server load by 50% and protecting database integrity."
      }
    ],
    process: [
      { step: 1, title: "Vulnerability Scan", description: "Running package audits, checking credentials, and scanning folders." },
      { step: 2, title: "Code Audit", description: "Auditing database queries, user validation rules, and authentication paths." },
      { step: 3, title: "Firewall Configuration", description: "Setting up WAF rules, SSL checks, and folder protections." },
      { step: 4, title: "Auth Updates", description: "Updating login routes, encrypting password databases, and configuring rate limits." },
      { step: 5, title: "Logging Audit", description: "Setting up transaction log dashboards and email security alerts." }
    ],
    technologies: ["OAuth 2.0 / JWT", "Cloudflare WAF", "Nginx Security Rules", "Node.js Helmet", "PostgreSQL Security Policies", "SSL/TLS"],
    deliverables: ["Security check PDF report", "WAF rule configuration logs", "SQL check updates code", "Authentication configs", "Logging keys map"],
    industries: ["Logistics", "Startups", "Retail", "Education", "Healthcare"],
    FAQs: [
      { question: "How do you protect database access?", answer: "We isolate database instances inside secure private subnets (VPC) with access limited to the app server IP." },
      { question: "What is rate-limiting?", answer: "Rate-limiting limits the number of requests an IP can make to routes like `/login` within a set timeframe, blocking bot brute-force attempts." }
    ],
    relatedServiceSlugs: ["cloud-solutions", "database-development", "website-maintenance"]
  },
  {
    id: "database-development",
    slug: "database-development",
    category: "Cloud & Tech",
    title: "Database Development & Optimization Services",
    eyebrow: "Database Development",
    heroHeadline: "Design high-performance database architectures with fast query times",
    heroDescription: "We build secure relational (PostgreSQL) and NoSQL database schemas, optimize queries, and configure automated backups.",
    primaryCTA: "Consult Database Team",
    secondaryCTA: "Book a DB Consult Call",
    heroImage: "/images/custom-erp-software-premium.webp",
    heroImageAlt: "Operations board displaying relational database tables, indexes, and replication",
    overviewTitle: "Reliable database systems for your business data",
    overviewDescription: [
      "Poorly designed database schemas cause slow page loads, locked tables, and data loss risks as your transactions scale.",
      "We design optimized database architectures. We structure clean schemas, compile fast queries, set up database indexes, and configure off-site backups."
    ],
    problems: [
      { title: "Slow database queries", description: "Queries on large unindexed tables trigger dashboard load delays.", iconName: "Clock" },
      { title: "Locked table bottlenecks", description: "Simultaneous read/writes block operations during peak hours.", iconName: "Lock" },
      { title: "Desynced backups", description: "Manual backup logs are outdated and prone to failure.", iconName: "FileX" }
    ],
    capabilities: [
      { title: "Schema Design", description: "Map out optimized relational (PostgreSQL/MySQL) database structures.", iconName: "Database" },
      { title: "Query Tuning", description: "Rewrite slow SQL queries and set indexes to improve load speeds.", iconName: "Zap" },
      { title: "NoSQL DB Architecture", description: "Deploy MongoDB/Redis setups for caching and flexible schemas.", iconName: "Layers" },
      { title: "Automated Backup Setup", description: "Configure automated hourly backups to secure AWS S3 buckets.", iconName: "Cloud" },
      { title: "Replication Clusters", description: "Set up read-replicas to speed up data search loads.", iconName: "Grid" },
      { title: "Migration Scripting", description: "Write secure scripts to import legacy XLS logs without data loss.", iconName: "RefreshCw" }
    ],
    benefits: [
      { title: "Fast Dashboard Load Times", description: "Optimized queries and indexes return dashboard data in milliseconds.", iconName: "Zap" },
      { title: "No Operations Downtime", description: "Proper table locks and replicas prevent database crashes.", iconName: "CheckCircle" },
      { title: "Secure Off-site Backups", description: "Automated cloud backups ensure rapid recovery during issues.", iconName: "Shield" }
    ],
    useCases: [
      {
        title: "Logistics Database Optimization",
        problem: "Fleet tracking database query times spiked to over 8 seconds on high data volume.",
        solution: "Implemented table partitioning and optimized database indexes.",
        benefit: "Query run times dropped to under 150ms, resolving dashboard loading issues."
      }
    ],
    process: [
      { step: 1, title: "Database Audit", description: "Analyzing table structures, query patterns, and load times." },
      { step: 2, title: "Schema Mapping", description: "Designing normalized ER diagrams and index plans." },
      { step: 3, title: "Coding Phase", description: "Writing migration scripts, database indexes, and API handlers." },
      { step: 4, title: "Backup Setup", description: "Configuring automated cloud backup schedules and scripts." },
      { step: 5, title: "Validation Test", description: "Testing write speeds under load, checking backup files, and launching DB." }
    ],
    technologies: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "AWS RDS", "Docker"],
    deliverables: ["ER layout diagrams", "Database migration code", "Index creation scripts", "Backup configuration logs", "User guides"],
    industries: ["Logistics", "Manufacturing", "Retail", "Education", "Healthcare"],
    FAQs: [
      { question: "How do you handle data migrations?", answer: "We write clean, transaction-safe migration scripts, verifying data payloads locally before launching them live." },
      { question: "What is database indexing?", answer: "Indexing creates quick lookup keys for columns, speeding up queries from full-table scans to instant matches." }
    ],
    relatedServiceSlugs: ["custom-software-development", "cloud-solutions", "devops-deployment"]
  },
  {
    id: "software-testing",
    slug: "software-testing",
    category: "Cloud & Tech",
    title: "Software Testing & Quality Assurance",
    eyebrow: "Software Testing",
    heroHeadline: "Ensure bug-free releases with comprehensive QA testing",
    heroDescription: "We run automated and manual QA tests checking application performance, responsive UI layouts, and API security.",
    primaryCTA: "Consult QA Team",
    secondaryCTA: "Book a Testing Consult",
    heroImage: "/images/android-app-development-premium.webp",
    heroImageAlt: "Automated software testing dashboard displaying test suites and passes",
    overviewTitle: "Reliable, bug-free applications",
    overviewDescription: [
      "Deploying updates without testing results in runtime crashes, broken forms, and frustrated clients.",
      "We design automated and manual testing routines. We test mobile layouts, check API response codes, run load audits, and verify security protocols."
    ],
    problems: [
      { title: "App crashes", description: "Unchecked updates break checkout or form paths, hurting conversion.", iconName: "ZapOff" },
      { title: "Responsive glitches", description: "Page elements overlap or clip on different mobile viewports.", iconName: "Smartphone" },
      { title: "API failures", description: "Desynced backend services return errors to frontend users.", iconName: "AlertTriangle" }
    ],
    capabilities: [
      { title: "Functional Testing", description: "Manual checkups of all user paths, form inputs, and checkout routes.", iconName: "CheckSquare" },
      { title: "Responsive Layout Tests", description: "Test UI alignments across Android, iOS, tablet, and desktop screens.", iconName: "Smartphone" },
      { title: "Automated API Testing", description: "Configure test scripts (Postman) to check API response schemas.", iconName: "Workflow" },
      { title: "Regression Audits", description: "Run regression checks to verify new code does not break existing modules.", iconName: "RefreshCw" },
      { title: "Performance Stress Tests", description: "Stress test applications under high traffic simulation (JMeter).", iconName: "Zap" },
      { title: "Security Vulnerability check", description: "Scan libraries for security risks and missing update patches.", iconName: "Shield" }
    ],
    benefits: [
      { title: "Bug-Free App Releases", description: "Locating bugs before launch protects user experience.", iconName: "CheckCircle" },
      { title: "Identical Mobile UI", description: "Verification checks ensure layout fits all mobile viewports.", iconName: "Smartphone" },
      { title: "Secure API Responses", description: "Automated tests confirm API endpoints return accurate records.", iconName: "ShieldCheck" }
    ],
    useCases: [
      {
        title: "B2C E-commerce Launch Check",
        problem: "An e-commerce app had billing errors on safari browser viewports.",
        solution: "A cross-browser layout audit and payment API validation check.",
        benefit: "Errors fixed before launch, preventing failed transactions and refunds."
      }
    ],
    process: [
      { step: 1, title: "Requirements Analysis", description: "Analyzing user roles, form fields, and checkout paths." },
      { step: 2, title: "Test Planning", description: "Creating manual checklists, test cases, and script scenarios." },
      { step: 3, title: "Testing Phase", description: "Running cross-browser checks, testing inputs, and checking APIs." },
      { step: 4, title: "Bug Resolution Track", description: "Reporting bugs to development teams and validating fixes." },
      { step: 5, title: "Release Certification", description: "Final validation run, certifying performance metrics, and approval to deploy." }
    ],
    technologies: ["Playwright", "Postman", "JMeter", "BrowserStack", "GitHub Actions", "ESLint"],
    deliverables: ["QA check PDF summaries", "Automated test scripts", "Bug tracker ticket logs", "Mobile check logs", "Deployment sign-offs"],
    industries: ["Startups", "Retail", "Logistics", "Professional Services", "Education"],
    FAQs: [
      { question: "What is regression testing?", answer: "Regression testing re-runs test suites on updated applications to confirm new changes do not break existing modules." },
      { question: "Do you run automated UI tests?", answer: "Yes. For larger applications, we build automated Playwright scripts to check login and purchase paths during builds." }
    ],
    relatedServiceSlugs: ["devops-deployment", "custom-software-development", "technical-support"]
  },
  {
    id: "technical-support",
    slug: "technical-support",
    category: "Cloud & Tech",
    title: "Technical Support & Application Maintenance",
    eyebrow: "Technical Support",
    heroHeadline: "24/7 technical assistance to keep your applications running smoothly",
    heroDescription: "We provide dedicated application monitoring, bug fixes, user onboarding support, and server maintenance agreements.",
    primaryCTA: "Consult Support Team",
    secondaryCTA: "Book a Support Plan",
    heroImage: "/images/organization-industry-premium.webp",
    heroImageAlt: "Operations support center displaying server monitor dashboards and uptime",
    overviewTitle: "Reliable support for your operations",
    overviewDescription: [
      "Even stable custom applications require technical maintenance to resolve user issues, apply server updates, and audit system performance.",
      "AIITZone acts as your dedicated IT support team. We monitor uptime, fix bugs, run backups, and update configurations."
    ],
    problems: [
      { title: "Delayed bug resolution", description: "Lacking developer support blocks staff operations during software errors.", iconName: "Clock" },
      { title: "Unchecked server updates", description: "Missing security updates leaves databases open to cyber threats.", iconName: "ShieldAlert" },
      { title: "Website down-times", description: "Unexpected cloud failures crash apps without alerts, losing users.", iconName: "ZapOff" }
    ],
    capabilities: [
      { title: "Dedicated Support Tickets", description: "A structured portal for your team to submit bug and support queries.", iconName: "FileText" },
      { title: "Server Patch Management", description: "Apply regular OS and database updates to maintain system health.", iconName: "Settings" },
      { title: "24/7 Uptime Monitor", description: "Automated checks with email and SMS alerts for server drops.", iconName: "Bell" },
      { title: "Backup Audits", description: "Verify cloud backups regularly to ensure quick recovery.", iconName: "Cloud" },
      { title: "User Assistance", description: "Help administrators set up roles, reset credentials, and navigate features.", iconName: "Users" },
      { title: "Feature Enhancements", description: "Add database columns, edit menu text, and sync API routes.", iconName: "PlusCircle" }
    ],
    benefits: [
      { title: "Zero Operations Downtime", description: "Dedicated support resolving bugs quickly to keep operations running.", iconName: "CheckCircle" },
      { title: "Secure, Patched Servers", description: "Regular security updates shield your database from threats.", iconName: "Shield" },
      { title: "Quick Content Changes", description: "Text and layout updates are deployed in hours.", iconName: "Zap" }
    ],
    useCases: [
      {
        title: "Logistics ERP Maintenance",
        problem: "Company had no support developers, halting billing on database errors.",
        solution: "A maintenance agreement with regular monitoring and quick support.",
        benefit: "Operational downtime reduced to zero, and billing issues resolved in minutes."
      }
    ],
    process: [
      { step: 1, title: "Onboarding Audit", description: "Auditing application code, server access, and database credentials." },
      { step: 2, title: "Backup Config", description: "Configuring backup routines and checking local recovery logs." },
      { step: 3, title: "Uptime Setup", description: "Setting up server pings and configuring Slack/email alert integrations." },
      { step: 4, title: "Portal Onboarding", description: "Onboarding client staff to our support ticketing dashboard." },
      { step: 5, title: "Monthly SLA Support", description: "Monitoring uptime, fixing bugs, and sending service logs." }
    ],
    technologies: ["GitLab / GitHub", "Docker", "AWS CloudWatch", "UptimeRobot", "Linux Shell", "Jira"],
    deliverables: ["Support ticket history", "Uptime monitor summaries", "Malware check certificates", "Backup verification sheets", "SLA progress reports"],
    industries: ["Logistics", "Retail", "Manufacturing", "Hospitality", "Education"],
    FAQs: [
      { question: "What is your ticket response SLA?", answer: "Critical system issues are addressed within 1 to 2 hours, while standard edits are resolved within 24 hours." },
      { question: "Can we bundle support hours with feature updates?", answer: "Yes, our support plans include both monitoring hours and developer hours for custom updates." }
    ],
    relatedServiceSlugs: ["cloud-solutions", "website-maintenance", "software-testing"]
  }
];
