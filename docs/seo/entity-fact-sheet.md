# Entity Fact Sheet — Navjyoti / AIITZone (Canonical Internal Reference)

> **Purpose:** Single source of truth for schema, metadata, About copy, social bios, directory listings, PR, citations and AI-crawlable content. Any page, listing or external profile that describes Navjyoti or AIITZone **must** be consistent with this sheet. Last verified: 2026-08-27. Legal name and contact are verifiable.

---

## 1. Primary Brand
**NAVJYOTI**
- Display variants (descriptive, not separate businesses): `Navjyoti Technology`, `Navjyoti IT`, `Navjyoti Software`, `Navjyoti Digital Solutions`
- Descriptor: **Enterprise Software, AI & Digital Solutions**
- Legal entity where required: **Navjyoti Global Solutions Pvt. Ltd.**

## 2. Technology Brand / Property
**AIITZone**
- Stylization: `AIITZone` (canonical). Alternate human variants: `AI IT Zone`, `AIIT Zone` (used in Organization `alternateName` only, not as separate brand).
- Domain: **https://aiitzone.com** (canonical, HTTPS, non-www, no trailing-slash duplication on canonical tag)
- Full descriptor: `AIITZone.com — Navjyoti's technology and digital solutions platform`
- **Relationship sentence (use verbatim where appropriate):** `AIITZone is Navjyoti's technology and digital solutions platform for enterprise software, AI, web applications, ERP, HRMS, automation and industry-specific digital solutions.`

> **Rule:** AIITZone **must not** be described as a separate legal company. It is a technology platform/brand operated by Navjyoti Global Solutions Pvt. Ltd.

## 3. Corporate Entity
- **Legal name:** Navjyoti Global Solutions Pvt. Ltd.
- **Brand:** Navjyoti
- **Technology platform:** AIITZone.com

## 4. Relationship
```
NAVJYOTI
  ↓ Established / Master Brand
  ↓ Technology, Software, AI & Digital Solutions
  ↓ AIITZone.com
  ↓ Navjyoti's technology and digital solutions platform
```
- Homepage H1 must state Navjyoti + AIITZone relationship in crawlable HTML (not canvas/image-only).
- Footer fine print: `© 2026 Navjyoti Global Solutions Pvt. Ltd. — Technology platform: AIITZone.com`

## 5. Primary Category
**Technology / Software / AI / Digital Solutions**
- Schema `Organization` `areaServed` + `knowsAbout` must reflect this, not generic “Business” or “Agency”.

## 6. Primary Services (indexable service entity pages)
- Software Development
- Custom Software Development
- Website Development
- Web Application Development
- Mobile Application Development (Flutter / React Native)
- ERP Development
- CRM Development
- HRMS (incl. Attendance, Leave, Payroll add-on)
- Digital Gate Pass / Visitor Management
- Restaurant Software (POS, KOT, Inventory)
- Hotel Management Software (Reservations, Room Status, Guest CRM)
- Education ERP (School / College / University)
- Healthcare Management Software (Hospital / Clinic, OPD/IPD, Pharmacy, Lab)
- AI Agents / AI Chatbots / Workflow Automation
- Cloud Solutions (AWS/GCP, auto-scaling, backups)
- API Integrations / Third-Party Integrations
- Digital Transformation (SEO, Digital Marketing, Branding as **supporting** services, not core software)

Each service has **one** canonical page (`/services/[slug]`) and must use `Service` schema with `provider` → Organization, `areaServed: India`.

## 7. Location (verified only — do not invent)
- **Service area:** Gurugram (Gurgaon), Haryana, India — also Delhi NCR and pan-India / global remote delivery. **No fake overseas offices.**
- **Physical address (as used in schema):** Gurugram, Haryana, India — 122003 (single line). Postal code 122003. City Gurugram (alternate Gurgaon). Region Haryana. Country IN.
- **Geo:** latitude 28.4595, longitude 77.0266
- **Phrasing guidance:** Use `software development company in Gurugram` naturally on homepage, contact, and relevant service pages (~30% of pages). Do not clone city pages.

## 8. Contact (official only — use verbatim)
- **Phone:** +91 84485 55350
- **Email:** future.navjyoti@gmail.com
- **Address line:** Gurugram, Haryana, India — 122003
- **Contact page:** https://aiitzone.com/contact-us
- **Demo:** https://aiitzone.com/book-demo
- **Quote:** https://aiitzone.com/request-quote

## 9. Official Social Profiles (sameAs — use only these)
- **LinkedIn:** https://www.linkedin.com/in/gurusharan-khurana-20225730/
- **YouTube:** https://www.youtube.com/@navjyotiglobalsolutionspri5023
- **Facebook / Instagram / X:** **Coming soon** — do **not** add placeholder `facebook.com/Navjyoti` until verified. Leave `sameAs` to only the two verified URLs.

> **Policy:** Never add unrelated “Navjyoti” profiles because the name matches.

## 10. Canonical Copy Blocks

### Homepage entity sentence (crawlable <p>):
`AIITZone is Navjyoti's technology and digital solutions platform for enterprise software, AI, web applications, ERP, HRMS, automation and industry-specific digital solutions.`

### About opening:
`Navjyoti Global Solutions Pvt. Ltd. is an established enterprise delivering business, technology and social-impact initiatives. AIITZone.com is its dedicated technology and digital solutions platform showcasing and delivering software development, enterprise applications, AI automation and digital transformation.`

### Footer micro-copy:
`Navjyoti — Enterprise Software, AI & Digital Solutions — Technology platform: AIITZone.com`

### Social bios (LinkedIn/YouTube):
`NAVJYOTI — Enterprise Software, AI & Digital Solutions — Technology platform: AIITZone.com`

## 11. What Must Never Be Claimed Without Evidence
Do not state: “best”, “#1”, “top-rated”, “leading”, fake awards, fake client logos, fake stats, fake media mentions. Target “best” intent via evidence (case studies, methodology, portfolio, support) instead of superlatives.

## 12. Usage Rules for Implementation
- **Schema:** `Organization.name` = `Navjyoti Global Solutions Pvt. Ltd.` (legal), `alternateName` includes `Navjyoti` variants + `AIITZone` brand via `brand` property. `WebSite.name` = `Navjyoti Technology – AIITZone`. Never create a second contradictory Organization node for AIITZone as a company.
- **Metadata:** `siteName` = `Navjyoti Technology – AIITZone`, `title.template` = `%s | Navjyoti Technology – AIITZone`, `defaultTitle` = `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone`.
- **Sitemap/robots:** `siteUrl` = `https://aiitzone.com` everywhere.
- **Directory/PR:** Use this sheet verbatim.

---
*Teams: PR, directory listings, GBP/Bing Places, YouTube descriptions, docs, sitemap, schema, and any external citation must be cross-checked against this file before publishing.*

