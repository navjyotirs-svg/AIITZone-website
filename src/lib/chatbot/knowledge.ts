/**
 * AIITZone AI Assistant — knowledge base builder.
 *
 * Compiles the website's own content (services, solutions, industries,
 * packages, pricing, FAQs, documentation, blog, company and contact data)
 * into one compact JSON document. It is generated at build time by
 * `src/app/chatbot-knowledge.json/route.ts`, so the assistant always answers
 * from exactly what the website says — edit the data files and the
 * assistant learns it on the next build.
 *
 * The same file is consumed by:
 *  - the browser widget (local retrieval + offline answers), and
 *  - the PHP endpoint `backend/api/chat/ask.php` (grounding for Claude).
 */

import { BUSINESS_PACKAGES } from "@/data/businessPackages";
import { DIGITAL_GROWTH_CARDS } from "@/data/digitalGrowthCards";
import { blogPosts } from "@/data/blog/posts";
import {
  careerBenefits,
  careerRoles,
  coreValues,
  processPhases,
  teamPrinciples,
  techStackCategories,
} from "@/data/company/companyData";
import { documentationArticles, documentationCategories } from "@/data/documentation";
import type { DocumentationBlock } from "@/data/documentation/types";
import { globalFAQCategories } from "@/data/faqs/globalFAQs";
import { serviceSpecificFAQs } from "@/data/faqs/serviceFAQs";
import { allIndustryPageData } from "@/data/industries/industriesIndex";
import { allServicePageData } from "@/data/services/servicesIndex";
import type { ServicePageData } from "@/data/services/serviceTypes";
import { solutionCategories } from "@/data/services/solutionCategories";
import {
  caseStudies,
  company,
  differentiators,
  portfolioItems,
  pricing,
} from "@/data/siteData";
import { allSolutionPageData } from "@/data/solutions/solutionsIndex";
import { supportExpectations, supportWorkflowSteps } from "@/data/support";
import { testimonials } from "@/data/testimonials";
import { siteConfig } from "@/config/siteConfig";
import { heroStats } from "@/components/hero-technology/heroTechnologyData";

/**
 * Headline figures shown in the homepage hero — the numbers most visitors see.
 * (Note: the About page reads `stats` from siteData.ts, which currently differs.)
 */
const headlineStats = heroStats.map((stat) => ({ value: stat.value, label: stat.label }));

export type KnowledgeDocType =
  | "company"
  | "contact"
  | "pricing"
  | "package"
  | "service"
  | "solution"
  | "industry"
  | "faq"
  | "docs"
  | "blog"
  | "careers"
  | "process"
  | "proof"
  | "support";

export type KnowledgeDoc = {
  /** Stable id, e.g. "service:website-development". */
  id: string;
  type: KnowledgeDocType;
  title: string;
  /** Site-relative URL of the page that holds this information. */
  url: string;
  /** One or two sentences: the direct answer used by the offline engine. */
  summary: string;
  /** Short, scannable highlights (offline engine shows up to four). */
  points: string[];
  /** Full plain-text body used for retrieval and as grounding for the AI. */
  text: string;
  /** Extra search terms (synonyms, chips, technologies). */
  keywords: string;
};

export type KnowledgeBase = {
  version: 1;
  generatedAt: string;
  site: {
    name: string;
    url: string;
    legalName: string;
    tagline: string;
    phone: string;
    email: string;
    whatsapp: string;
    location: string;
  };
  /** Always-on core facts: who we are, contact, catalogue + prices, site map. */
  core: string;
  docs: KnowledgeDoc[];
  /** Starter questions shown in the widget. */
  suggestions: string[];
};

/* ----------------------------------------------------------------------- */
/* helpers                                                                  */
/* ----------------------------------------------------------------------- */

const clean = (value: string | undefined | null) =>
  (value ?? "").replace(/\s+/g, " ").replace(/ /g, " ").trim();

const joinLines = (lines: (string | undefined | null | false)[]) =>
  lines.filter((line): line is string => Boolean(line && clean(line))).map(clean).join("\n");

