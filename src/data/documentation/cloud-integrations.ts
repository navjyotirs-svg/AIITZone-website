import { article, callout, list, note, paragraph, steps, table, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const cloudIntegrationArticles: DocumentationArticle[] = [
  article({
    slug: "cloud-deployment-basics",
    categoryId: "cloud-integrations",
    title: "Cloud Deployment Basics",
    description:
      "Understand where your data lives, who runs maintenance and how deployments are managed.",
    keywords: ["cloud", "deployment", "hosting", "infrastructure", "uptime"],
    readMinutes: 5,
    updatedAt: "2026-03-07",
    sections: [
      {
        id: "where-we-host",
        heading: "Where your instance lives",
        blocks: [
          paragraph(
            "NGSPL applications run on secure cloud infrastructure with automated backups and monitoring. Your tenant is isolated with its own database and encryption keys."
          ),
        ],
      },
      {
        id: "deploy-new",
        heading: "Setting up a new environment",
        blocks: [
          steps([
            "Choose production or staging for the environment.",
            "Provide the domain name and SSL preferences.",
            "Select the region closest to your users.",
            "Complete the checkout — your stack is provisioned automatically.",
            "Verify login with a test account.",
          ]),
        ],
      },
      {
        id: "upgrades",
        heading: "Upgrades and rollbacks",
        blocks: [
          paragraph(
            "Releases are rolled out to staging first, then production, with a snapshot taken before each production deployment so rollback is instant if anything is off."
          ),
          note("Feature requests and bugfixes ship on your mainten range cadence. You are notified before each maintenance window."),
        ],
      },
    ],
    relatedArticleIds: ["backup-recovery", "devops-deployment", "browser-performance-issues"],
  }),

  article({
    slug: "api-integration-guide",
    categoryId: "cloud-integrations",
    title: "API & Webhook Integration Guide",
    description:
      "Authenticate to the NGSPL API, read and write records, and subscribe to webhooks.",
    keywords: ["api", "webhooks", "integration", "authentication", "developer"],
    readMinutes: 8,
    updatedAt: "2026-03-08",
    sections: [
      {
        id: "credentials",
        heading: "Getting API credentials",
        blocks: [
          paragraph(
            "Issue credentials from Settings, API Keys. Each key is scoped to the roles it inherits, so a key carries the same permissions as the user who created it."
          ),
          warning("Treat API keys like passwords — never embed them in client-side code or public repositories."),
        ],
      },
      {
        id: "auth",
        heading: "Authentication",
        blocks: [
          paragraph("Authenticate with a bearer token in the Authorization header on every request."),
          steps([
            "Send your key to the token endpoint.",
            "Receive a short-lived access token.",
            "Include it as: Authorization: Bearer <token>.",
          ]),
        ],
      },
      {
        id: "webhooks",
        heading: "Webhooks",
        blocks: [
          paragraph(
            "Subscribe to events to be notified the moment they happen. Each delivery is a signed POST payload that you acknowledge."
          ),
          list([
            "Choose events such as bill.created or student.updated.",
            "Provide your HTTPS endpoint.",
            "Verify the HMAC signature before processing.",
            "Return 200 quickly to avoid retries.",
          ]),
          tip("Store your secret securely and verify every signature — this protects your endpoint from forged events."),
        ],
      },
    ],
    relatedArticleIds: ["payment-gateway-setup", "data-synchronization", "integration-errors"],
  }),

  article({
    slug: "payment-gateway-setup",
    categoryId: "cloud-integrations",
    title: "Payment Gateway Setup",
    description:
      "Connect a payment provider, configure modes and reconcile settlements in your ledger.",
    keywords: ["payments", "gateway", "upi", "cards", "reconciliation"],
    readMinutes: 6,
    updatedAt: "2026-03-09",
    sections: [
      {
        id: "credentials",
        heading: "Connect your provider",
        blocks: [
          steps([
            "Obtain merchant credentials from your payment provider.",
            "Open Settings, Payments, and select the provider.",
            "Paste the credentials into Live Mode.",
            "Run a test transaction before going live.",
          ]),
        ],
      },
      {
        id: "modes",
        heading: "Payment modes",
        blocks: [
          table(
            ["Mode", "Commonly used for"],
            [
              ["UPI", "Walk-in counters and online checkout"],
              ["Cards", "Hospitality and e-commerce slabs"],
              ["Wallets", "Consumer apps"],
              ["Bank transfer / NEFT", "Ledger accounts and hospitality"],
            ]
          ),
        ],
      },
      {
        id: "reconciliation",
        heading: "Reconciliation",
        blocks: [
          paragraph(
            "Gateway settlements sync into your accounts automatically when enabled. Use the reconciliation screen to match gateway and bank totals daily."
          ),
          callout("Refunds", "Initiate refunds from the original bill or transaction — the note record is required for audit."),
        ],
      },
    ],
    relatedArticleIds: ["billing-pos-first-bill", "api-integration-guide", "cloud-deployment-basics"],
  }),

  article({
    slug: "backup-recovery",
    categoryId: "cloud-integrations",
    title: "Backups & Recovery",
    description:
      "Understand automatic backups, retention periods and how to restore data safely.",
    keywords: ["backup", "restore", "recovery", "data", "point-in-time"],
    readMinutes: 5,
    updatedAt: "2026-03-10",
    sections: [
      {
        id: "scheduled-backups",
        heading: "Scheduled backups",
        blocks: [
          paragraph(
            "Your tenant is backed up automatically and snapshots are retained on a schedule. Restores are available from any retained snapshot point."
          ),
        ],
      },
      {
        id: "self-restore",
        heading: "Restoring a snapshot",
        blocks: [
          steps([
            "Open Settings, Backups.",
            "Pick a snapshot from the list.",
            "Choose a new environment for a preview restore.",
            "Validate the data, then promote it.",
          ]),
          warning("Restoring overwrites existing data in the target environment. Always preview first."),
        ],
      },
      {
        id: "export",
        heading: "Exporting your data",
        blocks: [
          paragraph(
            "Full exports in spreadsheet and PDF formats are available for customers who need an offline copy, audits or migrations."
          ),
        ],
      },
    ],
    relatedArticleIds: ["cloud-deployment-basics", "devops-deployment", "data-synchronization"],
  }),

  article({
    slug: "security-best-practices",
    categoryId: "cloud-integrations",
    title: "Security Best Practices",
    description:
      "Protect access with strong policies, two-factor authentication and session controls.",
    keywords: ["security", "2fa", "password", "access", "audit"],
    readMinutes: 5,
    updatedAt: "2026-03-11",
    sections: [
      {
        id: "account-hygiene",
        heading: "Account hygiene",
        blocks: [
          list([
            "Use a unique password per site.",
            "Enable two-factor authentication for admins.",
            "Rotate credentials of departed staff promptly.",
            "Review active sessions from the profile menu.",
          ]),
        ],
      },
      {
        id: "least-privilege",
        heading: "Least-privilege access",
        blocks: [
          paragraph(
            "Give users only the roles they need, and keep confidential modules to a short list. Role reviews each quarter keep exposure low."
          ),
        ],
      },
      {
        id: "audit-log",
        heading: "Using the audit log",
        blocks: [
          paragraph(
            "The audit log records who changed what and when — logins, exports, deletions and role changes. Use it to investigate suspicious activity promptly."
          ),
          warning("Audit logs are append-only. Do not grant delete or edit rights to the audit log to anyone."),
        ],
      },
    ],
    relatedArticleIds: ["user-roles-permissions", "login-access-issues", "backup-recovery"],
  }),

  article({
    slug: "devops-deployment",
    categoryId: "cloud-integrations",
    title: "Deployment & DevOps for Developers",
    description:
      "Release workflow, environment variables and CI/CD integration for your product team.",
    keywords: ["deployment", "devops", "ci cd", "environments", "releases"],
    readMinutes: 6,
    updatedAt: "2026-03-12",
    sections: [
      {
        id: "environments",
        heading: "Environment model",
        blocks: [
          table(
            ["Environment", "Purpose"],
            [
              ["Development", "Local builds and experiments"],
              ["Staging", "Pre-deploy validation"],
              ["Production", "Customer-facing data"],
            ]
          ),
        ],
      },
      {
        id: "ci-cd",
        heading: "Continuous delivery",
        blocks: [
          paragraph(
            "Changes merge to main, automated checks run, a staging build deploys — then production follows after approval. Providers definitely recognize this standard flow."
          ),
        ],
      },
      {
        id: "release",
        heading: "Safe releases",
        blocks: [
          list([
            "Run migrations forward and backward safely.",
            "Set feature flags so risky toggles can fall.",
            "Watch error tracking 24 hours after launch.",
            "Keep the rollback snapshot until stability confirms.",
          ]),
        ],
      },
    ],
    relatedArticleIds: ["cloud-deployment-basics", "api-integration-guide", "data-synchronization"],
  }),
];