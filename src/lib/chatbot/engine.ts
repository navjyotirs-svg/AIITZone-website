/**
 * AIITZone AI Assistant — in-browser retrieval engine.
 *
 * - Ranks knowledge-base documents for a question (field-weighted BM25 with
 *   synonym expansion), so the server receives the most relevant context ids.
 * - Composes a complete, well-formatted answer on its own when the AI service
 *   is unreachable or not configured, so visitors are never left without help.
 */

import type { KnowledgeBase, KnowledgeDoc } from "./knowledge";

export type ChatLink = { label: string; href: string };

export type ComposedAnswer = {
  text: string;
  links: ChatLink[];
};

export type RankedDoc = { doc: KnowledgeDoc; score: number };

/* ----------------------------------------------------------------------- */
/* text processing                                                          */
/* ----------------------------------------------------------------------- */

const STOPWORDS = new Set(
  (
    "a an and are as at be been but by can could did do does doing for from had has have having he her here hers him his how i if in " +
    "into is it its itself just me more most my no nor not of on once only or other our ours out over own same she should so some " +
    "such than that the their them then there these they this those through to too under until up very was we were what when where " +
    "which while who whom why will with would you your yours yourself please tell know want need like get give about also any " +
    "kindly hi hello hey ok okay us provide offer offers run build make use using used help looking interested can't cannot " +
    "something anything really much many also " +
    // common Hinglish filler, so "kya aap website banate ho" still finds "website"
    "kya aap ap ho hai hain ka ki ke ko mein mujhe hume humein chahiye karte karti banate banana bana sakte sakta batao bataiye plz"
  ).split(" "),
);

/** Synonym groups: any member of a group also searches for the group's canonical terms. */
const SYNONYMS: [RegExp, string][] = [
  [/\b(cost|costs|price|prices|pricing|charge|charges|fee|fees|rate|rates|budget|expensive|cheap|afford|quote|quotation|rupees?|inr|kitna|kitne|kitni|kharcha|paisa|paise)\b/g, "price pricing cost package"],
  [/\b(hr|hrm|payroll|attendance|leave|employee|employees|staff|workforce)\b/g, "hrms employee attendance"],
  [/\b(gate ?pass|gatepass|visitor|visitors|reception|security gate)\b/g, "gate pass visitor digital gatepass"],
  [/\b(chat ?bot|chatbots|bot|bots|assistant|assistants|gpt|llm|genai|artificial intelligence)\b/g, "ai chatbot assistant agent"],
  [/\b(automate|automation|workflow|workflows|rpa)\b/g, "automation workflow"],
  [/\b(app|apps|android|ios|iphone|mobile)\b/g, "mobile app application"],
  [/\b(site|sites|webpage|webpages|homepage|wordpress)\b/g, "website web development"],
  [/\b(shop|store|ecommerce|e-commerce|online store|cart|sell online)\b/g, "ecommerce online store"],
  [/\b(school|schools|college|colleges|university|universities|institute|coaching|students?|education)\b/g, "education school college erp"],
  [/\b(hospital|hospitals|clinic|clinics|doctor|doctors|patients?|healthcare|medical)\b/g, "healthcare clinic hospital"],
  [/\b(hotel|hotels|resort|resorts|hospitality|booking|rooms?)\b/g, "hotel hospitality"],
  [/\b(restaurant|restaurants|cafe|cafes|food|kitchen|pos|billing counter)\b/g, "restaurant pos billing"],
  [/\b(seo|google ranking|rank|ranking|search engine)\b/g, "seo search optimization"],
  [/\b(marketing|ads|advertising|social media|leads|lead generation|campaigns?)\b/g, "digital marketing"],
  [/\b(logo|brand|branding|identity)\b/g, "branding brand"],
  [/\b(cloud|aws|azure|hosting|server|devops)\b/g, "cloud hosting"],
  [/\b(crm|sales pipeline|customers? management)\b/g, "crm sales"],
  [/\b(erp|inventory|accounting|invoice|invoicing|gst)\b/g, "erp business software"],
  [/\b(job|jobs|career|careers|hiring|vacancy|vacancies|internship|resume|cv)\b/g, "careers jobs hiring"],
  [/\b(contact|phone|email|address|office|reach)\b/g, "contact phone email"],
  [/\b(demo|trial|walkthrough|presentation)\b/g, "demo book"],
  [/\b(support|ticket|bug|issue|problem|broken|not working|maintenance)\b/g, "support help"],
  [/\b(time|timeline|duration|how long|deadline|weeks?|months?)\b/g, "timeline process"],
  [/\b(portfolio|clients?|case stud(y|ies)|reviews?|testimonials?|past work|examples?)\b/g, "portfolio case studies testimonials"],
];