const unique = <T,>(items: T[]) => Array.from(new Set(items));

function blockToText(block: DocumentationBlock): string {
  switch (block.kind) {
    case "paragraph":
    case "heading":
    case "note":
    case "tip":
    case "warning":
      return block.text;
    case "callout":
      return `${block.title}: ${block.text}`;
    case "list":
    case "steps":
      return block.items.map((item, index) => (block.kind === "steps" ? `${index + 1}. ${item}` : `- ${item}`)).join("\n");
    case "table":
      return [block.headers.join(" | "), ...block.rows.map((row) => row.join(" | "))].join("\n");
    default:
      return "";
  }
}

function pageDoc(type: "service" | "solution" | "industry", base: string, page: ServicePageData): KnowledgeDoc {
  const url = `${base}/${page.slug}`;
  const text = joinLines([
    `${page.title} — ${page.eyebrow}`,
    page.heroHeadline,
    page.heroDescription,
    page.overviewTitle,
    ...page.overviewDescription,
    page.problems.length ? "Problems solved:" : null,
    ...page.problems.map((item) => `- ${item.title}: ${item.description}`),
    page.capabilities.length ? "Capabilities:" : null,
    ...page.capabilities.map((item) => `- ${item.title}: ${item.description}`),
    page.benefits.length ? "Benefits:" : null,
    ...page.benefits.map((item) => `- ${item.title}: ${item.description}`),
    page.useCases.length ? "Use cases:" : null,
    ...page.useCases.map((item) => `- ${item.title}. Problem: ${item.problem} Solution: ${item.solution} Benefit: ${item.benefit}`),
    page.process.length ? "Delivery process:" : null,
    ...page.process.map((item) => `${item.step}. ${item.title}: ${item.description}`),
    page.technologies?.length ? `Technologies: ${page.technologies.join(", ")}` : null,
    page.deliverables?.length ? `Deliverables: ${page.deliverables.join(", ")}` : null,
    page.industries?.length ? `Industries: ${page.industries.join(", ")}` : null,
    page.FAQs.length ? "FAQs:" : null,
    ...page.FAQs.map((faq) => `Q: ${faq.question} A: ${faq.answer}`),
  ]);

  return {
    id: `${type}:${page.slug}`,
    type,
    title: page.title,
    url,
    summary: clean(page.heroDescription) || clean(page.overviewDescription[0]),
    points: page.capabilities.slice(0, 6).map((item) => clean(item.title)),
    text,
    keywords: unique([
      page.category,
      page.eyebrow,
      page.slug.replace(/-/g, " "),
      ...(page.technologies ?? []),
      ...(page.industries ?? []),
      ...page.capabilities.map((item) => item.title),
    ])
      .map(clean)
      .join(", "),
  };
}

/* ----------------------------------------------------------------------- */
/* builder                                                                  */
/* ----------------------------------------------------------------------- */

