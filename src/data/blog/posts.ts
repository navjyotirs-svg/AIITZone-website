export type BlogPost = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readingMinutes: number;
  sections: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-erp-modules",
    title: "How to choose the right ERP modules for your business",
    category: "ERP",
    excerpt:
      "A practical framework for deciding which modules should launch first and which can wait.",
    date: "15 July 2026",
    readingMinutes: 6,
    sections: [
      {
        heading: "Start from the pain, not the brochure",
        paragraphs: [
          "An ERP is only as useful as the problems it removes from your week. Before comparing vendors or modules, write down the three operational tasks that consume the most manual effort: inventory reconciliations, order tracking, invoice follow-ups, or reporting.",
          "Those pain points should drive the module list. A manufacturing company usually needs purchase and production first. A service firm often benefits from CRM and project billing. Choosing by department pain keeps the first rollout small and the adoption quick.",
        ],
      },
      {
        heading: "Sequence modules in dependency order",
        paragraphs: [
          "Most modules depend on shared master data such as customers, suppliers, items, and employees. Set that foundation first, then layer modules that consume it: sales before invoicing, purchase before inventory valuation, HR before payroll.",
          "Rolling out in dependency order means each new module starts with clean data instead of duplicate entries. It also reduces the risk of a big-bang migration that disrupts a working business.",
        ],
      },
      {
        heading: "Keep room for integration",
        paragraphs: [
          "Your ERP will sit alongside accounting software, payment gateways, and communication tools. Choose a system with API access so data moves without re-entry. Integration points are often where the real time savings appear.",
        ],
      },
    ],
  },
  {
    slug: "why-local-businesses-need-conversion-focused-websites",
    title: "Why local businesses need conversion-focused websites",
    category: "Website Development",
    excerpt:
      "Modern websites must build trust, answer buyer questions, and convert visitors into inquiries.",
    date: "2 July 2026",
    readingMinutes: 5,
    sections: [
      {
        heading: "A website is your first salesperson",
        paragraphs: [
          "Buyers research before they call. A website that clearly explains what you do, who it is for, and how to start the conversation does the work of an always-available salesperson.",
          "Conversion-focused design means the answer to 'what happens next' is visible on every page: a phone number, a contact form, a demo request, or a WhatsApp button.",
        ],
      },
      {
        heading: "Speed and clarity decide trust",
        paragraphs: [
          "Pages that load slowly or bury information under generic copy lose visitors within seconds. Local businesses win trust by showing location, proof of work, and clear pricing or process information up front.",
          "Technical SEO, structured data, and mobile-first layout are not optional extras. They decide whether local buyers find you and whether they stay.",
        ],
      },
      {
        heading: "Measure what matters",
        paragraphs: [
          "Set up analytics from day one so you know which pages generate inquiries. Even simple form tracking shows which services attract interest and which parts of the site need improvement.",
        ],
      },
    ],
  },
  {
    slug: "crm-workflows-that-improve-sales-follow-up",
    title: "CRM workflows that improve sales follow-up discipline",
    category: "CRM",
    excerpt:
      "Lead stages, reminders, quotation tracking, and dashboards can make every inquiry easier to manage.",
    date: "20 June 2026",
    readingMinutes: 5,
    sections: [
      {
        heading: "Define a simple pipeline first",
        paragraphs: [
          "Sales teams abandon CRMs when stages do not match how they actually work. Keep the pipeline short: New inquiry, Contacted, Meeting scheduled, Quotation sent, Negotiation, Won or Lost.",
          "Every lead should sit in exactly one stage, and moving a lead to the next stage should be a single action. Complicated pipelines create confusion and dead records.",
        ],
      },
      {
        heading: "Automate reminders, not the conversation",
        paragraphs: [
          "The CRM should tell each person what to do next: call this lead, send this quote, or follow up after a demo. Automated reminders and due dates keep follow-up consistent without replacing the human judgement of a salesperson.",
        ],
      },
      {
        heading: "Report on the funnel",
        paragraphs: [
          "When every lead has a stage and a value, management can see where deals stall. A dashboard showing leads by stage and average time to close turns the CRM from a data entry chore into a decision-making tool.",
        ],
      },
    ],
  },
];
