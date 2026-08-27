# Entity Consistency Audit — Navjyoti / AIITZone (PHASE 7)

> Scope: public web signals that could confuse entity resolution for Navjyoti Technology / AIITZone.com. This is a **template + initial local audit** — populate with live search results and update quarterly. Do not invent third-party listings.

## Method
1. Search `Navjyoti`, `Navjyoti Global Solutions`, `AIITZone`, `AI IT Zone`, `Navjyoti Technology`, `aiitzone.com` on Google/Bing.
2. Check Google Business Profile, Bing Places, LinkedIn, YouTube, relevant directories.
3. For each hit, record Source, Existing description, Problem (if any), Correct per `entity-fact-sheet.md`, Action.

## Initial Local Audit (codebase + known profiles)

| # | Source | Existing description / value | Problem | Correct information | Action required |
|---|---|---|---|---|---|
| 1 | `src/lib/seo.ts:6` / `src/config/siteConfig.ts:7` | `brand = Navjyoti`, `technologyBrand = AIITZone`, `siteName = Navjyoti Technology – AIITZone` | **Was** `siteConfig` saying `AIITZone` alone (drift) — fixed 2026-08-27 | Master brand Navjyoti, platform AIITZone.com | Keep `src/lib/seo.ts` + `siteConfig` in sync with `entity-fact-sheet.md` |
| 2 | `src/app/layout.tsx:92` Organization | `name = Navjyoti Global Solutions Pvt. Ltd.` `alternateName = [Navjyoti, Navjyoti Global Solutions, ...]` `brand = AIITZone` | OK — AIITZone as `Brand`, not second `Organization` | AIITZone is not a separate legal org | Validate JSON-LD, do not create `AIITZone Pvt Ltd` Organization |
| 3 | `public/.htaccess:10` + `src/lib/seo.ts:51` | Canonical `https://aiitzone.com` (non-www) | Previously planned `navjyotitechnologies.com → aiitzone.com` 301 still in `.htaccess:19` | Keep 301 if old domain ever indexed, otherwise readiness artifact | No action until old domain indexed |
| 4 | LinkedIn https://linkedin.com/in/gurusharan-khurana-20225730/ | Personal profile used as Org `sameAs` | Not a company page `company/navjyoti...` | Currently the only verified company-affiliated profile | Create proper Company Page when available, then add to `sameAs` |
| 5 | YouTube https://youtube.com/@navjyotiglobalsolutionspri5023 | Channel handle matches legal name | OK | Keep in `sameAs` | Ensure channel About links to `https://aiitzone.com` |
| 6 | Footer `src/components/Footer.tsx` | `Navjyoti — Enterprise Software, AI & Digital Solutions — Technology platform: AIITZone.com` | Consistent | Per fact sheet | No change |
| 7 | Google Business Profile (GBP) | _To be checked on GBP dashboard_ | Verify name ≠ keyword-stuffed (`Navjyoti Global Solutions Pvt. Ltd.` only, not `Navjyoti — Best ERP AI Company Gurugram`) | Correct GBP name, same phone/address, website `https://aiitzone.com` | Audit per PHASE 24 |
| 8 | Bing Places | _To be checked_ | Same as GBP | Same NAP | Audit per PHASE 25 |

## Common Inconsistencies to Watch (add rows as found)
- Wrong category: “Advertising Agency” vs “Software Company / IT Services”
- Old domain `navjyotitechnologies.com` still listed somewhere
- Old phone/email/address
- Logo mismatch (old `navjyoti-logo-mark.png` vs new AIITZone mark)
- Duplicate/rogue Navjyoti profiles (unrelated companies with same name)
- Description saying “AIITZone is a separate company”

## Update Cadence
- After any brand/description change: re-check `sameAs`, footer, GBP, Bing Places, LinkedIn, YouTube About.
- Quarterly: re-run Google/Bing brand searches and update this sheet with Source / Correct / Action.