export function buildKnowledgeBase(): KnowledgeBase {
  const docs: KnowledgeDoc[] = [];
  const seen = new Set<string>();
  const push = (doc: KnowledgeDoc) => {
    if (seen.has(doc.id)) return;
    seen.add(doc.id);
    docs.push(doc);
  };

  const site = {
    name: siteConfig.siteName,
    url: siteConfig.siteUrl,
    legalName: company.name,
    tagline: siteConfig.tagline,
    phone: company.phone,
    email: company.email,
    whatsapp: company.whatsapp,
    location: company.location,
  };

  /* --- company & contact ------------------------------------------------ */
  push({
    id: "company:about",
    type: "company",
    title: "About AIITZone by Navjyoti",
    url: "/about-us",
    summary: `AIITZone (AIITZone.com) is the technology platform of ${company.name}, based in ${company.location}. It delivers custom software, AI solutions, ERP, CRM, HRMS, web and mobile applications, automation and digital growth services for businesses across India.`,
    points: headlineStats.map((stat) => `${stat.value} ${stat.label.toLowerCase()}`),
    text: joinLines([
      `${company.name} ("Navjyoti") is the master brand. AIITZone.com is its dedicated technology and digital solutions platform. Tagline: ${siteConfig.tagline}.`,
      `Mission: ${company.mission}`,
      `Headquarters: ${company.location}. Serves Gurugram, Delhi NCR, all of India and international clients remotely.`,
      `Key numbers: ${headlineStats.map((stat) => `${stat.value} ${stat.label}`).join("; ")}.`,
      "Why clients choose us:",
      ...differentiators.map((item) => `- ${item.title}: ${item.description}`),
      "Core values:",
      ...coreValues.map((item) => `- ${item.title}: ${item.description}`),
      "Team principles:",
      ...teamPrinciples.map((item) => `- ${item.title}: ${item.description}`),
      `Technology stack: ${techStackCategories
        .map((category) => `${category.name} (${category.technologies.map((tech) => tech.name).join(", ")})`)
        .join("; ")}.`,
    ]),
    keywords: "about, company, who are you, navjyoti, aiitzone, ngspl, team, experience, mission, values, why choose, technology stack, gurugram",
  });

  push({
    id: "contact:main",
    type: "contact",
    title: "Contact AIITZone",
    url: "/contact-us",
    summary: `You can reach the AIITZone team by phone or WhatsApp at ${company.phone}, by email at ${company.email}, or through the contact form. We are based in ${company.location}.`,
    points: [
      `Phone / WhatsApp: ${company.phone}`,
      `Email: ${company.email}`,
      `Office: ${company.location}`,
      "Request a quote: /request-quote · Book a demo: /book-demo",
    ],
    text: joinLines([
      `Phone: ${company.phone}. WhatsApp: https://wa.me/${company.whatsapp}. Email: ${company.email}.`,
      `Address: ${company.location} (PIN ${siteConfig.contact.postalCode}).`,
      "Contact form: /contact-us. Request a quote: /request-quote. Book a live product demo: /book-demo. Customer support desk: /resources/support.",
      `LinkedIn: ${siteConfig.social.linkedin}. YouTube: ${siteConfig.social.youtube}.`,
    ]),
    keywords: "contact, phone, call, email, whatsapp, address, office, location, reach, talk, human, sales, number, meeting",
  });

  /* --- pricing & packages ---------------------------------------------- */
  push({
    id: "pricing:websites",
    type: "pricing",
    title: "Website & Software Pricing",
    url: "/pricing",
    summary:
      "Website packages start at ₹25,000+ (Basic), ₹60,000+ (Professional) and ₹1.25L+ (Business). ERP, CRM, mobile apps, automation and other custom software are quoted after a discovery call.",
    points: pricing.map((plan) => `${plan.name}: ${plan.price}`),
    text: joinLines([
      "Starting packages (planning anchors; final price depends on scope):",
      ...pricing.map((plan) => `- ${plan.name} — ${plan.price}. ${plan.description} Includes: ${plan.features.join(", ")}.`),
      "ERP, CRM, mobile app and automation projects receive a custom scope after discovery. Get a quote at /request-quote.",
    ]),
    keywords: "price, pricing, cost, charges, fees, budget, rate, how much, quote, website cost, package, plan, rupees, inr",
  });

  for (const pkg of BUSINESS_PACKAGES) {
    const priceLine =
      pkg.price.type === "fixed"
        ? `${pkg.price.amount} (${pkg.price.note})`
        : pkg.price.type === "range"
          ? `${pkg.price.min} – ${pkg.price.max} (${pkg.price.note})`
          : `${pkg.price.label ?? "Custom pricing"} (${pkg.price.note})`;
    push({
      id: `package:${pkg.id}`,
      type: "package",
      title: pkg.shortTitle && pkg.shortTitle !== pkg.title ? `${pkg.title} — ${pkg.shortTitle}` : pkg.title,
      url: pkg.route,
      summary: `${clean(pkg.description)} Price: ${priceLine}.`,
      points: pkg.benefits.slice(0, 5).map(clean),
      text: joinLines([
        `${pkg.title} (${pkg.badge}). ${pkg.description}`,
        `Price: ${priceLine}.`,
        `Core features: ${pkg.coreFeatures.join(", ")}.`,
        `Benefits: ${pkg.benefits.join("; ")}.`,
        pkg.optionalModules?.length
          ? `Optional add-on modules (not included in base price): ${pkg.optionalModules.map((mod) => `${mod.label} (${mod.note})`).join("; ")}.`
          : null,
        ...(pkg.capabilityGroups ?? []).map((group) => `${group.label}: ${group.items.join(", ")}.`),
        `Buy or enquire: ${pkg.route}. Book a demo: /book-demo.`,
      ]),
      keywords: unique([pkg.badge, pkg.shortTitle, pkg.slug.replace(/-/g, " "), ...pkg.card.chips, ...pkg.coreFeatures, "package", "price", "buy"])
        .map(clean)
        .join(", "),
    });
  }

  for (const card of DIGITAL_GROWTH_CARDS) {
    push({
      id: `package:${card.id}`,
      type: "package",
      title: `${card.title} — ${card.tagline}`,
      url: card.route,
      summary: `${clean(card.description)} Price: ${card.pricingLabel} (${card.billingLabel}).`,
      points: card.chips.map(clean),
      text: joinLines([
        `${card.title} (${card.category}). ${card.tagline}. ${card.supportingLine}`,
        card.description,
        `Price: ${card.pricingLabel} — ${card.pricingNote}`,
        `Includes: ${card.chips.join(", ")}.`,
        `Details and purchase: ${card.route}.`,
      ]),
      keywords: unique([card.category, card.slug.replace(/-/g, " "), ...card.chips, "digital growth", "price", "monthly"])
        .map(clean)
        .join(", "),
    });
  }

  /* --- services, solutions, industries --------------------------------- */
  for (const page of allServicePageData) push(pageDoc("service", "/services", page));
  for (const page of allSolutionPageData) push(pageDoc("solution", "/solutions", page));
  for (const page of allIndustryPageData) push(pageDoc("industry", "/industries", page));

  /* --- FAQs (one doc per question → precise direct answers) ------------- */
  const faqSources = [
    ...globalFAQCategories.map((category) => ({ category, url: "/resources/faqs" })),
    ...Object.entries(serviceSpecificFAQs).flatMap(([slug, categories]) =>
      categories.map((category) => ({ category, url: `/services/${slug}` })),
    ),
  ];
  for (const { category, url } of faqSources) {
    for (const item of category.items) {
      push({
        id: `faq:${item.id}`,
        type: "faq",
        title: clean(item.question),
        url,
        summary: clean(item.answer),
        points: [],
        text: `Q: ${clean(item.question)}\nA: ${clean(item.answer)}`,
        keywords: clean(category.label),
      });
    }
  }

  /* --- documentation ---------------------------------------------------- */
  const categoryName = new Map(documentationCategories.map((category) => [category.id, category.name]));
  for (const article of documentationArticles) {
    push({
      id: `docs:${article.slug}`,
      type: "docs",
      title: article.title,
      url: `/resources/documentation/${article.slug}`,
      summary: clean(article.description),
      points: article.sections.slice(0, 5).map((section) => clean(section.heading)),
      text: joinLines([
        `${article.title} (${categoryName.get(article.categoryId) ?? "Documentation"}). ${article.description}`,
        ...article.sections.flatMap((section) => [`## ${section.heading}`, ...section.blocks.map(blockToText)]),
      ]),
      keywords: article.keywords.join(", "),
    });
  }

  /* --- blog ------------------------------------------------------------- */
  for (const post of blogPosts) {
    push({
      id: `blog:${post.slug}`,
      type: "blog",
      title: post.title,
      url: `/blog/${post.slug}`,
      summary: clean(post.excerpt),
      points: post.sections.slice(0, 4).map((section) => clean(section.heading)),
      text: joinLines([
        `${post.title} (${post.category}, ${post.date}). ${post.excerpt}`,
        ...post.sections.flatMap((section) => [`## ${section.heading}`, ...section.paragraphs]),
      ]),
      keywords: `${post.category}, blog, article, guide`,
    });
  }

  push({
    id: "company:technology-stack",
    type: "company",
    title: "Technology Stack & Tools",
    url: "/company/technology-stack",
    summary: `We build with a modern, proven stack: ${techStackCategories
      .slice(0, 3)
      .map((category) => `${category.name.toLowerCase()} — ${category.technologies.slice(0, 3).map((tech) => tech.name).join(", ")}`)
      .join("; ")}, plus cloud, DevOps and AI tooling chosen per project.`,
    points: techStackCategories.map((category) => `${category.name}: ${category.technologies.slice(0, 4).map((tech) => tech.name).join(", ")}`),
    text: joinLines(
      techStackCategories.flatMap((category) => [
        `${category.name}: ${category.description}`,
        ...category.technologies.map((tech) => `- ${tech.name} (${tech.tag}): ${tech.useCase}`),
      ]),
    ),
    keywords: "technology, technologies, tech stack, stack, tools, frameworks, languages, react, next.js, node, database, cloud, devops, programming",
  });

  /* --- process, proof, careers, support ---------------------------------- */
  push({
    id: "process:delivery",
    type: "process",
    title: "How We Deliver Projects",
    url: "/company/development-process",
    summary:
      "Every project follows a structured process: discovery, planning, UI/UX design, iterative development, QA testing, deployment and post-launch support.",
    points: processPhases.map((phase) => `${phase.number}. ${phase.title}`),
    text: joinLines([
      "Delivery process:",
      ...processPhases.map((phase) => `${phase.number}. ${phase.title} (${phase.activityType}): ${phase.summary} Deliverables: ${phase.deliverables.join(", ")}.`),
    ]),
    keywords: "process, methodology, how do you work, steps, timeline, agile, sprint, discovery, design, development, testing, deployment, support",
  });

  push({
    id: "proof:portfolio",
    type: "proof",
    title: "Portfolio, Case Studies & Client Results",
    url: "/case-studies",
    summary:
      "AIITZone has delivered ERP, POS, CRM, healthcare and lead-generation projects with measurable results — for example 42% faster admin workflows, 28% lower billing time and 3.4x inquiry growth.",
    points: portfolioItems.map((item) => `${item.title}: ${item.result}`),
    text: joinLines([
      "Portfolio:",
      ...portfolioItems.map((item) => `- ${item.title} (${item.category}): ${item.description} Stack: ${item.stack.join(", ")}. Result: ${item.result}.`),
      "Case studies:",
      ...caseStudies.map((item) => `- ${item.title}. Problem: ${item.problem} Solution: ${item.solution} Technology: ${item.technology}. Result: ${item.result}`),
      "Client testimonials:",
      ...testimonials.slice(0, 12).map((item) => `- ${item.name}, ${item.role}${item.company ? `, ${item.company}` : ""} (${item.service}): "${clean(item.quote)}"`),
    ]),
    keywords: "portfolio, case study, clients, testimonials, reviews, results, past work, projects, examples, references",
  });

  push({
    id: "careers:jobs",
    type: "careers",
    title: "Careers at AIITZone",
    url: "/careers",
    summary: `We are hiring for ${careerRoles.map((role) => role.title).join(", ")}. Apply through the careers page.`,
    points: careerRoles.map((role) => `${role.title} — ${role.arrangement}`),
    text: joinLines([
      "Open roles:",
      ...careerRoles.map((role) => `- ${role.title} (${role.department}, ${role.type}, ${role.arrangement}, ${role.location}): ${role.summary} Skills: ${role.skills.join(", ")}.`),
      "Benefits:",
      ...careerBenefits.map((benefit) => `- ${benefit.title}: ${benefit.description}`),
      "Apply at /careers.",
    ]),
    keywords: "careers, jobs, hiring, vacancy, openings, work with you, apply, internship, developer job, resume, cv",
  });

  push({
    id: "support:desk",
    type: "support",
    title: "Customer Support Desk",
    url: "/resources/support",
    summary:
      "Existing customers can raise bugs, how-to questions, feature requests and billing queries through the support desk (/resources/support), choosing a priority from Low to Critical. If you purchased a digital product, your orders, invoices and downloads are in My Products (/my-products) — sign in with the magic link sent to your email.",
    points: ["Support desk: /resources/support", "Orders & downloads: /my-products", ...supportExpectations.slice(0, 2).map((item) => clean(item.title))],
    text: joinLines([
      "How support works:",
      ...supportWorkflowSteps.map((step) => `- ${step.title}: ${step.description}`),
      "What to expect:",
      ...supportExpectations.map((item) => `- ${item.title}: ${item.description}`),
      "Customers who bought a digital product can access downloads and orders at /my-products (sign in with a magic link sent to your email).",
    ]),
    keywords: "support, help desk, ticket, bug, issue, problem, not working, maintenance, after sales, my products, download, login, account, order",
  });

  /* --- core facts (always sent to the AI) -------------------------------- */
  const listPages = (pages: ServicePageData[], base: string) =>
    pages.map((page) => `- ${page.title} (${base}/${page.slug}): ${clean(page.heroDescription).slice(0, 170)}`).join("\n");

  const core = joinLines([
    `# ${site.name} — core facts`,
    `Brand: AIITZone (AIITZone.com), the technology platform of ${company.name} (master brand "Navjyoti"). Tagline: ${siteConfig.tagline}.`,
    `Location: ${company.location}. Serves Gurugram, Delhi NCR, India and international clients remotely.`,
    `Contact: phone/WhatsApp ${company.phone} (https://wa.me/${company.whatsapp}), email ${company.email}, contact form /contact-us, quote /request-quote, live demo /book-demo, support /resources/support.`,
    `Track record: ${headlineStats.map((stat) => `${stat.value} ${stat.label}`).join("; ")}.`,
    "",
    "## Prices published on the website",
    ...pricing.map((plan) => `- ${plan.name}: ${plan.price} — ${plan.description}`),
    ...BUSINESS_PACKAGES.map((pkg) => {
      const p = pkg.price;
      const price = p.type === "fixed" ? p.amount : p.type === "range" ? `${p.min} – ${p.max}` : p.label ?? "Custom pricing";
      return `- ${pkg.title} package (${pkg.route}): ${price} — ${p.note}`;
    }),
    ...DIGITAL_GROWTH_CARDS.map((card) => `- ${card.title} (${card.route}): ${card.pricingLabel} — ${card.pricingNote}`),
    "- Custom ERP, CRM, mobile apps, AI and automation: custom quote after a free discovery call.",
    "",
    "## Solution categories",
    ...solutionCategories.map(
      (category) =>
        `- ${category.title}: ${clean(category.description)} Pages: ${(category.subSolutions ?? [{ label: category.primaryCTA.label, href: category.primaryCTA.href }])
          .map((sub) => `${sub.label} (${sub.href})`)
          .join(", ")}`,
    ),
    "",
    "## Services",
    listPages(allServicePageData, "/services"),
    "",
    "## Solutions / products",
    listPages(allSolutionPageData, "/solutions"),
    "",
    "## Industries",
    listPages(allIndustryPageData, "/industries"),
    "",
    "## Other useful pages",
    "- About: /about-us · Why choose us: /company/why-choose-us · Team: /company/team · Technology stack: /company/technology-stack · Process: /company/development-process",
    "- Pricing: /pricing · Portfolio: /portfolio · Case studies: /case-studies · Testimonials: /testimonials · Careers: /careers",
    "- FAQs: /resources/faqs · Documentation: /resources/documentation · Blog: /blog · Support: /resources/support · Customer downloads: /my-products",
    "- Privacy policy: /privacy-policy · Terms: /terms-conditions",
  ]);

  return {
    version: 1,
    generatedAt: new Date().toISOString(),
    site,
    core,
    docs,
    suggestions: [
      "What services does AIITZone offer?",
      "How much does a website cost?",
      "Tell me about the HRMS package",
      "Do you build AI chatbots and automation?",
      "Which industries do you work with?",
      "How can I contact your team?",
    ],
  };
}
