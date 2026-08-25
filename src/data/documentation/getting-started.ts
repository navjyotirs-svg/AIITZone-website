import { article, callout, list, note, paragraph, steps, table, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const gettingStartedArticles: DocumentationArticle[] = [
  article({
    slug: "platform-overview",
    categoryId: "getting-started",
    title: "NGSPL Platform Overview",
    description:
      "A guided tour of the NGSPL product suite and how modules connect to a single source of truth.",
    keywords: ["overview", "platform", "modules", "dashboard", "introduction"],
    readMinutes: 6,
    updatedAt: "2026-02-10",
    sections: [
      {
        id: "what-is-the-platform",
        heading: "What is the NGSPL platform?",
        blocks: [
          paragraph(
            "NGSPL delivers connected software for business, industry, AI and cloud operations. Instead of separate tools that never talk to each other, your organisation works from one source of truth — the same customer, student, patient, item or employee record is shared across modules."
          ),
          table(
            ["Layer", "What it covers", "Example"],
            [
              ["Business software", "ERP, CRM, HRMS, inventory, billing", "Sales order to invoice"],
              ["Industry software", "Restaurant, hotel, school, hospital", "Room reservation to stay bill"],
              ["AI & automation", "Agents, chatbots, workflows", "Lead auto-qualification"],
              ["Cloud & integrations", "Hosting, APIs, payments, backups", "Payment gateway sync"],
            ]
          ),
        ],
      },
      {
        id: "how-modules-share-data",
        heading: "How modules share data",
        blocks: [
          paragraph(
            "Entity records are stored once per instance. Roles control how much of that record a user can view or edit, and activity from any module feeds the same dashboards and reports."
          ),
          list([
            "A customer record powers CRM, billing and support screens together.",
            "A stock item used in a sale automatically reduces available inventory.",
            "A tenant record (company, campus or hotel) keeps branches from seeing into each other.",
          ]),
        ],
      },
      {
        id: "navigating",
        heading: "Navigating the platform",
        blocks: [
          paragraph(
            "Use the left navigation to switch modules, the top bar to search or open notifications, and the profile menu for account, roles and security settings."
          ),
          steps([
            "Sign in with the email and password provided by your onboarding team.",
            "Choose a module from the sidebar — Sales, Inventory, HR, Accounts or your industry module.",
            "Use the global search in the top bar to jump to a customer, invoice, item or patient ID.",
          ]),
          tip("The search bar accepts partial IDs — start typing an invoice or token number and matching records appear."),
        ],
      },
      {
        id: "whats-next",
        heading: "What to explore next",
        blocks: [
          list([
            "Finish account setup and activation to complete your organisation profile.",
            "Review user roles and permissions so the right people see the right screens.",
            "Follow the first module setup guide before your go-live date.",
          ]),
        ],
      },
    ],
    relatedArticleIds: ["account-setup", "user-roles-permissions", "dashboard-navigation"],
  }),

  article({
    slug: "account-setup",
    categoryId: "getting-started",
    title: "Account Setup & Activation",
    description:
      "Activate your account, complete the company profile and connect your business branches.",
    keywords: ["account", "activation", "profile", "branch", "setup"],
    readMinutes: 7,
    updatedAt: "2026-02-12",
    sections: [
      {
        id: "activation",
        heading: "Activating your account",
        blocks: [
          paragraph(
            "Your onboarding team issues an activation invite by email. The invite contains your tenant key and a one-time activation link that expires after 72 hours."
          ),
          warning("If the link has expired, request a new invite — never share an activation token or recovery email with anyone."),
          steps([
            "Open the activation email and click Activate my account.",
            "Choose a password of at least 10 characters with mixed case and a number.",
            "Add a recovery email, then sign in with your new credentials.",
          ]),
        ],
      },
      {
        id: "company-profile",
        heading: "Complete the company profile",
        blocks: [
          paragraph(
            "After activation, fill in organisation settings so documents and reports carry the correct branding."
          ),
          steps([
            "Go to Settings, then Organisation, and add the legal name, address, tax ID and logo.",
            "Set the fiscal year start, default currency and time zone.",
            "Add the primary contact and support email shown on automated emails.",
          ]),
          note("Changes here apply to every PDF or email generated by the platform — keep them current."),
        ],
      },
      {
        id: "branches",
        heading: "Add branches and locations",
        blocks: [
          paragraph(
            "Multi-branch teams keep one parent tenant with branch records. Inventory, registers and reports can be filtered per branch while totals roll up at the parent level."
          ),
          table(
            ["Setting", "Purpose", "Example"],
            [
              ["Branch name", "Shown on reports and invoices", "Delhi — Main Office"],
              ["Branch code", "Short reference for automation", "DEL-01"],
              ["Address", "Used on printed bills and receipts", "Full street address"],
              ["Active", "Soft-switch without deleting data", "Enabled / Disabled"],
            ]
          ),
        ],
      },
    ],
    relatedArticleIds: ["platform-overview", "dashboard-navigation", "user-roles-permissions"],
  }),

  article({
    slug: "user-roles-permissions",
    categoryId: "getting-started",
    title: "User Roles & Permissions",
    description:
      "Create roles, grant module access and keep sensitive records controlled role-by-role.",
    keywords: ["roles", "permissions", "users", "access", "security"],
    readMinutes: 6,
    updatedAt: "2026-02-14",
    sections: [
      {
        id: "how-access-works",
        heading: "How access works",
        blocks: [
          paragraph(
            "Permissions are role-based. A role is a security template, such as Billing Clerk or Finance Manager, and users are added to roles. Change a role and every member is updated at once."
          ),
        ],
      },
      {
        id: "built-in-roles",
        heading: "Built-in roles",
        blocks: [
          table(
            ["Role", "Typical access", "Use when"],
            [
              ["Super Admin", "Everything, including tenant settings", "Owner or operations lead"],
              ["Branch Manager", "Their branches, most modules", "Single-site supervisor"],
              ["Operator / Clerk", "Enter and edit data, limited delete", "Billing and data entry"],
              ["Viewer", "Read-only", "Audit and reporting users"],
              ["Accountant", "Finance modules and approvals", "Accounts team"],
            ]
          ),
        ],
      },
      {
        id: "create-a-role",
        heading: "Create or edit a role",
        blocks: [
          steps([
            "Open Settings, Users, then Roles and select New Role.",
            "Name the role and choose the modules it can open.",
            "Toggle the allowed actions — View, Create, Edit, Delete or Approve.",
            "Restrict some roles to branch-level data only.",
            "Save, then add team members to the role.",
          ]),
          tip(
            "Keep roles broad and few. Spreading users across too many tiny roles makes revocations and audits slower."
          ),
        ],
      },
      {
        id: "revoking",
        heading: "Revoking access",
        blocks: [
          paragraph(
            "Removing a departed member from their role invalidates active sessions. You can also deactivate the user so historical logs are retained for audits."
          ),
        ],
      },
    ],
    relatedArticleIds: ["role-permission-errors", "account-setup", "login-access-issues"],
  }),

  article({
    slug: "dashboard-navigation",
    categoryId: "getting-started",
    title: "Dashboard & Navigation Guide",
    description:
      "Learn every part of the main dashboard — widgets, filters, reports and the global search.",
    keywords: ["dashboard", "navigation", "widgets", "reports", "filters"],
    readMinutes: 5,
    updatedAt: "2026-02-15",
    sections: [
      {
        id: "dashboard-widgets",
        heading: "Dashboard widgets",
        blocks: [
          paragraph(
            "The dashboard is a configurable set of widgets covering sales today, stock alerts, pending approvals, open invoices and activity streams. Widgets can be moved, collapsed or removed per user."
          ),
        ],
      },
      {
        id: "configure",
        heading: "Configure your dashboard",
        blocks: [
          steps([
            "Click the Layout button at the top of the dashboard.",
            "Toggle each widget on or off for your view.",
            "Some widgets accept a date range or branch filter.",
            "Save your layout so it persists for your user only.",
          ]),
          tip("Filtered widgets respect your branch role — a branch operator cannot add a head-office view."),
        ],
      },
      {
        id: "reports",
        heading: "Reports and breakdowns",
        blocks: [
          paragraph(
            "Every report can be filtered by date range, branch, status and collection. Use the Report library to find a breakdown without rebuilding it."
          ),
          list([
            "Sales and billing summary",
            "Inventory stock movement",
            "Ledger, receivables and payables",
            "Employee attendance and payroll",
            "Patient, student or guest summaries (industry editions)",
          ]),
        ],
      },
      {
        id: "global-search",
        heading: "Global search",
        blocks: [
          paragraph(
            "Press the / key in most screens to focus the global search, then type a record ID, name or token. Auto-complete results jump straight to the record."
          ),
        ],
      },
    ],
    relatedArticleIds: ["platform-overview", "first-module-setup", "data-synchronization"],
  }),

  article({
    slug: "first-module-setup",
    categoryId: "getting-started",
    title: "Your First Module Setup",
    description:
      "A repeatable setup script for any module before live usage — masters, security, numbering and go-live.",
    keywords: ["module", "setup", "go-live", "masters", "baselines"],
    readMinutes: 8,
    updatedAt: "2026-02-16",
    sections: [
      {
        id: "preparation",
        heading: "Prepare before you build",
        blocks: [
          paragraph(
            "A clean setup prevents hours of corrections. Collect your document numbering rule, tax codes, print template preferences and choose one branch to use as the demo environment first."
          ),
        ],
      },
      {
        id: "setup-order",
        heading: "Recommended setup order",
        blocks: [
          steps([
            "Configure organisation settings and the fiscal year.",
            "Create users and roles — start with a Viewer and an Operator role.",
            "Define masters: item, customer, supplier and tax masters.",
            "Set default payment terms and pricing classes.",
            "Import any baseline records you already hold as data.",
            "Run transactions in the demo branch and reconcile before go-live.",
          ]),
        ],
      },
      {
        id: "validation",
        heading: "Validation script",
        blocks: [
          list([
            "Create a customer, an item and a bill in the demo branch.",
            "Verify inventory changes and ledger postings after the bill.",
            "Confirm the printed bill carries your logo, address and tax numbers.",
            "Take a backup from Settings once validation passes.",
          ]),
          callout(
            "Ready for live?",
            "Only move to the live branch when the validation script passes. Our delivery team can enable Production mode after your sign-off."
          ),
        ],
      },
    ],
    relatedArticleIds: ["dashboard-navigation", "platform-overview", "billing-pos-first-bill"],
  }),
];