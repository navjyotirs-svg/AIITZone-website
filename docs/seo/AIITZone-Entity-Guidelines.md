# AIITZone Brand & Entity Guidelines

**Master Brand (Primary, strongest signal everywhere)**
- NAVJYOTI

**Legal / Corporate where factually correct**
- Navjyoti Global Solutions Pvt. Ltd.

**Technology / Digital Property (secondary, always tied to Navjyoti)**
- AIITZone
- Domain: https://aiitzone.com
- Display: AIITZone.com or AIITZone (exact spelling — never AI ITZONE / AI-It-Zone / AI IT Zone Technology)

**Preferred Relationship Wording (use only this, verbatim)**
- “AIITZone.com is Navjyoti's dedicated technology and digital solutions platform.”
- Alternative with legal: “AIITZone.com is the technology and digital solutions platform of Navjyoti Global Solutions Pvt. Ltd.”
- Footer: “AIITZone — Technology Platform of Navjyoti Global Solutions Pvt. Ltd.” + “Technology platform: AIITZone.com”
- About: See `src/app/about-us/page.tsx:43` — 5-bullet entity block.

**Hierarchy (never invert)**
```
NAVJYOTI (established master brand)
└─ Technology / IT / Software Division
   └─ AIITZone.com (recently acquired domain, technology-focused web identity)
      ├─ Software Development
      ├─ Web / Mobile / E-commerce
      ├─ ERP / CRM / HRMS / POS / Inventory
      ├─ AI Automation / Agents / Chatbots
      ├─ Cloud / DevOps / Cybersecurity
      └─ Industry Software (Restaurant, Hotel, School, Hospital, Manufacturing)
```

**DO NOT**
- Globally replace Navjyoti → AIITZone (destroys continuity)
- Create two competing Organization entities unless legally separate companies
- Use alternateName keyword phrases like “Best IT Company” — only legitimate variants: Navjyoti, Navjyoti Global Solutions, Navjyoti Global
- Stuff “Gurugram Gurgaon” — use Gurugram naturally, plus Gurgaon parenthetically where useful (areaServed includes both)

**Required placements (crawlable text, not just logo/image)**
- Homepage eyebrow + H1 + supporting paragraph (`src/app/page.tsx:44-53`)
- About H2 + 5 bullets (`src/app/about-us/page.tsx`)
- Contact header / NAP (`src/app/contact-us/page.tsx`, `src/components/contact/ContactPageClient.tsx`)
- Footer legal block (`src/components/Footer.tsx`)
- Organization schema `brand: {Brand: AIITZone}` + WebSite `name: Navjyoti Technology – AIITZone` (`src/app/layout.tsx:87`)
- Titles: `%s | Navjyoti Technology – AIITZone` (`src/app/layout.tsx:42`)

**Schema (validated)**
- Organization `@id: https://aiitzone.com/#organization`, `name: Navjyoti Global Solutions Pvt Ltd`, `alternateName: [Navjyoti, Navjyoti Global…]`, `brand: {Brand: AIITZone}`, `address: Gurugram, Haryana IN 122003`, `areaServed: [India, Delhi NCR, Gurugram, Gurgaon]`, `sameAs: [LinkedIn, YouTube]`
- WebSite `@id: https://aiitzone.com/#website`, `name: Navjyoti Technology – AIITZone`, `publisher: #organization`, `potentialAction: SearchAction (only if real search endpoint exists)`

**Title / Meta Patterns**
- Homepage: `Navjyoti Technology | Software, AI & Digital Solutions – AIITZone` (≈58 chars)
- Service: `{Service} Company in Gurugram | Navjyoti Technology – AIITZone` or `{Service Title} | Navjyoti Technology – AIITZone` via template
- Industry: `{Industry} Software Solutions | Navjyoti Technology – AIITZone`
- Solution: `{Solution} Software | Navjyoti Technology – AIITZone`

**Logo**
- Display Navjyoti logo (not AIITZone-only) with descriptor `Enterprise Software, AI & Digital Solutions`. Keep subtle `Technology platform: AIITZone.com` if header allows. Alt: `Navjyoti Global Solutions Pvt. Ltd. — AIITZone Technology Platform` (`src/components/ThemeAwareNavjyotiLogo.tsx:30`)

**Social / Directories**
- Consistent descriptor: “Navjyoti Global Solutions — Enterprise Software, AI & Digital Solutions | AIITZone.com”
- sameAs must use only verified official URLs.

**File Reference**
- Source of truth: `src/lib/seo.ts:6-24` (`brand=Navjyoti`, `technologyBrand=AIITZone`, `siteUrl=https://aiitzone.com`)

