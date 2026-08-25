import { article, callout, list, note, paragraph, steps, table, tip, warning } from "./helpers";
import type { DocumentationArticle } from "./types";

export const aiAutomationArticles: DocumentationArticle[] = [
  article({
    slug: "ai-agents-quick-start",
    categoryId: "ai-automation",
    title: "AI Agents — Quick Start",
    description:
      "Create your first AI agent, give it a role and a knowledge source, then test it safely.",
    keywords: ["ai", "agents", "assistants", "automation", "quick start"],
    readMinutes: 6,
    updatedAt: "2026-03-03",
    sections: [
      {
        id: "what-is-an-agent",
        heading: "What is an AI agent?",
        blocks: [
          paragraph(
            "An AI agent is a configurable assistant that performs a defined job — answering, qualifying, drafting or notifying — using your data as its source of truth."
          ),
        ],
      },
      {
        id: "create-agent",
        heading: "Create an agent",
        blocks: [
          steps([
            "Open Automation, then AI Agents.",
            "Name the agent and choose its role — Support, Sales or Operations.",
            "Describe its instructions in plain language.",
            "Connect a knowledge source: your documentation, FAQs or product catalogues.",
            "Save and run a test in the sandbox.",
          ]),
          tip("Keep the instruction short and specific. A focused agent is far more reliable."),
        ],
      },
      {
        id: "review",
        heading: "Review before releasing",
        blocks: [
          paragraph(
            "AI makes mistakes. Test edge cases, set a confidence threshold for automatic answers, and route anything uncertain to a human."
          ),
          list([
            "Test at least five realistic questions.",
            "Check answers against your current pricing and policy.",
            "Route low-confidence responses to a human agent.",
          ]),
          warning("An agent is only as good as its knowledge base — keep the source data current."),
        ],
      },
      {
        id: "publish",
        heading: "Publish and monitor",
        blocks: [
          steps([
            "Move the agent to Production.",
            "Connect a channel: website chat, WhatsApp or portal.",
            "Watch the conversation log for question types.",
            "Update the knowledge source from the reports.",
          ]),
        ],
      },
    ],
    relatedArticleIds: ["ai-chatbot-launch", "ai-assisted-operations", "lead-qualification-setup"],
  }),

  article({
    slug: "ai-chatbot-launch",
    categoryId: "ai-automation",
    title: "AI Chatbots — Knowledge Base & Launch",
    description:
      "Build a knowledge base, train a chatbot and publish it on your website or portal.",
    keywords: ["ai", "chatbot", "knowledge base", "website", "launch"],
    readMinutes: 7,
    updatedAt: "2026-03-04",
    sections: [
      {
        id: "knowledge-base",
        heading: "Prepare the knowledge base",
        blocks: [
          paragraph(
            "Answer quality depends on the knowledge base. Upload policy, product, service and FAQ content in a clean structure."
          ),
          list([
            "Split content into short, self-contained answers.",
            "Keep facts such as prices and timings current.",
            "Avoid duplicates that contradict each other.",
          ]),
        ],
      },
      {
        id: "training",
        heading: "Train and test",
        blocks: [
          steps([
            "Index the knowledge base from the Chatbot workspace.",
            "Test with typical and tricky questions.",
            "Review the confidence scores on answers.",
            "Set a fallback greeting for low-confidence cases.",
          ]),
          note("Re-index whenever you edit the knowledge base — the live bot automatically answers from the latest approved set."),
        ],
      },
      {
        id: "embed",
        heading: "Embed on your website",
        blocks: [
          paragraph(
            "Copy the embed snippet from the launch screen and paste it before the closing body tag. The widget loads asynchronously and stays styled to your brand."
          ),
        ],
      },
    ],
    relatedArticleIds: ["ai-agents-quick-start", "process-workflow-automation", "api-integration-guide"],
  }),

  article({
    slug: "process-workflow-automation",
    categoryId: "ai-automation",
    title: "Process & Workflow Automation",
    description:
      "Design automated flows for approvals, notifications and data tasks across modules.",
    keywords: ["automation", "workflow", "triggers", "notifications", "process"],
    readMinutes: 6,
    updatedAt: "2026-03-05",
    sections: [
      {
        id: "triggers",
        heading: "Triggers and actions",
        blocks: [
          table(
            ["Trigger", "Example action"],
            [
              ["Record created", "Assign sales rep, notify manager"],
              ["Record updated", "Send follow-up reminder"],
              ["Status changed", "Open approval chain"],
              ["Schedule reached", "Run daily inventory snapshot"],
            ]
          ),
        ],
      },
      {
        id: "create-workflow",
        heading: "Create an automation",
        blocks: [
          steps([
            "Open Automation, then Workflows, and choose a trigger.",
            "Pick the module and record the event applies to.",
            "Add conditions — amount, branch or department.",
            "Compose the actions and recipients.",
            "Enable and test with a sample record.",
          ]),
        ],
      },
      {
        id: "best-practice",
        heading: "Best practices",
        blocks: [
          list([
            "Start with one automation and observe the logs.",
            "Set an error recipient so failures are visible.",
            "Version your flows before making changes.",
            "Respect rate limits when calling external APIs.",
          ]),
          callout("Test in demo first", "Run automations against the demo branch until they behave exactly as expected."),
        ],
      },
    ],
    relatedArticleIds: ["workflow-approval-setup", "ai-agents-quick-start", "api-integration-guide"],
  }),

  article({
    slug: "lead-qualification-setup",
    categoryId: "ai-automation",
    title: "AI Lead Qualification Flows",
    description:
      "Let AI score, route and nurture your leads before a human ever picks up the phone.",
    keywords: ["ai", "leads", "qualification", "scoring", "routing"],
    readMinutes: 5,
    updatedAt: "2026-03-06",
    sections: [
      {
        id: "scoring",
        heading: "Lead scoring",
        blocks: [
          paragraph(
            "AI reads the lead source, answers, budget and timing signals to produce a score. Your sales rules map scores to priorities."
          ),
          note("Scores alone should never sink leads — always retain a human review path."),
        ],
      },
      {
        id: "routing",
        heading: "Route and follow up",
        blocks: [
          steps([
            "Define priority bands on the score.",
            "Route hot leads to the fastest-responding rep.",
            "Send richer nurture content to medium leads.",
            "Drop low signals into a re-qualification pool with a reminder.",
          ]),
        ],
      },
      {
        id: "reporting",
        heading: "Measure impact",
        blocks: [
          paragraph(
            "The funnel report shows conversion by lead source and score band, so you can tune the model every month."
          ),
        ],
      },
    ],
    relatedArticleIds: ["crm-pipeline-setup", "ai-agents-quick-start", "ai-chatbot-launch"],
  }),
];