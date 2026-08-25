import { ServicePageData } from "./serviceTypes";

export const digitalGrowthServices: ServicePageData[] = [
  {
    id: "seo-optimization",
    slug: "seo-optimization",
    category: "Digital Growth",
    title: "SEO Optimization Services",
    eyebrow: "SEO Optimization",
    heroHeadline: "Rank higher and convert more with technical SEO audits and on-page fixes",
    heroDescription: "We audit your website's technical health, rebuild page speed, fix indexability issues, and build content clusters so your business ranks and converts.",
    primaryCTA: "Get a Free SEO Audit",
    secondaryCTA: "Book an SEO Call",
    heroImage: "/images/seo-services-premium.webp",
    heroImageAlt: "Digital growth team analyzing Google Search Console statistics and search trends",
    overviewTitle: "Build a lasting source of inbound leads",
    overviewDescription: [
      "Running expensive paid ads to drive traffic is a temporary fix. When you stop budget spends, lead flows disappear. True business value comes from high organic search rankings.",
      "AIITZone builds sustainable search visibility. We fix technical crawl blocks, build fast Next.js architectures, implement local Google Business schemas, and compile search performance reports."
    ],
    problems: [
      { title: "No Google visibility", description: "Failing to appear on search page 1 for target keywords loses customers to competitors.", iconName: "SearchOff" },
      { title: "Slow page load speed", description: "Poor Core Web Vitals scores trigger direct search rank demotions by Google.", iconName: "ZapOff" },
      { title: "Crawl blocks", description: "Unindexed pages and broken sitemaps prevent Google from cataloging your site.", iconName: "FileX" }
    ],
    capabilities: [
      { title: "Technical SEO Audit", description: "Audit site crawlability, broken links, redirects, and indexing status.", iconName: "Search" },
      { title: "Core Web Vitals Tweak", description: "Optimize image loads and script delivery to pass Google speed audits.", iconName: "Zap" },
      { title: "Schema Markup Integration", description: "Inject local business, product reviews, and FAQ schema tags.", iconName: "Code" },
      { title: "Keyword Research", description: "Identify search intent terms to target high-intent buyers.", iconName: "FileText" },
      { title: "Local SEO Setup", description: "Optimize Google Business Profile maps for local visibility.", iconName: "MapPin" },
      { title: "Performance Reporting", description: "Monthly insights using Google Analytics 4 and Search Console metrics.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Sustainable Traffic", description: "Continuous organic search visits without ongoing paid ad spend.", iconName: "TrendingUp" },
      { title: "Higher Lead Quality", description: "Search users actively looking for solutions convert at a higher rate.", iconName: "Users" },
      { title: "Passes Speed Audits", description: "Passes mobile Core Web Vitals, protecting you from search rank penalties.", iconName: "CheckCircle" }
    ],
    useCases: [
      {
        title: "Hospitality Brand Search Growth",
        problem: "Resort site was not ranking for local search queries due to a slow WordPress template.",
        solution: "Clean Next.js site rebuild with local business schema markups.",
        benefit: "Organic search impressions increased by 150% and direct bookings rose by 34%."
      }
    ],
    process: [
      { step: 1, title: "Technical Audit", description: "Reviewing index settings, crawl errors, site architecture, and speed." },
      { step: 2, title: "Keyword Analysis", description: "Analyzing competitor rankings, search intent, and keywords." },
      { step: 3, title: "On-Page Schema", description: "Injecting structured metadata, heading tags, and rich schemas." },
      { step: 4, title: "Crawl Fixes", description: "Fixing redirects, broken links, sitemaps, and search console logs." },
      { step: 5, title: "Reporting Cycle", description: "Monitoring index status, tracking keyword gains, and sending metrics reports." }
    ],
    technologies: ["React", "Next.js", "Google Search Console", "Google Analytics 4", "Schema.org Markups", "Ahrefs"],
    deliverables: ["Technical audit PDF report", "On-page metadata sheet", "Local schema markup scripts", "Search Console setups", "Rank tracking portals"],
    industries: ["Hospitality", "Education", "Real Estate", "Professional Services", "Logistics"],
    FAQs: [
      { question: "How long does it take to see search ranking results?", answer: "SEO is a medium-term strategy. Technical fixes and speed updates can show search console gains in 3 to 6 weeks, while keyword rankings typically require 3 to 6 months." },
      { question: "What is Schema Markup?", answer: "Schema markup is a code framework added to your website HTML. It helps Google's web crawlers understand your site content, displaying rich snippets like ratings, prices, and FAQs directly in search results." }
    ],
    relatedServiceSlugs: ["landing-page-development", "website-development", "website-maintenance"]
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    category: "Digital Growth",
    title: "Digital Marketing Services",
    eyebrow: "Digital Marketing",
    heroHeadline: "Generate qualified business leads and build brand presence online",
    heroDescription: "We design multi-channel digital marketing campaigns that capture lead queries, structure conversion funnels, and track ad performance.",
    primaryCTA: "Consult Marketing Experts",
    secondaryCTA: "Book a Strategy Call",
    heroImage: "/images/digital-marketing-premium.webp",
    heroImageAlt: "Marketing dashboard displaying digital campaign clicks and conversions",
    overviewTitle: "ROI-focused digital marketing",
    overviewDescription: [
      "Publishing social media posts without clear conversion goals does not generate business leads. You need structured campaign funnels to turn traffic into sales.",
      "We design end-to-end digital marketing campaigns. We map lead funnels, launch targeting campaigns, set up conversion tracking, and compile ROI reports."
    ],
    problems: [
      { title: "No lead generation", description: "Ad spends fail to generate qualified customer inquiries.", iconName: "UserX" },
      { title: "Untracked marketing", description: "Inability to track which campaigns produce the highest sales.", iconName: "AlertTriangle" },
      { title: "Unoptimized landing pages", description: "Ad clicks land on slow pages, leading to high bounce rates.", iconName: "ZapOff" }
    ],
    capabilities: [
      { title: "Lead Funnel Design", description: "Map out visitor paths from initial ad click to final form submission.", iconName: "Layers" },
      { title: "Search Campaigns", description: "Set up target search ads on Google to capture active buyers.", iconName: "Search" },
      { title: "Social Campaigns", description: "Design targeting and retargeting ads on Meta and LinkedIn channels.", iconName: "Megaphone" },
      { title: "Conversion Tracking", description: "Setup UTM parameters and pixel tracking to measure lead acquisition costs.", iconName: "CheckSquare" },
      { title: "Email Automations", description: "Auto-send email drip sequences to nurture qualified inquiries.", iconName: "Mail" },
      { title: "Analytics Dashboards", description: "Unified dashboards displaying CPC, lead counts, and customer acquisition costs.", iconName: "BarChart" }
    ],
    benefits: [
      { title: "Predictable Lead Flow", description: "Automated campaign funnels deliver a steady stream of qualified inquiries.", iconName: "TrendingUp" },
      { title: "Transparent ROI Logs", description: "Track precisely where budget is spent and which channels generate sales.", iconName: "DollarSign" },
      { title: "Engaged Customer Bases", description: "Nurture prospective clients with targeted email campaigns.", iconName: "Users" }
    ],
    useCases: [
      {
        title: "B2B Equipment Manufacturer Campaign",
        problem: "Company had low query volumes from digital channels.",
        solution: "A targeted search campaign featuring a conversion-optimized demo booking page.",
        benefit: "Lead counts increased by 65% and client acquisition cost dropped by 24%."
      }
    ],
    process: [
      { step: 1, title: "Strategy Audit", description: "Analyzing target audience, keyword opportunities, and competitors." },
      { step: 2, title: "Funnel Setup", description: "Designing landing page copy, forms, and conversion trackers." },
      { step: 3, title: "Campaign Launch", description: "Configuring targeting parameters, bid limits, and launching ads." },
      { step: 4, title: "Optimization Cycle", description: "A/B testing ad copy, adjusting bids, and tracking conversions." },
      { step: 5, title: "Reporting Review", description: "Reconciling lead acquisition costs and compiling monthly performance logs." }
    ],
    technologies: ["Google Ads Editor", "Meta Ads Manager", "Google Analytics 4", "Razorpay Checkout", "Twilio API"],
    deliverables: ["Campaign strategy plans", "Landing page layouts", "Conversion setup logs", "Ad creative copy", "ROI performance reports"],
    industries: ["Professional Services", "Real Estate", "Startups", "Hospitality", "Education"],
    FAQs: [
      { question: "How do you track lead conversions?", answer: "We install tracking pixels (Meta Pixel, Google Tag) on lead conversion pages to monitor successful form submissions." },
      { question: "What is the recommended starting ad budget?", answer: "We suggest a starting budget that matches your query goals. Our teams help you scale budgets based on cost-per-lead (CPL) results." }
    ],
    relatedServiceSlugs: ["performance-marketing", "landing-page-development", "conversion-optimization"]
  },
  {
    id: "performance-marketing",
    slug: "performance-marketing",
    category: "Digital Growth",
    title: "Performance Marketing Services",
    eyebrow: "Performance Marketing",
    heroHeadline: "Maximize your ad spend ROI with targeted paid campaigns",
    heroDescription: "We optimize Google Ads and Meta Ads campaigns, focusing on conversion volumes, lower acquisition costs, and transparent reporting.",
    primaryCTA: "Consult Marketing Experts",
    secondaryCTA: "Book a Strategy Call",
    heroImage: "/images/digital-marketing-premium.webp",
    heroImageAlt: "Performance charts displaying CPC, clicks, conversions, and ad returns",
    overviewTitle: "ROI-driven performance campaigns",
    overviewDescription: [
      "Paying for clicks that don't convert is an expensive operational mistake. You need campaigns structured around acquisition costs, target audiences, and conversions.",
      "We run focused paid campaigns. We write high-intent copy, structure custom audiences, install pixel tracking, and optimize bids daily."
    ],
    problems: [
      { title: "High cost-per-lead", description: "Bidding on wrong keywords spikes click costs without generating inquiries.", iconName: "AlertTriangle" },
      { title: "No return tracking", description: "Lacking conversions logs makes it impossible to tie sales to specific ads.", iconName: "FileX" },
      { title: "Targeting fatigue", description: "Failing to refresh ad audiences leads to declining click rates.", iconName: "Shuffle" }
    ],
    capabilities: [
      { title: "Google Search Ads", description: "Bid on high-intent search terms to capture active buyers.", iconName: "Search" },
      { title: "Social Ads (Meta & LI)", description: "Target demographics on Facebook, Instagram, and LinkedIn channels.", iconName: "Megaphone" },
      { title: "Retargeting Funnels", description: "Nurture previous site visitors with targeted retargeting banners.", iconName: "Layers" },
      { title: "Conversion Setup", description: "Track specific pixel conversions across landing pages.", iconName: "CheckSquare" },
      { title: "Ad Copywriting", description: "Write conversion-focused ad titles and body descriptions.", iconName: "FileText" },
      { title: "Daily Bid Optimization", description: "Adjust bid caps and query matches to lower lead acquisition costs.", iconName: "Settings" }
    ],
    benefits: [
      { title: "Lower Acquisition Costs", description: "Daily optimizations weed out non-converting clicks, saving budget.", iconName: "TrendingDown" },
      { title: "Clear Revenue Logs", description: "Attribute sales leads to specific campaigns and keywords.", iconName: "DollarSign" },
      { title: "Highly Targeted Traffic", description: "Ads reach only users matching set demographics, locations, and intents.", iconName: "Users" }
    ],
    useCases: [
      {
        title: "B2C E-commerce Launch",
        problem: "An online brand spent budget on ads but had low conversion rates.",
        solution: "A targeted retargeting funnel with structured meta pixel tracking.",
        benefit: "Cost-per-acquisition (CPA) fell by 32% and monthly transactions rose by 58%."
      }
    ],
    process: [
      { step: 1, title: "Target Mapping", description: "Auditing product margins, customer lifetime value, and competitor bids." },
      { step: 2, title: "Pixel Setup", description: "Installing Google Tag Manager and configuring conversions." },
      { step: 3, title: "Creative Setup", description: "Drafting ad copy, target sets, and building custom landing pages." },
      { step: 4, title: "Bidding & Launch", description: "Setting bid rules, establishing schedules, and launching ads." },
      { step: 5, title: "Daily Tuning", description: "Reviewing metrics, pausing non-performing ads, and scaling top performers." }
    ],
    technologies: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Google Tag Manager", "Ahrefs"],
    deliverables: ["Performance campaign strategy", "Target setup sheets", "GTM tracking configuration", "Ad copywriting files", "Lead cost reports"],
    industries: ["Startups", "Retail", "Professional Services", "Education", "Hospitality"],
    FAQs: [
      { question: "How do you optimize ad budgets?", answer: "We allocate budgets to campaigns showing the lowest cost-per-lead (CPL) and adjust keyword match types to exclude non-converting search terms." },
      { question: "Will you design custom landing pages for our ads?", answer: "Yes, we design conversion-optimized landing pages to match the specific services advertised." }
    ],
    relatedServiceSlugs: ["digital-marketing", "landing-page-development", "conversion-optimization"]
  },
  {
    id: "landing-page-development",
    slug: "landing-page-development",
    category: "Digital Growth",
    title: "Landing Page Development Company",
    eyebrow: "Landing Pages",
    heroHeadline: "Convert campaign traffic with high-performance landing pages",
    heroDescription: "We build fast, conversion-optimized Next.js landing pages featuring focused messaging, optimized forms, and UTM parameters.",
    primaryCTA: "Plan Your Landing Page",
    secondaryCTA: "Book a Consultation",
    heroImage: "/images/ui-ux-design-premium.webp",
    heroImageAlt: "Interactive landing page layout highlighting forms and conversion zones",
    overviewTitle: "Make every ad click count",
    overviewDescription: [
      "Directing paid ad traffic to a generic homepage is a common marketing mistake. Visitors get distracted by multiple links, leading to higher bounce rates.",
      "We design custom landing pages focused on a single call-to-action. We write high-intent copy, simplify form inputs, optimize layouts for mobile, and pass leads directly to your CRM."
    ],
    problems: [
      { title: "High bounce rates", description: "Generic homepages distract visitors, causing them to leave without converting.", iconName: "Shuffle" },
      { title: "Slow load times", description: "Slow landing page loading times lead to high bounce rates.", iconName: "ZapOff" },
      { title: "Poor lead capture", description: "Complex contact forms discourage visitors from submitting details.", iconName: "UserX" }
    ],
    capabilities: [
      { title: "Conversion UI", description: "Clean layouts with a single, prominent call-to-action.", iconName: "Code" },
      { title: "Next.js Build", description: "Fast page loading speed to prevent click bounces.", iconName: "Zap" },
      { title: "Optimized Forms", description: "Clean inputs with instant validation rules to maximize submissions.", iconName: "FileText" },
      { title: "Mobile Design", description: "Designed around mobile viewports, as over 80% of ad clicks happen on phones.", iconName: "Smartphone" },
      { title: "CRM Sync", description: "Instantly pass leads to custom CRMs, emails, or Google Sheets.", iconName: "RefreshCw" },
      { title: "UTM tracking logs", description: "Capture ad source details inside lead submissions for reporting.", iconName: "Link" }
    ],
    benefits: [
      { title: "Higher Conversion Rates", description: "Focused copy and simple forms drive direct submissions.", iconName: "TrendingUp" },
      { title: "Lower Cost Per Lead", description: "Converting more ad clicks directly lowers lead acquisition cost.", iconName: "CheckCircle" },
      { title: "Instant Lead Alerts", description: "Sales teams receive instant notifications on form submissions.", iconName: "Bell" }
    ],
    useCases: [
      {
        title: "B2B Software Launch Page",
        problem: "Ad clicks landed on a general product overview page, resulting in low sign-ups.",
        solution: "A custom Next.js landing page with a single-click demo registration form.",
        benefit: "Demo sign-ups increased by 72% and cost-per-registration dropped by 28%."
      }
    ],
    process: [
      { step: 1, title: "Structure Review", description: "Defining target CTA, copy hooks, and customer pain points." },
      { step: 2, title: "Copywriting", description: "Drafting headlines, feature lists, social proof, and form labels." },
      { step: 3, title: "Figma UI Layout", description: "Designing responsive landing page wireframes." },
      { step: 4, title: "Next.js Coding", description: "Coding the page for speed and integrating CRM Webhooks." },
      { step: 5, title: "QA & Tracking Test", description: "Verification check on mobile layouts, tracking tags, and form submissions." }
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GTM APIs", "Vercel"],
    deliverables: ["Landing page layouts in Figma", "Next.js page code files", "CRM database integrations", "GTM conversion setup logs", "User guides"],
    industries: ["Startups", "Education", "Hospitality", "Professional Services", "Real Estate"],
    FAQs: [
      { question: "How many page fields do you recommend?", answer: "We suggest keeping forms limited to 3 or 4 essential fields (e.g. Name, Email, Phone, Requirement) to maximize conversion potential." },
      { question: "Can we A/B test different headlines?", answer: "Yes. We build clean, modular layouts that integrate easily with A/B testing platforms like Google Optimize or Vercel Edge Config." }
    ],
    relatedServiceSlugs: ["digital-marketing", "performance-marketing", "conversion-optimization"]
  },
  {
    id: "conversion-optimization",
    slug: "conversion-optimization",
    category: "Digital Growth",
    title: "Conversion Rate Optimization (CRO)",
    eyebrow: "CRO Optimization",
    heroHeadline: "Convert more website traffic without increasing your ad budget",
    heroDescription: "We identify website funnel bottlenecks using analytics audits, heatmaps, form optimization, and custom testing.",
    primaryCTA: "Consult CRO Experts",
    secondaryCTA: "Book a Funnel Review",
    heroImage: "/images/startup-industry-premium.webp",
    heroImageAlt: "Analytics dashboard highlighting landing page conversions and funnel logs",
    overviewTitle: "Maximize the value of your website traffic",
    overviewDescription: [
      "Scaling paid ad budgets to increase sales is a costly mistake if your website funnel is broken. True growth comes from converting more of your current traffic.",
      "We implement structured Conversion Rate Optimization (CRO). We audit funnel stages, install heatmaps, run form tests, and optimize checkout steps."
    ],
    problems: [
      { title: "High visitor drop-offs", description: "Inability to track where users leave your checkout funnel.", iconName: "Shuffle" },
      { title: "Form abandonment", description: "Visitors open contact forms but leave without submitting details.", iconName: "UserX" },
      { title: "Poor CTA placement", description: "Buttons and links are hard to find on mobile screens.", iconName: "AlertTriangle" }
    ],
    capabilities: [
      { title: "Funnel Analytics Audit", description: "Set up funnel logs in GA4 to trace drop-offs by device.", iconName: "BarChart" },
      { title: "Heatmap Tracking", description: "Install Hotjar to monitor scroll maps and button click counts.", iconName: "Eye" },
      { title: "Form Optimization", description: "Simplify inputs, style field labels, and add inline validation.", iconName: "FileText" },
      { title: "Mobile UX Testing", description: "Re-organize button layouts and menus for mobile screens.", iconName: "Smartphone" },
      { title: "A/B Testing Plans", description: "Create testing schedules for headlines, CTAs, and checkout layouts.", iconName: "Layers" },
      { title: "Speed Optimization Review", description: "Check site speeds by page to ensure load lag is not driving drop-offs.", iconName: "Zap" }
    ],
    benefits: [
      { title: "Higher Sales Counts", description: "Converting more current visitors directly boosts transactions.", iconName: "TrendingUp" },
      { title: "Lower Acquisition Costs", description: "Higher conversion rates lower cost-per-lead (CPL) for paid ads.", iconName: "CheckCircle" },
      { title: "Friction-Free Checkout", description: "Simplified checkout steps minimize cart abandonment.", iconName: "ShoppingCart" }
    ],
    useCases: [
      {
        title: "Retail Check-out Funnel Optimization",
        problem: "An e-commerce brand had high cart additions but low conversions.",
        solution: "Simplified checkout steps and added payment assurance labels.",
        benefit: "Transactions increased by 28% and checkout bounce rates fell by 30%."
      }
    ],
    process: [
      { step: 1, title: "Analytics Audit", description: "Reviewing GA4 logs, setting up funnels, and locating drop-off steps." },
      { step: 2, title: "Behavior Tracking", description: "Installing heatmaps and monitoring user screen records." },
      { step: 3, title: "Hypothesis Design", description: "Creating testing schedules for page layouts, headings, and CTA paths." },
      { step: 4, title: "Optimization Launch", description: "Adjusting form layouts, updating CTAs, and launching A/B tests." },
      { step: 5, title: "Reporting Review", description: "Evaluating conversions, comparing tests, and setting optimized pages live." }
    ],
    technologies: ["Google Analytics 4", "Hotjar", "Google Optimize", "Next.js Edge Config", "Tailwind CSS"],
    deliverables: ["CRO audit report PDF", "Funnel analytics charts", "A/B testing plans", "UX correction blueprints", "Lead tracking logs"],
    industries: ["Startups", "Retail", "Professional Services", "Education", "Hospitality"],
    FAQs: [
      { question: "What is A/B testing?", answer: "A/B testing is showing two versions of a webpage to different users to see which layout, heading, or CTA drives more conversions." },
      { question: "Do we need high traffic for CRO?", answer: "While high traffic speeds up A/B testing, any business site can benefit from CRO by fixing obvious form and UX friction points." }
    ],
    relatedServiceSlugs: ["digital-marketing", "performance-marketing", "landing-page-development"]
  },
  {
    id: "branding-digital-presence",
    slug: "branding-digital-presence",
    category: "Digital Growth",
    title: "Branding & Online Presence Services",
    eyebrow: "Branding & Digital Presence",
    heroHeadline: "Build a brand people recognize, remember and trust",
    heroDescription:
      "Create a unified brand experience across your website, digital profiles, social media and customer-facing touchpoints with a consistent identity system.",
    primaryCTA: "Build My Brand",
    secondaryCTA: "Request Brand Review",
    heroImage: "/images/ui-ux-design-premium.webp",
    heroImageAlt: "Brand identity studio board showing typography, website, mobile and social creatives",
    overviewTitle: "Your brand is more than a logo",
    overviewDescription: [
      "Customers decide trust in seconds — inconsistent colors, logos and profiles make you forgettable.",
      "We build a brand presence system: positioning, visual identity, website presence, social creatives, Google Business and landing pages that follow one system.",
    ],
    problems: [
      { title: "Inconsistent visuals", description: "Different colors and fonts across touchpoints hurt recognition.", iconName: "PaletteOff" },
      { title: "Weak website identity", description: "Website looks generic and does not reflect the work you deliver.", iconName: "GlobeOff" },
      { title: "Unstructured presence", description: "Social and search profiles do not match the brand.", iconName: "LayoutDashboardOff" },
    ],
    capabilities: [
      { title: "Brand Identity Direction", description: "Positioning, palette, typography and voice.", iconName: "Palette" },
      { title: "Website Presence", description: "Website that carries the identity consistently.", iconName: "Globe" },
      { title: "Social Media Branding", description: "Unified feed templates and creatives.", iconName: "Smartphone" },
      { title: "Google Business Presence", description: "Optimized profile, photos, reviews and presence.", iconName: "MapPin" },
      { title: "Landing Pages", description: "Pages that extend the identity for campaigns.", iconName: "FileText" },
      { title: "Content Direction", description: "Photography and copy that match the system.", iconName: "Monitor" },
    ],
    benefits: [
      { title: "Recognition", description: "Faster recall when seen across channels.", iconName: "Eye" },
      { title: "Trust", description: "Professional presence builds confidence.", iconName: "ShieldCheck" },
      { title: "Consistency", description: "Update once, reflect everywhere.", iconName: "Layers" },
    ],
    useCases: [
      {
        title: "B2B Brand Refresh",
        problem: "Legacy site and scattered social creatives lacked cohesion.",
        solution: "Identity system + website + social + GBP aligned to one palette.",
        benefit: "Brand presence became recognizable and enquiries felt more premium.",
      },
    ],
    process: [
      { step: 1, title: "Discover", description: "Business, audience, competitors and assets." },
      { step: 2, title: "Position", description: "Message, tone and differentiation." },
      { step: 3, title: "Design", description: "Identity system — logo, type, color, components." },
      { step: 4, title: "Apply", description: "Website, social, GBP, landing, decks." },
      { step: 5, title: "Launch", description: "Rollout across live touchpoints." },
    ],
    technologies: ["Figma", "Next.js", "Tailwind CSS", "Google Business Profile", "Analytics"],
    deliverables: ["Brand guidelines", "Website identity kit", "Social templates", "Business profile kit", "Landing templates"],
    industries: ["Professional Services", "Hospitality", "Education", "Real Estate", "Startups"],
    FAQs: [
      {
        question: "What is included in branding?",
        answer: "Brand identity direction, website presence, social creatives, Google Business presence and landing page branding — tailored to your touchpoints.",
      },
      {
        question: "Will we get brand guidelines?",
        answer: "Yes — palette, typography, usage rules and asset templates so your team can maintain consistency.",
      },
    ],
    relatedServiceSlugs: ["seo-optimization", "digital-marketing", "website-development"],
  },
  {
    id: "website-maintenance",
    slug: "website-maintenance",
    category: "Digital Growth",
    title: "Website Maintenance & Support Services",
    eyebrow: "Website Maintenance",
    heroHeadline: "Keep your website secure, updated, and loading fast",
    heroDescription: "We manage security checks, cloud backups, content updates, performance tuning, and technical support for your corporate websites.",
    primaryCTA: "Consult Support Engineers",
    secondaryCTA: "Book a Maintenance Plan",
    heroImage: "/images/software-maintenance-premium.webp",
    heroImageAlt: "Operations center monitoring website uptime and server databases",
    overviewTitle: "Protect your digital assets",
    overviewDescription: [
      "An unmaintained website becomes slow over time, breaks on new browser updates, and remains highly vulnerable to security hacks.",
      "AIITZone provides dedicated website maintenance. We manage security updates, cloud backups, content edits, and performance tuning."
    ],
    problems: [
      { title: "Security vulnerabilities", description: "Unmaintained CMS setups are highly vulnerable to script hacks.", iconName: "ShieldAlert" },
      { title: "Website down-times", description: "Slow hosting nodes cause unexpected site crashes, losing visitors.", iconName: "ZapOff" },
      { title: "Broken page layouts", description: "Unchecked updates can break page formats and lead forms.", iconName: "FileX" }
    ],
    capabilities: [
      { title: "Regular Backups", description: "Configure automated database and asset backups on secure cloud nodes.", iconName: "Cloud" },
      { title: "Security Scans", description: "Run malware scans, update SSL certificates, and configure firewall rules.", iconName: "Shield" },
      { title: "Content Updates", description: "Quick text edits, blog uploads, and team info updates.", iconName: "FileText" },
      { title: "Performance Checkups", description: "Optimize databases, clear caches, and speed up image delivery.", iconName: "Zap" },
      { title: "Uptime Monitoring", description: "24/7 automated site ping checks with instant down-time email alerts.", iconName: "Bell" },
      { title: "Technical Support", description: "Dedicated developer assistance for software bugs and hosting issues.", iconName: "Settings" }
    ],
    benefits: [
      { title: "Zero Security Stress", description: "Continuous security updates shield your site from hacks.", iconName: "ShieldCheck" },
      { title: "Optimized Performance", description: "Regular database audits keep your site loading fast.", iconName: "Zap" },
      { title: "Quick Content Changes", description: "Send your text edits and watch them appear on your site in hours.", iconName: "CheckCircle" }
    ],
    useCases: [
      {
        title: "B2B Website Security Shield",
        problem: "An education site had repeat malware injections due to outdated plugins.",
        solution: "Cleaned files, updated structures, and configured strict cloud firewalls.",
        benefit: "Malware injections stopped completely, and site speed increased by 30%."
      }
    ],
    process: [
      { step: 1, title: "Website Audit", description: "Auditing current hosting, database versions, and load speed." },
      { step: 2, title: "Backup Setup", description: "Configuring automated weekly cloud database backup schedules." },
      { step: 3, title: "Security Setup", description: "Updating security keys, setting up firewalls, and securing folders." },
      { step: 4, title: "Performance Tuning", description: "Compressing images, checking caching, and clean legacy files." },
      { step: 5, title: "Monthly Support", description: "Uptime checks, quick text edits, and sending progress summaries." }
    ],
    technologies: ["React", "Next.js", "WordPress Core", "Docker", "AWS S3", "UptimeRobot"],
    deliverables: ["Monthly performance logs", "Cloud backup database files", "Uptime reports", "Malware check certificates", "Support tickets logs"],
    industries: ["Education", "Hospitality", "Retail", "Logistics", "Professional Services"],
    FAQs: [
      { question: "What is included in the maintenance plan?", answer: "Plans include weekly cloud database backups, security scans, software updates, uptime monitoring, and support hours for edits." },
      { question: "How fast are custom content edits completed?", answer: "Standard text or image edits are typically completed within 12 to 24 hours of ticket submission." }
    ],
    relatedServiceSlugs: ["seo-optimization", "website-development", "technical-support"]
  }
];