function stem(token: string): string {
  if (token.length <= 4) return token;
  if (token.endsWith("ies")) return `${token.slice(0, -3)}y`;
  if (token.endsWith("ing") && token.length > 6) return token.slice(0, -3);
  if (token.endsWith("es") && token.length > 5) return token.slice(0, -2);
  if (token.endsWith("s") && !token.endsWith("ss")) return token.slice(0, -1);
  return token;
}

export function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9₹\s]/g, " ")
    .split(/\s+/)
    .filter((token) => token.length > 1 && !STOPWORDS.has(token))
    .map(stem);
}

function expandQuery(query: string): string[] {
  const lower = query.toLowerCase();
  const extra: string[] = [];
  for (const [pattern, terms] of SYNONYMS) {
    pattern.lastIndex = 0;
    if (pattern.test(lower)) extra.push(terms);
  }
  return [...tokenize(query), ...tokenize(extra.join(" "))];
}

/* ----------------------------------------------------------------------- */
/* index                                                                    */
/* ----------------------------------------------------------------------- */

type Field = { tf: Map<string, number>; length: number };
type IndexedDoc = { doc: KnowledgeDoc; fields: Field[]; slugTokens: string[] };

const FIELD_WEIGHTS = [3.2, 2.2, 1.4, 1]; // title, keywords, summary, body
const K1 = 1.3;
const B = 0.72;

function fieldOf(text: string): Field {
  const tf = new Map<string, number>();
  const tokens = tokenize(text);
  for (const token of tokens) tf.set(token, (tf.get(token) ?? 0) + 1);
  return { tf, length: tokens.length };
}

export class KnowledgeIndex {
  readonly kb: KnowledgeBase;
  private readonly items: IndexedDoc[];
  private readonly df = new Map<string, number>();
  private readonly avgLength: number[];

  constructor(kb: KnowledgeBase) {
    this.kb = kb;
    this.items = kb.docs.map((doc) => ({
      doc,
      fields: [fieldOf(doc.title), fieldOf(doc.keywords), fieldOf(doc.summary), fieldOf(doc.text)],
      slugTokens: tokenize((doc.url.split("/").filter(Boolean).pop() ?? "").replace(/-/g, " ")),
    }));
    const totals = [0, 0, 0, 0];
    for (const item of this.items) {
      const terms = new Set<string>();
      item.fields.forEach((field, index) => {
        totals[index] += field.length;
        field.tf.forEach((_, term) => terms.add(term));
      });
      terms.forEach((term) => this.df.set(term, (this.df.get(term) ?? 0) + 1));
    }
    this.avgLength = totals.map((total) => Math.max(1, total / Math.max(1, this.items.length)));
  }

  search(query: string, limit = 6): RankedDoc[] {
    const terms = Array.from(new Set(expandQuery(query)));
    if (!terms.length) return [];
    const n = this.items.length;
    const intent = detectIntent(query);
    const phrase = query.toLowerCase().replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
    const queryTokens = new Set(tokenize(query));
    const asksTimeline = TIMELINE.test(query);
    const asksHowTo = /\b(how (do|can|to)|set ?up|configure|guide|steps?|tutorial|troubleshoot|error|fix)\b/i.test(query);

    const ranked: RankedDoc[] = [];
    for (const item of this.items) {
      let score = 0;
      for (const term of terms) {
        const df = this.df.get(term);
        if (!df) continue;
        const idf = Math.log(1 + (n - df + 0.5) / (df + 0.5));
        item.fields.forEach((field, index) => {
          const tf = field.tf.get(term);
          if (!tf) return;
          const norm = tf * (K1 + 1) / (tf + K1 * (1 - B + B * (field.length / this.avgLength[index])));
          score += FIELD_WEIGHTS[index] * idf * norm;
        });
      }
      if (score <= 0) continue;

      const title = item.doc.title.toLowerCase();
      if (phrase.length > 3 && title.includes(phrase)) score *= 1.6;
      // The visitor named this page almost exactly ("hrms package", "school erp").
      if (item.slugTokens.length && item.slugTokens.every((token) => queryTokens.has(token))) score *= 1.5;
      if (asksTimeline && TIMELINE.test(title)) score *= 1.8;
      if (item.doc.type === "docs" && !asksHowTo) score *= 0.85;
      if (intent === "pricing" && (item.doc.type === "pricing" || item.doc.type === "package")) score *= 1.5;
      if (intent === "contact" && item.doc.type === "contact") score *= 2.5;
      if (intent === "about" && item.doc.type === "company") score *= 2;
      if (item.doc.type === "faq") score *= intent === "capability" ? 0.8 : 1.12;
      if (intent === "capability" && ["service", "solution", "industry", "package"].includes(item.doc.type)) score *= 1.35;
      if (item.doc.type === "blog") score *= 0.8;
      ranked.push({ doc: item.doc, score });
    }

    ranked.sort((a, b) => b.score - a.score);
    return ranked.slice(0, limit);
  }

