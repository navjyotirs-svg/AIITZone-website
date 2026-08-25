import { FAQCategory } from "./types";

export const serviceSpecificFAQs: Record<string, FAQCategory[]> = {
  "website-development": [
    {
      id: "web-dev-core",
      label: "Website Development",
      items: [
        {
          id: "wd-duration",
          question: "How long does a website project take?",
          answer: "A corporate website usually takes 3 to 6 weeks depending on page counts, copy requirements, and approval speeds."
        },
        {
          id: "wd-responsive",
          question: "Will my website be mobile responsive?",
          answer: "Yes, every website we build is fully responsive, looking and performing perfectly on mobile, tablet, and desktop screens."
        },
        {
          id: "wd-cms",
          question: "Can I update the content myself after launch?",
          answer: "Yes, we can integrate a headless Content Management System (CMS) that allows your team to edit text, upload blogs, and add team bios easily."
        }
      ]
    },
    {
      id: "web-dev-seo",
      label: "SEO & Performance",
      items: [
        {
          id: "seo-schema",
          question: "What is Schema Markup?",
          answer: "Schema markup is a code framework added to your website HTML. It helps Google's web crawlers understand your site content, displaying rich snippets like ratings, prices, and FAQs directly in search results."
        },
        {
          id: "seo-speed",
          question: "How do you optimize page loading speed?",
          answer: "We use Next.js server-side rendering, static generation, image optimization (AVIF/WebP), critical CSS inlining, code splitting, and globally distributed CDN hosting."
        }
      ]
    },
    {
      id: "web-dev-pricing",
      label: "Pricing",
      items: [
        {
          id: "wd-pricing-cost",
          question: "How much does a website project cost?",
          answer: "Website pricing depends on page count, UI/UX complexity, custom integrations, database requirements, and SEO needs. We provide custom estimates after a scoping call."
        }
      ]
    },
    {
      id: "web-dev-support",
      label: "Support",
      items: [
        {
          id: "wd-support-launch",
          question: "Do you provide support after launch?",
          answer: "Yes, we offer ongoing maintenance plans that include regular updates, security monitoring, server health checks, and minor content updates."
        }
      ]
    }
  ],
  "erp-software": [
    {
      id: "erp-impl-core",
      label: "ERP Implementation",
      items: [
        {
          id: "erp-currency",
          question: "Can the ERP system handle multi-currency accounting?",
          answer: "Yes. We build custom multi-currency features with manual rate tables or live automated API connections for accurate tax reports."
        },
        {
          id: "erp-maintenance",
          question: "Who maintains the ERP after deployment?",
          answer: "We provide comprehensive support agreements covering software updates, backups, bug fixes, and feature expansions."
        }
      ]
    },
    {
      id: "erp-integrations",
      label: "Integrations",
      items: [
        {
          id: "erp-int-third-party",
          question: "Can your ERP connect with third-party logistics or accounting systems?",
          answer: "Yes, we develop custom API integrations to sync inventory, procurement, and billing data with external services like QuickBooks, Tally, Zoho, SAP, or logistics providers."
        }
      ]
    },
    {
      id: "erp-migration",
      label: "Data Migration",
      items: [
        {
          id: "erp-mig-existing",
          question: "Can existing business data be migrated?",
          answer: "Data migration can be planned after reviewing the quality, format and volume of the available source data. Validation and reconciliation are included as part of the migration plan where applicable."
        }
      ]
    },
    {
      id: "erp-pricing",
      label: "Pricing",
      items: [
        {
          id: "erp-price-cost",
          question: "How much does an ERP project cost?",
          answer: "ERP development pricing is based on modules (inventory, HR, CRM, invoicing), the number of user roles, integration complexity, and data migration. We provide detailed estimates after discovery."
        }
      ]
    },
    {
      id: "erp-support",
      label: "Support",
      items: [
        {
          id: "erp-sup-training",
          question: "Do you provide training for our employees on how to use the ERP?",
          answer: "Yes, we offer hands-on training sessions, custom video tutorials, and detailed documentation to ensure your staff can confidently operate the new system."
        }
      ]
    }
  ],
  "ai-chatbots": [
    {
      id: "bot-core",
      label: "AI Chatbots",
      items: [
        {
          id: "bot-handoff",
          question: "How does the chatbot hand off to a human agent?",
          answer: "When a user asks a complex question or requests human support, the chatbot notifies staff via email or dashboard chat tools."
        },
        {
          id: "bot-update",
          question: "Is the chatbot data updated automatically?",
          answer: "Yes, we build admin dashboards where you can add, edit, or delete FAQ files to keep chatbot answers updated."
        }
      ]
    },
    {
      id: "bot-kb",
      label: "Knowledge Base",
      items: [
        {
          id: "bot-kb-formats",
          question: "What format of documents can we upload to train the chatbot?",
          answer: "The chatbot can ingest PDFs, Word documents, text files, website URLs, and database records. We structure these into vector embeddings for accurate semantic retrieval."
        }
      ]
    },
    {
      id: "bot-integrations",
      label: "Integrations",
      items: [
        {
          id: "bot-int-channels",
          question: "Can the chatbot integrate with WhatsApp or Telegram?",
          answer: "Yes, we integrate chatbots with WhatsApp Business API, Telegram, Slack, Microsoft Teams, and website chat widgets."
        }
      ]
    },
    {
      id: "bot-security",
      label: "Security",
      items: [
        {
          id: "bot-sec-data",
          question: "How is customer chat data secured?",
          answer: "All chat transmissions are encrypted in transit (TLS 1.3) and at rest. We implement access-control policies and don't share user data with public model trainers."
        }
      ]
    },
    {
      id: "bot-escalation",
      label: "Human Escalation",
      items: [
        {
          id: "bot-esc-live",
          question: "Can a customer speak to a real person if the chatbot doesn't know the answer?",
          answer: "Yes. The system can transfer the chat to a live support representative via services like Zendesk, LiveChat, or a custom administration panel."
        }
      ]
    }
  ]
};
