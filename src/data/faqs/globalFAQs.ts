import { FAQCategory } from "./types";

export const globalFAQCategories: FAQCategory[] = [
  {
    id: "general",
    label: "General",
    items: [
      {
        id: "gen-services",
        question: "What services does AIITZone provide?",
        answer: "AIITZone — the technology brand of Navjyoti Global Solutions Pvt. Ltd. — provides website development, web and mobile applications, ERP, CRM, HRMS, restaurant and hospitality software, AI agents, chatbots, workflow automation, cloud integrations, SEO and ongoing technical support."
      },
      {
        id: "gen-custom",
        question: "Do you provide custom software or only ready-made solutions?",
        answer: "We provide both custom-built software and configurable business solutions. The recommended approach depends on your workflows, integrations, users, reporting requirements, budget and implementation timeline."
      },
      {
        id: "gen-integrate",
        question: "Can you work with our existing software and systems?",
        answer: "Yes. We can review your current applications and connect suitable systems through APIs, data imports, integration services or phased modernization, subject to the technical capabilities of the existing platforms."
      },
      {
        id: "gen-industries",
        question: "Which industries do you serve?",
        answer: "We work with organisations across hospitality, restaurants, education, healthcare, retail, manufacturing, training, recruitment, nonprofits, professional services and other operationally complex sectors."
      }
    ]
  },
  {
    id: "software-dev",
    label: "Software Development",
    items: [
      {
        id: "sd-process",
        question: "How does your software-development process work?",
        answer: "Our typical process includes discovery, requirement analysis, solution planning, UI/UX design, architecture, development, integration, testing, deployment and post-launch support. The exact workflow is adapted to the project scope."
      },
      {
        id: "sd-phases",
        question: "Can the software be developed in phases?",
        answer: "Yes. Large projects can be divided into an MVP and subsequent phases so essential functions can be launched earlier while advanced modules are added progressively."
      },
      {
        id: "sd-devices",
        question: "Will the software work on mobile and desktop devices?",
        answer: "We design responsive web systems for modern desktop, tablet and mobile browsers. Native or cross-platform mobile applications can also be developed when the project requires a dedicated app."
      },
      {
        id: "sd-owner",
        question: "Who owns the source code?",
        answer: "Source-code ownership and licensing terms are defined clearly in the project agreement. Custom-development projects can include source-code transfer based on the agreed commercial and delivery terms."
      },
      {
        id: "sd-modernize",
        question: "Can you modernize an existing application?",
        answer: "Yes. We can assess the current application, identify architectural and usability limitations, and recommend refactoring, migration, integration or phased rebuilding."
      }
    ]
  },
  {
    id: "erp-business",
    label: "ERP & Business Software",
    items: [
      {
        id: "erp-custom",
        question: "Can your ERP be customized for our business?",
        answer: "Yes. ERP modules, workflows, permissions, dashboards, forms and reports can be configured or developed around your operational requirements."
      },
      {
        id: "erp-modules",
        question: "Which ERP modules can be included?",
        answer: "Depending on the project, modules may include sales, procurement, inventory, finance, CRM, HR, projects, approvals, reporting, branch management and third-party integrations."
      },
      {
        id: "erp-migrate",
        question: "Can existing business data be migrated?",
        answer: "Data migration can be planned after reviewing the quality, format and volume of the available source data. Validation and reconciliation are included as part of the migration plan where applicable."
      },
      {
        id: "erp-permissions",
        question: "Can different employees have different permissions?",
        answer: "Yes. Role-based access can be configured so users see only the modules, records and actions required for their responsibilities."
      },
      {
        id: "erp-branches",
        question: "Can the ERP support multiple branches?",
        answer: "Multi-branch and multi-location capabilities can be included, with consolidated reporting and branch-level permissions based on the selected architecture."
      }
    ]
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    items: [
      {
        id: "ai-agent-vs-bot",
        question: "What is the difference between an AI chatbot and an AI agent?",
        answer: "An AI chatbot primarily handles conversations and information requests. An AI agent may also perform approved actions such as qualifying leads, updating systems, triggering workflows or coordinating tasks through connected tools."
      },
      {
        id: "ai-knowledge",
        question: "Can the AI system use our company knowledge?",
        answer: "Yes. The assistant can be connected to approved documents, FAQs, policies, databases or APIs, subject to the selected architecture and access controls."
      },
      {
        id: "ai-human",
        question: "Can conversations be transferred to a human?",
        answer: "Yes. Human escalation can be added for cases where the assistant cannot answer confidently, the customer requests help or the conversation requires an authorised team member."
      },
      {
        id: "ai-integrate",
        question: "Can AI tools integrate with our CRM or ERP?",
        answer: "Yes. Integrations can be developed through available APIs, webhooks or middleware, depending on the capabilities and permissions of the connected system."
      },
      {
        id: "ai-incorrect",
        question: "How do you manage incorrect AI responses?",
        answer: "We use controlled instructions, approved knowledge sources, validation rules, escalation paths, monitoring and testing to reduce incorrect responses. No AI system should be treated as infallible."
      }
    ]
  },
  {
    id: "pricing-delivery",
    label: "Pricing & Delivery",
    items: [
      {
        id: "pr-cost",
        question: "How much does a software project cost?",
        answer: "Pricing depends on the required modules, number of user roles, integrations, design complexity, security needs, data migration and support requirements. We provide an estimate after understanding the project scope."
      },
      {
        id: "pr-timeline",
        question: "How long does development take?",
        answer: "The timeline depends on project complexity and approval speed. After requirement analysis, we provide a phased delivery plan with milestones and review points."
      },
      {
        id: "pr-fixed",
        question: "Do you offer fixed-price projects?",
        answer: "Fixed-price, milestone-based or dedicated-resource models may be considered depending on how clearly the scope can be defined."
      },
      {
        id: "pr-mvp",
        question: "Can we start with a smaller MVP?",
        answer: "Yes. An MVP is often the best way to validate core workflows, obtain user feedback and control the first-phase investment."
      },
      {
        id: "pr-demo",
        question: "Do you provide a demo before development?",
        answer: "For existing configurable products, a demo may be available. For fully custom software, we may present wireframes, prototypes or a scoped solution demonstration before full development."
      }
    ]
  },
  {
    id: "support-maintenance",
    label: "Support & Maintenance",
    items: [
      {
        id: "sup-launch",
        question: "Do you provide support after launch?",
        answer: "Yes. Support options may include bug fixes, updates, monitoring, backups, performance reviews, user assistance and planned enhancements."
      },
      {
        id: "sup-price",
        question: "Is maintenance included in the project price?",
        answer: "The included support period and ongoing maintenance terms are defined in the proposal or project agreement."
      },
      {
        id: "sup-external",
        question: "Can you support software developed by another company?",
        answer: "We can assess externally developed software, but support depends on code quality, documentation, technology stack, access and licensing conditions."
      },
      {
        id: "sup-enhance",
        question: "How are enhancement requests handled?",
        answer: "Enhancements are reviewed, estimated and scheduled based on priority, technical impact and the agreed support arrangement."
      },
      {
        id: "sup-emergency",
        question: "Do you provide emergency technical support?",
        answer: "Priority support and response-time commitments may be available under an agreed SLA. The applicable coverage must be defined contractually."
      }
    ]
  }
];