  /**
   * Share of the visitor's own (non-generic) words that the document actually
   * contains. Used to avoid confidently answering a different question.
   */
  coverage(doc: KnowledgeDoc, query: string): number {
    const item = this.items.find((entry) => entry.doc.id === doc.id);
    const tokens = Array.from(new Set(tokenize(query))).filter((token) => !GENERIC.has(token));
    if (!item || !tokens.length) return 1;
    const hits = tokens.filter((token) => item.fields.some((field) => field.tf.has(token))).length;
    return hits / tokens.length;
  }
}

const TIMELINE = /\b(how long|timeline|duration|time (does|will|would) it take|how (many|much) (time|weeks|months|days)|deliver(y)? time)\b/i;
const GENERIC = new Set(["software", "service", "solution", "company", "business", "system", "platform", "website", "app", "need", "do", "work"]);

/* ----------------------------------------------------------------------- */
/* intents                                                                  */
/* ----------------------------------------------------------------------- */

export type Intent = "greeting" | "thanks" | "goodbye" | "contact" | "human" | "pricing" | "about" | "capability" | "general";

export function detectIntent(raw: string): Intent {
  const text = raw.toLowerCase().trim();
  const words = text.split(/\s+/).length;
  if (words <= 4 && /^(hi+|hello+|hey+|hii+|namaste|namaskar|good (morning|afternoon|evening)|greetings|yo)\b/.test(text)) return "greeting";
  if (words <= 6 && /\b(thanks?|thank you|thx|ty|appreciate|great help|awesome|perfect)\b/.test(text)) return "thanks";
  if (words <= 4 && /\b(bye|goodbye|see you|that'?s all|nothing else)\b/.test(text)) return "goodbye";
  if (/\b(talk|speak|connect|chat)\b.*\b(human|person|someone|agent|executive|team|sales|representative)\b/.test(text)) return "human";
  if (
    /\b(contact (you|us|details|number|info)|how (can|do) i (contact|reach)|get in touch|phone number|mobile number|contact number|whatsapp number|email (id|address)|your (number|phone|email|address|office|location)|call you|reach you|where (are you|is your office)|office address)\b/.test(text) ||
    /^(contact|phone|email|address|whatsapp|call)\??$/.test(text)
  ) {
    return "contact";
  }
  if (/(₹|\b(price|pricing|cost|charges?|fees?|rate|budget|how much|quote|quotation|rs\.?|inr|rupees?|kitna|kitne|kharcha)\b)/.test(text)) return "pricing";
  if (/\b(who are you|about (you|aiitzone|navjyoti|your company)|what is aiitzone|what is navjyoti|your company|tell me about (you|yourselves))\b/.test(text)) return "about";
  if (
    /^(do|does|can|could|will|are) (you|aiitzone|navjyoti|your (team|company))\b.*\b(build|make|develop|offer|provide|create|design|do|have|support|work|handle|sell)\b/.test(text) ||
    /\b(banate|banaate|banwa|karte|dete|milta|milti) (ho|hain|hai|sakte)\b/.test(text)
  ) {
    return "capability";
  }
  return "general";
}

/* ----------------------------------------------------------------------- */
/* offline answer composer                                                  */
/* ----------------------------------------------------------------------- */

const CONFIDENT_SCORE = 6;
/** Short questions ("tech stack?") naturally score lower — scale the bar to the question. */
const confidenceBar = (question: string) => Math.min(CONFIDENT_SCORE, 2.8 * Math.max(1, new Set(tokenize(question)).size));
const PRICE_WORDS = /\b(price|prices|pricing|cost|costs|charges?|fees?|rates?|budget|how much|quote|quotation|rupees?|inr|kitna|kitne|kharcha)\b/gi;

function dedupeLinks(links: ChatLink[]): ChatLink[] {
  const seen = new Set<string>();
  return links.filter((link) => {
    if (seen.has(link.href)) return false;
    seen.add(link.href);
    return true;
  });
}

const LABEL_BY_TYPE: Partial<Record<KnowledgeDoc["type"], string>> = {
  faq: "Read the FAQ",
  docs: "Open the guide",
  blog: "Read the article",
};

export function composeLocalAnswer(index: KnowledgeIndex, question: string): ComposedAnswer {
  const { site } = index.kb;
  const intent = detectIntent(question);
  const contactLinks: ChatLink[] = [
    { label: "Contact us", href: "/contact-us" },
    { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}` },
  ];

  if (intent === "greeting") {
    return {
      text: `Hello! 👋 I'm the **AIITZone AI Assistant**. I can help you with our services, packages and pricing, industry solutions, timelines and how to get started.\n\nWhat would you like to know?`,
      links: [],
    };
  }
  if (intent === "thanks") {
    return {
      text: "You're welcome! Is there anything else I can help you with — services, pricing or booking a free consultation?",
      links: [{ label: "Book a demo", href: "/book-demo" }],
    };
  }
  if (intent === "goodbye") {
    return {
      text: `Thank you for visiting AIITZone. If you need anything later, call or WhatsApp us at **${site.phone}** or email **${site.email}**. Have a great day!`,
      links: contactLinks,
    };
  }
  if (intent === "contact" || intent === "human") {
    return {
      text: [
        intent === "human" ? "Of course — our team will be happy to talk to you directly." : "Here's how you can reach the AIITZone team:",
        "",
        `- **Phone / WhatsApp:** ${site.phone}`,
        `- **Email:** ${site.email}`,
        `- **Office:** ${site.location}`,
        "",
        "You can also request a quote or book a free live demo online, and we'll get back to you promptly.",
      ].join("\n"),
      links: [...contactLinks, { label: "Request a quote", href: "/request-quote" }, { label: "Book a demo", href: "/book-demo" }],
    };
  }

  if (intent === "about") {
    const about = index.kb.docs.find((doc) => doc.id === "company:about");
    if (about) {
      return {
        text: [about.summary, "", ...about.points.map((point) => `- ${point}`)].join("\n"),
        links: [
          { label: "About us", href: about.url },
          { label: "Why choose us", href: "/company/why-choose-us" },
          { label: "All services", href: "/services" },
        ],
      };
    }
  }

  const bar = confidenceBar(question);
  const results = index.search(question, 5);
  // Prefer the best-ranked result that genuinely covers what was asked.
  const covered = results.find((item) => item.score >= bar && index.coverage(item.doc, question) >= 0.6);
  const top = covered ?? results[0];

  if (top && top.score >= bar && !covered) {
    const queryTokens = new Set(tokenize(question));
    const related = tokenize(top.doc.title).some((token) => queryTokens.has(token));
    // Related material exists, but nothing on the site answers this exact point — be honest.
    return {
      text: [
        "I don't have specific details on that in our website information, so I don't want to guess. Our team can confirm it for you quickly.",
        "",
        ...(related ? [`The closest related topic is **${top.doc.title.split(" — ")[0]}**: ${top.doc.summary}`, ""] : []),
        `- **Phone / WhatsApp:** ${site.phone}`,
        `- **Email:** ${site.email}`,
      ].join("\n"),
      links: related ? [{ label: top.doc.title.split(" — ")[0], href: top.doc.url }, ...contactLinks] : [...contactLinks, { label: "All services", href: "/services" }],
    };
  }

  if (!top || top.score < bar) {
    return {
      text: [
        "I couldn't find a precise answer to that on our website, but our team can help you directly.",
        "",
        `- **Phone / WhatsApp:** ${site.phone}`,
        `- **Email:** ${site.email}`,
        "",
        "You can also ask me about our services, packages and pricing, industry solutions or our delivery process.",
      ].join("\n"),
      links: [...contactLinks, { label: "All services", href: "/services" }],
    };
  }

  const { doc } = top;
  const lines: string[] = [];

  if (doc.type === "faq") {
    lines.push(doc.summary);
  } else {
    lines.push(`**${doc.title}**`, "", doc.summary);
    if (doc.points.length) {
      lines.push("", ...doc.points.slice(0, 4).map((point) => `- ${point}`));
    }
  }

  // For pricing questions, surface the published price if the top hit is not itself a priced item.
  if (intent === "pricing" && doc.type !== "package" && doc.type !== "pricing") {
    const topic = question.replace(PRICE_WORDS, " ");
    const priced = results.find(
      (item) => (item.doc.type === "package" || item.doc.type === "pricing") && index.coverage(item.doc, topic) >= 0.6,
    );
    if (priced) lines.push("", `**Pricing:** ${priced.doc.summary}`);
    else
      lines.push(
        "",
        "**Pricing:** this is a custom solution, so the price depends on your modules, users and integrations. Share your requirements and we'll send a tailored quote — published starting prices are on our pricing page.",
      );
  }

  const related = results
    .slice(1)
    .filter((item) => item.score >= top.score * 0.55 && item.doc.url !== doc.url)
    .slice(0, 2);

  const links = dedupeLinks([
    { label: LABEL_BY_TYPE[doc.type] ?? `View ${doc.title.split(" — ")[0]}`, href: doc.url },
    ...related.map((item) => ({ label: item.doc.title.split(" — ")[0], href: item.doc.url })),
    intent === "pricing" ? { label: "Request a quote", href: "/request-quote" } : { label: "Book a demo", href: "/book-demo" },
  ]);

  return { text: lines.join("\n"), links };
}
