# Redirect Map (SEO) — navjyotitechnologies.com

All redirect targets resolve to canonical URLs and are kept **out** of `sitemap.xml`.

## Redirect sources (resolve via `redirect()` → canonical target)
| Source | Canonical target |
|---|---|
| `/careers` | `/company/careers` |
| `/company/why-navjyoti` | `/company/why-choose-us` |
| `/company/process` | `/company/development-process` |
| `/company/technology` | `/company/technology-stack` |
| `/resources/blog` | `/blog` (duplicate, canonicalized) |

## Service slug aliases (`data/services/servicesIndex.ts` → `serviceSlugAliases`)
| Alias | Canonical slug |
|---|---|
| `clinic-management-software`, `clinic-software` | `/services/clinic-management` |
| `hotel-software` | `/services/hotel-management-software` |
| `hospital-management-software` | `/services/hospital-management-system` |
| `school-management-software` | `/services/school-erp` |
| `college-management-software` | `/services/college-erp` |
| `university-management-software` | `/services/university-erp` |

Canonical URLs use the resolved canonical slug; aliases just point there.

## Note on `/contact` vs `/contact-us`
Both `/contact` and `/contact-us` exist as real pages. Only `/contact-us` appears in the sitemap and is the
intended contact URL. Phase-2 recommendation: consolidate `/contact` into `/contact-us` (redirect) to avoid
duplicate content.

## Old-host hygiene
If the legacy host ever served and indexed, configure a server-level 301 from the old host to
`https://navjyotitechnologies.com` **before** Google re-crawls. The current code base never emits the old
host in canonicals, sitemap, or robots.