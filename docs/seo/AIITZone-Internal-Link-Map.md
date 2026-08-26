# Internal Link Architecture — AIITZone

**Principle:** Every indexable URL ≤3 clicks from homepage. Topic clusters with curated contextual cross-links (no random).

## Hub Structure

```
Homepage (/)
├─ Services hub (/services) priority 0.9
│  ├─ Web & Digital (/services/web-digital-experience)
│  │  ├─ /services/website-development → related: /services/seo-optimization, /services/landing-page-development, /services/website-maintenance
│  │  ├─ /services/web-application-development → /services/custom-software-development, /services/api-integrations
│  │  └─ /services/mobile-app-development → /services/web-application-development
│  ├─ Business Software (/services/business-software-erp)
│  │  ├─ /services/erp-software → /solutions/enterprise-operations, /industries/manufacturing
│  │  ├─ /services/crm-development → /solutions/workflow-approval
│  │  └─ /services/hrms-development → /solutions/hrms-package, /solutions/hrms-digital-gatepass
│  ├─ AI & Automation (/services/ai-automation)
│  │  ├─ /services/ai-agents → /solutions/ai-business-assistants, /solutions/ai-customer-support
│  │  └─ /services/ai-chatbots → /solutions/ai-customer-support
│  ├─ Digital Growth (/services/cloud-growth-support)
│  └─ Industry Software (/services/hospitality-software)
│     ├─ /services/restaurant-software ↔ /industries/restaurant ↔ /solutions/restaurant-management
│     ├─ /services/hotel-management-software ↔ /industries/hotel ↔ /solutions/hotel-management
│     ├─ /services/school-erp ↔ /industries/school ↔ /solutions/education-erp
│     ├─ /services/hospital-management-system ↔ /industries/hospital ↔ /solutions/healthcare-management
│     └─ /services/clinic-management ↔ /industries/clinic
├─ Solutions hub (/solutions) 0.8
│  ├─ /solutions/enterprise-operations (ERP/CRM/HRMS bundle)
│  ├─ /solutions/education-erp, /solutions/healthcare-management, /solutions/hotel-management, /solutions/restaurant-management
│  ├─ /solutions/hrms-package, /solutions/hrms-digital-gatepass, /solutions/complete-digital-business-package (from BUSINESS_PACKAGES)
│  └─ /solutions/ai-business-assistants → children: cloud-kitchen, hospitality-platform, student-portal, patient-portal, pharmacy-lab, workflow-approval, ai-customer-support, ai-lead-qualification, ai-recruitment, ai-knowledge-assistant, ai-workflow-automation
├─ Industries hub (/industries) 0.8
│  └─ 8 leaves: restaurant, hotel, school, college, university, hospital, clinic, manufacturing
├─ Resources hub (/resources)
│  ├─ /resources/documentation (33) ↔ each doc links to relevant service/industry
│  ├─ /blog (3) + /resources/blog canonical duplicate (not indexed)
│  ├─ /resources/case-studies ↔ /case-studies
│  ├─ /resources/faqs (FAQPage)
│  └─ /resources/support
├─ Company hub (/company)
│  ├─ /company/about, /company/why-choose-us (→ canonical for /company/why-navjyoti), /company/technology-stack, /company/development-process, /company/careers, /company/team
│  └─ /about-us (primary entity page)
└─ Commerce (conversion)
   ├─ /pricing, /products, /portfolio, /book-demo, /request-quote
   └─ /testimonials, /privacy-policy, /terms-conditions
```

## Cross-Cluster Rules (curated, not random)
- Service → Solution → Industry triangle: e.g., `ERP` page links to `Enterprise Operations` solution + `Manufacturing` industry.
- Industry page links to 2 relevant services + 1 solution + 1 case study.
- Solution page links to 2 services + related industry.
- Hub pages show 8 featured items with `Explore` CTAs (see `src/app/solutions/page.tsx:42`).
- Footer: 4 columns × 8 links max (Services/Solutions/Industries/Resources) — do NOT dump 165 links (`src/components/Footer.tsx:12`).

## Breadcrumbs (visible + schema)
- Service: Home > Services > {Service Title} (`src/app/services/[slug]/page.tsx:204`)
- Industry: Home > Industries > {Industry} (add to industries/[slug]/page.tsx)
- Solution: Home > Solutions > {Solution}
- Check `BreadcrumbList` schema position 1 Home, 2 Hub, 3 Leaf — visible breadcrumbs must match.

## Anchor Text (natural, not “click here”)
- Good: `ERP development services`, `restaurant software solutions`, `explore HRMS`, `Navjyoti AI automation`
- Avoid mass exact-match `best software company in Gurugram` — keep varied.

## Orphan Audit (Phase 101)
- Every leaf is in sitemap + reachable via mega menu + hub grid. 0 orphans among 137 indexable.
- If doc article has 0 incoming internal links, add contextual “Related: {Service}” at bottom via curated mapping.

## Click Depth Target
- Homepage → Hub (1 click) → Leaf (2 clicks). Leaf → related leaf (2 clicks via `relatedServiceSlugs`). All commercial ≤3.

## Implementation Checklist
- [x] MegaMenu / MobileMenu wired to `allServicePageData` + `industryNavigation`
- [x] Footer capped at 8 per column
- [x] Service BreadcrumbList + Organization provider
- [ ] Add BreadcrumbList to Industries/Solutions/[slug] if missing
- [ ] Add “Related Services / Solutions / Industries / Case Studies” block at leaf bottom (curated mapping, not random)
