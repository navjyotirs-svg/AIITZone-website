import { article, list, note, paragraph, steps, table, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const businessSoftwareArticles: DocumentationArticle[] = [
  article({
    slug: "erp-modules-basics",
    categoryId: "business-software",
    title: "ERP Modules Basics",
    description:
      "Understand the finance, sales, procurement, inventory and payroll flows inside the NGSPL ERP.",
    keywords: ["ERP", "modules", "finance", "inventory", "procurement", "accounting"],
    readMinutes: 6,
    updatedAt: "2026-02-18",
    sections: [
      {
        id: "modules",
        heading: "Core modules",
        blocks: [
          table(
            ["Module", "Purpose", "Key master"],
            [
              ["Finance / Accounts", "Ledgers, receivables, payables, taxes", "Chart of accounts"],
              ["Inventory", "Items, warehouses and movements", "Units and categories"],
              ["Sales", "Orders, invoices and credit notes", "Customers and price lists"],
              ["Procurement", "Purchase requests, orders and GRN", "Supplier master"],
              ["Payroll", "Attendance through to payslips", "Pay heads"],
            ]
          ),
        ],
      },
      {
        id: "sequences",
        heading: "Document numbers and sequences",
        blocks: [
          paragraph(
            "Each document class runs its own number sequences, and sequences can be scoped per branch and per fiscal year."
          ),
          warning(
            "Sequences must be unique. Resetting a sequence fails loudly if invoices already exist beyond the new range — choose a range that covers the full year."
          ),
        ],
      },
      {
        id: "role-in-reports",
        heading: "Where ERP shows up in reports",
        blocks: [
          paragraph(
            "ERP feeds the company dashboards: receivables aging, cash position, stock valuation and average order value all come from the same ledger entries."
          ),
        ],
      },
    ],
    relatedArticleIds: ["crm-pipeline-setup", "inventory-setup", "billing-pos-first-bill"],
  }),

  article({
    slug: "crm-pipeline-setup",
    categoryId: "business-software",
    title: "CRM — Setting Up Lead Pipelines",
    description:
      "Design sales pipelines, track lead stages and hand qualified deals to billing or delivery.",
    keywords: ["CRM", "pipeline", "leads", "opportunities", "stages"],
    readMinutes: 6,
    updatedAt: "2026-02-19",
    sections: [
      {
        id: "pipeline-design",
        heading: "Design your pipeline",
        blocks: [
          paragraph(
            "A pipeline is a list of stages a deal moves through, from New Lead to Closed-Won or Closed-Lost. A typical flow looks like this:"
          ),
          list([
            "New lead",
            "Contacted",
            "Qualified",
            "Proposal sent",
            "Negotiation",
            "Closed-won",
            "Closed-lost",
          ]),
        ],
      },
      {
        id: "create-pipeline",
        heading: "Create or edit a pipeline",
        blocks: [
          steps([
            "Open CRM, then Pipelines, and select New Pipeline.",
            "Give each stage a name and an optional probability value.",
            "Assign an owner role that manages each stage.",
            "Enable re-assign automation when a stage changes.",
            "Save the pipeline.",
          ]),
          note("Each branch can have its own pipeline or share one — the branch rule decides."),
        ],
      },
      {
        id: "automation",
        heading: "Automation you can switch on",
        blocks: [
          list([
            "Auto-assign new leads to sales reps in round-robin order.",
            "Send a welcome email when a lead reaches Contacted.",
            "Notify billing automatically when a deal closes.",
            "Release custom fields when a deal is lost, ready for re-qualification.",
          ]),
        ],
      },
    ],
    relatedArticleIds: ["lead-qualification-setup", "erp-modules-basics", "platform-overview"],
  }),

  article({
    slug: "hrms-employee-setup",
    categoryId: "business-software",
    title: "HRMS — Onboarding, Attendance & Payroll",
    description:
      "Add employees, capture attendance, set up pay heads, manage leave and run a payroll cycle.",
    keywords: ["HRMS", "employees", "attendance", "payroll", "leave", "onboarding"],
    readMinutes: 8,
    updatedAt: "2026-02-21",
    sections: [
      {
        id: "employee-master",
        heading: "Create the employee master",
        blocks: [
          steps([
            "Open HRMS, then Employees.",
            "Add personal details, branch, department, designation and joining date.",
            "Set compensation in standard or CTC mode — salary heads follow automatically.",
            "Attach documents to the employee file.",
            "Save to generate the employee code.",
          ]),
          paragraph(
            "Employee codes are used on attendance and payroll and become part of the audit trail."
          ),
        ],
      },
      {
        id: "attendance",
        heading: "Attendance and shifts",
        blocks: [
          paragraph(
            "Attendance can be captured by device, mobile clock-in, biometric integration or manual entry. Automatic rules can mark late arrivals and send alerts."
          ),
          list([
            "Device or API check-ins sync in near real time.",
            "Manual overrides require a note that is kept in the audit trail.",
            "Overtime applies only when enabled by your policy head.",
          ]),
        ],
      },
      {
        id: "pay-run",
        heading: "Run a payroll cycle",
        blocks: [
          steps([
            "Create and unlock the payroll period.",
            "Verify attendance-derived and salary head values.",
            "Review deductions such as tax, advances and leaves column by column.",
            "Preview payslips and make corrections.",
            "Run the pay run to generate payslips and a bank transfer export.",
          ]),
        ],
      },
      {
        id: "rollover",
        heading: "Leave balances",
        blocks: [
          paragraph(
            "Leave accrues from the leave policy for each head. Opening balances are set during onboarding and carry between years unless a policy closes them."
          ),
        ],
      },
    ],
    relatedArticleIds: ["workflow-approval-setup", "user-roles-permissions", "role-permission-errors"],
  }),

  article({
    slug: "inventory-setup",
    categoryId: "business-software",
    title: "Inventory — Items, Units & Reorder Levels",
    description:
      "Create item masters, unit conversions, warehouses and alert-triggered reorder levels.",
    keywords: ["inventory", "items", "stock", "units", "reorder", "warehouse"],
    readMinutes: 6,
    updatedAt: "2026-02-22",
    sections: [
      {
        id: "item-master",
        heading: "Item master",
        blocks: [
          steps([
            "Open Inventory, then Items.",
            "Create categories first — food, beverages, and so on.",
            "Add the item, its unit of measure and default tax rate.",
            "Choose the costing method — FIFO or moving average.",
            "Enable batch and expiry tracking for food and pharma lines.",
            "Save the item card.",
          ]),
        ],
      },
      {
        id: "units",
        heading: "Unit conversions",
        blocks: [
          paragraph("Express stock in more than one unit — cartons and pieces, crates and bottles."),
          table(
            ["Base unit", "Alternate", "Factor", "When used"],
            [
              ["Piece", "Dozen", "12", "POS quantities"],
              ["Kilogram", "Gram", "1000", "Recipe scaling"],
              ["Litres", "Bottle", "1 bottle = 0.5 L", "Bottle-size variants"],
            ]
          ),
        ],
      },
      {
        id: "reorder",
        heading: "Reorder levels and alerts",
        blocks: [
          paragraph(
            "A reorder point triggers a stock alert, and an order quantity suggests how much to request from suppliers. The dashboard card lets you act straight from the alert."
          ),
          note(
            "Reorder reports roll up from every branch, so a pharmacy or kitchen never runs out if forecasts are respected."
          ),
        ],
      },
    ],
    relatedArticleIds: ["erp-modules-basics", "billing-pos-first-bill", "data-synchronization"],
  }),

  article({
    slug: "billing-pos-first-bill",
    categoryId: "business-software",
    title: "Billing & POS — Creating Your First Bill",
    description:
      "Add lines, apply taxes and discounts, take payment and print or email a bill in minutes.",
    keywords: ["billing", "POS", "invoice", "payment", "receipt", "bill"],
    readMinutes: 5,
    updatedAt: "2026-02-23",
    sections: [
      {
        id: "open-billing",
        heading: "Open a billing console",
        blocks: [
          paragraph(
            "Billing consoles open a counter per branch. If a register is already open, other operators signing into the same counter add records to the same bill session."
          ),
        ],
      },
      {
        id: "first-bill",
        heading: "Create the first bill",
        blocks: [
          steps([
            "Select the customer — or create a walk-in customer.",
            "Scan or search items to add lines; quantities and prices are pre-filled.",
            "Apply the tax rate, defaulted from the item and store tax group.",
            "Add discounts as a percent or amount, with a reason note.",
            "Choose a payment method: cash, card, UPI, credit or account.",
            "Save the bill, then print or email it from the receipt action.",
          ]),
        ],
      },
      {
        id: "payments-held",
        heading: "Partial and split payments",
        blocks: [
          paragraph(
            "You can split one bill between card and cash, or hold a deposit against the bill and finalise the rest later."
          ),
          tip("For restaurants: hold bills until the table closes, then settle several at once."),
        ],
      },
      {
        id: "rounding",
        heading: "Rounding and taxes",
        blocks: [
          paragraph(
            "Rounding rules round totals to the nearest configured unit. Taxes use the item tax master plus the bill tax group, and the receipt shows the tax line sums."
          ),
        ],
      },
    ],
    relatedArticleIds: ["restaurant-pos-setup", "payment-gateway-setup", "erp-modules-basics"],
  }),

  article({
    slug: "workflow-approval-setup",
    categoryId: "business-software",
    title: "Setup Workflow Approvals",
    description:
      "Define approval chains for orders, bills, expenses and leave — conditional on amounts and roles.",
    keywords: ["workflow", "approval", "expense", "order", "leave approval"],
    readMinutes: 5,
    updatedAt: "2026-02-24",
    sections: [
      {
        id: "what-are-workflows",
        heading: "What are workflows?",
        blocks: [
          paragraph(
            "Workflows route documents through structured approval chains. Any document with an Approve action can flow through a chain, and conditions such as amount or branch decide which route is taken."
          ),
        ],
      },
      {
        id: "create-a-workflow",
        heading: "Create a workflow",
        blocks: [
          steps([
            "Open Operations, then Workflows.",
            "Choose a document type and the starting event.",
            "Add a condition — for example, amount above 1,00,000 or branch equals.",
            "Order the steps and set who approves at each step.",
            "Enable the workflow and save.",
            "Watch executions in the live monitor dashboard.",
          ]),
        ],
      },
      {
        id: "conditional",
        heading: "Conditional branches",
        blocks: [
          paragraph(
            "One workflow can contain internal branches. For example, requests under a limit auto-approve while higher requests require two managers."
          ),
          table(
            ["Amount condition", "Route"],
            [
              ["Under 15,000", "Auto-approve"],
              ["15,000 to 75,000", "Single manager"],
              ["Above 75,000", "Manager + Finance director"],
            ]
          ),
        ],
      },
    ],
    relatedArticleIds: ["hrms-employee-setup", "erp-modules-basics", "process-workflow-automation"],
  }),
];