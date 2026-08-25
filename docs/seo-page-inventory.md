# SEO Page Inventory — navjyotitechnologies.com

All titles render as `<TITLE> | Navjyoti Global Solutions` (template adds the brand once).
`canonical` always equals the page's own URL; sitemap excludes redirects.

## Core / hub pages
| Route | Title (without brand) | Canonical |
|---|---|---|
| `/` | Enterprise Software, AI & Digital Solutions | `https://navjyotitechnologies.com` |
| `/about-us` | About Us | `/about-us` |
| `/services` | Software Development Services | `/services` |
| `/solutions` | Solutions | `/solutions` |
| `/industries` | Industries | `/industries` |
| `/products` | Products | `/products` |
| `/pricing` | Pricing | `/pricing` |
| `/portfolio` | Portfolio | `/portfolio` |
| `/case-studies` | Case Studies | `/case-studies` |
| `/testimonials` | Testimonials | `/testimonials` |
| `/blog` | Blog | `/blog` |
| `/resources` | Resources | `/resources` |
| `/resources/blog` | Blog (canonical → `/blog`) | `/blog` |
| `/resources/faqs` | FAQs | `/resources/faqs` |
| `/resources/case-studies` | Case Studies | `/resources/case-studies` |
| `/resources/pricing` | Pricing | `/resources/pricing` |
| `/contact-us` | Contact Us | `/contact-us` |
| `/book-demo` | Book a Demo | `/book-demo` |
| `/request-quote` | Request a Quote | `/request-quote` |
| `/privacy-policy` / `/terms-conditions` | Legal | self |

## Company
| Route | Title (without brand) |
|---|---|
| `/company` | Company |
| `/company/about` | About |
| `/company/why-choose-us` | Why Choose Us |
| `/company/team` | Our Team |
| `/company/careers` | Careers |
| `/company/development-process` | Our Development Process |
| `/company/mission-vision-values` | Mission, Vision & Core Values |
| `/company/technology-stack` | Technology Stack |

## Service / Solution / Industry detail pages (data-driven `[slug]`)
- `/services/{36 slugs}` — e.g. `/services/custom-software-development` → "Custom Software Development Company"
- `/solutions/{11 slugs}` — e.g. `/solutions/restaurant-management` → "Restaurant Management Platform"
- `/industries/{17 slugs}` — e.g. `/industries/hospitality`

Each emits `Service` + `BreadcrumbList` JSON-LD; canonical = `/…/{canonical slug}` (aliases resolve).

## Static category landing pages (in sitemap)
`/services/{ai-automation, business-software-erp, cloud-growth-support, ecommerce-solutions, hospitality-software, web-digital-experience}`
`/solutions/{ai-business-assistants, education-erp, enterprise-operations, healthcare-management, hotel-management, restaurant-management}`

## Not indexable
- `/admin` — `noindex, nofollow`
- `/api/*`, `/loading`, `/error` — disallowed in `robots.txt`
- Redirect sources (not in sitemap): `/careers`, `/company/process`, `/company/technology`, `/company/why-navjyoti`, `/resources/blog`

## Blog posts (`/blog/{slug}`)
`how-to-choose-the-right-erp-modules`, `why-local-businesses-need-conversion-focused-websites`, `crm-workflows-that-improve-sales-follow-up` — emit `Article` + `BreadcrumbList`.