import { article, list, note, paragraph, steps, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const troubleshootingArticles: DocumentationArticle[] = [
  article({
    slug: "login-access-issues",
    categoryId: "troubleshooting",
    title: "Fix Login & Access Issues",
    description:
      "Resolve password, locked-account and sign-in failures step by step.",
    keywords: ["login", "password", "reset", "locked", "access", "sign in"],
    readMinutes: 5,
    updatedAt: "2026-03-13",
    sections: [
      {
        id: "password-reset",
        heading: "Reset a forgotten password",
        blocks: [
          steps([
            "Open the sign-in screen and select Forgot password.",
            "Enter the email tied to your account.",
            "Open the reset link sent to you and choose a new password.",
            "Sign in and confirm your recovery email is current.",
          ]),
          tip("Reset links expire quickly — request a fresh one if yours has lapsed."),
        ],
      },
      {
        id: "locked",
        heading: "Account locked or suspended",
        blocks: [
          paragraph(
            "Repeated wrong passwords lock an account for a short window. If you still cannot sign in after the window, ask your admin to confirm the account is not suspended."
          ),
          warning("Admins should verify identity before reactivating — suspended accounts are often suspended for a reason."),
        ],
      },
      {
        id: "session",
        heading: "Session and browser issues",
        blocks: [
          list([
            "Clear cookies for this site and retry.",
            "Disable strict ad-blockers that strip the login cookie.",
            "Try a private window to rule out extension conflicts.",
            "Check that your device clock is set to automatic time.",
          ]),
        ],
      },
    ],
    relatedArticleIds: ["account-setup", "role-permission-errors", "security-best-practices"],
  }),

  article({
    slug: "role-permission-errors",
    categoryId: "troubleshooting",
    title: "Resolve Role & Permission Errors",
    description:
      "What to do when a screen or action is missing — the permission triangle, not the bug.",
    keywords: ["roles", "permissions", "access denied", "missing screen", "denied"],
    readMinutes: 5,
    updatedAt: "2026-03-14",
    sections: [
      {
        id: "symptom",
        heading: "Common symptoms",
        blocks: [
          list([
            "A module is missing from the sidebar.",
            "Save or Delete buttons are greyed out.",
            "An API or export call returns 403.",
            "A record is visible but another branch's data is not.",
          ]),
        ],
      },
      {
        id: "triangle",
        heading: "Check the permission triangle",
        blocks: [
          paragraph(
            "Access is the sum of the user's roles, the branch scope, and the module's own settings. A change to any one of these changes access."
          ),
          steps([
            "Open the user's profile and confirm their role list.",
            "Verify the role includes the module and action.",
            "Confirm the branch scope matches the record's branch.",
            "Check module settings for role-level overrides.",
          ]),
        ],
      },
      {
        id: "when-to-escalate",
        heading: "When to escalate",
        blocks: [
          paragraph(
            "If all three look correct and access still fails, capture the screen and send it to support with the user and role names. Include a sample record ID if relevant."
          ),
        ],
      },
    ],
    relatedArticleIds: ["user-roles-permissions", "login-access-issues", "security-best-practices"],
  }),

  article({
    slug: "data-synchronization",
    categoryId: "troubleshooting",
    title: "Data Synchronization Issues",
    description:
      "Understand why counts differ between screens and how to force a sync.",
    keywords: ["sync", "data", "reports", "out of sync", "dashboards"],
    readMinutes: 5,
    updatedAt: "2026-03-15",
    sections: [
      {
        id: "why-counts-differ",
        heading: "Why reports can differ",
        blocks: [
          paragraph(
            "Live screens read the current transaction table, while some dashboards cache summary values on a schedule. A few seconds to minutes of lag is normal."
          ),
          list([
            "Refresh the page to reload live data.",
            "Check the report's date range and branch filters.",
            "Verify whether the report includes draft or only confirmed documents.",
          ]),
        ],
      },
      {
        id: "force-sync",
        heading: "Force a refresh",
        blocks: [
          steps([
            "Apply the latest filters and click Refresh.",
            "If a widget still looks stale, reload the browser tab.",
            "For API consumers, re-request with the updated cursor.",
          ]),
        ],
      },
      {
        id: "escalate",
        heading: "Escalating a real mismatch",
        blocks: [
          paragraph(
            "When figures genuinely disagree after a refresh, record the three numbers (live, cached and reconciled) with timestamps and send them to support."
          ),
          note("Include the exact record IDs so we can trace the pipeline from transaction to report."),
        ],
      },
    ],
    relatedArticleIds: ["dashboard-navigation", "api-integration-guide", "integration-errors"],
  }),

  article({
    slug: "notifications-not-sending",
    categoryId: "troubleshooting",
    title: "Notifications Are Not Sending",
    description:
      "Troubleshoot email, SMS and in-app notification delivery step by step.",
    keywords: ["notifications", "email", "sms", "alerts", "delivery"],
    readMinutes: 5,
    updatedAt: "2026-03-16",
    sections: [
      {
        id: "in-app",
        heading: "In-app notifications",
        blocks: [
          steps([
            "Open the bell menu and confirm the filter is not set to Read only.",
            "Check notification preferences for that event type.",
            "Verify the role includes the notification category.",
          ]),
        ],
      },
      {
        id: "email",
        heading: "Email delivery",
        blocks: [
          list([
            "Check the Junk or Spam folder first.",
            "Confirm the recipient email is correct on the contact record.",
            "Verify your domain is authenticated for the sending address.",
            "Look for bounces on the sending report screen.",
          ]),
        ],
      },
      {
        id: "sms",
        heading: "SMS delivery",
        blocks: [
          paragraph(
            "SMS failures usually come from an unverified sender ID, low balance or an invalid number. The SMS log shows the provider status for each message."
          ),
          tip("Enable the delivery webhook so failed messages surface in your automation monitor."),
        ],
      },
    ],
    relatedArticleIds: ["process-workflow-automation", "cloud-deployment-basics", "browser-performance-issues"],
  }),

  article({
    slug: "integration-errors",
    categoryId: "troubleshooting",
    title: "Integration & API Errors",
    description:
      "Decode API status codes, webhook failures and sync errors between systems.",
    keywords: ["api", "integration", "errors", "webhook", "sync"],
    readMinutes: 6,
    updatedAt: "2026-03-17",
    sections: [
      {
        id: "status-codes",
        heading: "Reading API status codes",
        blocks: [
          list([
            "400 — Bad request: check field names and types.",
            "401 — Missing or expired token: re-authenticate.",
            "403 — The key lacks permission for this action.",
            "404 — The resource does not exist at that ID.",
            "429 — Rate limit reached: back off and retry.",
            "500 — Server error: include the request ID in your report.",
          ]),
        ],
      },
      {
        id: "webhook-failures",
        heading: "Webhook delivery failures",
        blocks: [
          steps([
            "Open the webhook log for the failing event.",
            "Confirm your endpoint returned 200 within the timeout.",
            "Check the signature validation logic.",
            "Replay the event after fixing your endpoint.",
          ]),
        ],
      },
      {
        id: "sync",
        heading: "Outbound sync stuck",
        blocks: [
          paragraph(
            "Sync jobs pause when the destination rejects a batch. Fix the rejected record, then re-run the queue from the sync monitor."
          ),
          warning("Do not skip rejected records silently — every skipped record should be visible in the error log."),
        ],
      },
    ],
    relatedArticleIds: ["api-integration-guide", "payment-gateway-setup", "data-synchronization"],
  }),

  article({
    slug: "browser-performance-issues",
    categoryId: "troubleshooting",
    title: "Slow Pages & Browser Performance",
    description:
      "Speed up the app with cache, browser and network checks before opening a ticket.",
    keywords: ["performance", "slow", "browser", "cache", "network"],
    readMinutes: 5,
    updatedAt: "2026-03-18",
    sections: [
      {
        id: "browser",
        heading: "Browser checks",
        blocks: [
          list([
            "Update to the latest version of your browser.",
            "Clear the site's cache and cookies.",
            "Disable heavy extensions, especially ad-blockers.",
            "Try a private window to confirm it is not extension-related.",
          ]),
        ],
      },
      {
        id: "network",
        heading: "Network checks",
        blocks: [
          paragraph(
            "Run a speed test and compare. Slowness on one device but not another usually points to the local network, not the application."
          ),
        ],
      },
      {
        id: "data-size",
        heading: "Large datasets",
        blocks: [
          paragraph(
            "Very large reports load faster with tighter date ranges and filters. Use Export for heavy data instead of scrolling long grids."
          ),
          tip("Filter first, then export — it is faster and easier on the server."),
        ],
      },
      {
        id: "escalate",
        heading: "When to escalate",
        blocks: [
          paragraph(
            "If the app is slow for everyone and the checks above fail, report it with your location, browser version and a time — we check infrastructure health in parallel."
          ),
        ],
      },
    ],
    relatedArticleIds: ["login-access-issues", "cloud-deployment-basics", "notifications-not-sending"],
  }),
];