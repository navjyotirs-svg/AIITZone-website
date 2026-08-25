# Reference Direction

These references are inspiration for information architecture, UX patterns, and lead-generation strategy only. The Navjyoti Global Solution website should use original copy, original visuals, and its own identity.

## Freshworks

- Product-led SaaS clarity with direct demo/start CTAs.
- Clean segmentation by product category and user problem.
- Short feature statements that make software value easy to scan.

## Techmagnate

- Proof-led marketing with growth metrics, case studies, awards, FAQs, and consultation CTAs.
- Strong SEO service framing and industry-specific expertise.
- Content that speaks to ROI, visibility, leads, and measurable outcomes.

## Tech2Globe

- Broad IT service taxonomy covering software, ecommerce, apps, digital marketing, data, and consulting.
- Prominent contact blocks and sales-led conversion moments.
- Portfolio previews that show range across industries.

## Mphasis

- Enterprise-grade navigation with industries, services, innovation, resources, newsroom, and footer depth.
- Transformation messaging around AI, cloud, modernization, automation, and customer-centric technology.
- Thought-leadership structure that helps the brand feel established.

## Typography

- Display headings use Roboto Condensed through `next/font/google`.
- Body text, navigation, buttons, forms, and cards use Inter through `next/font/google`.
- Do not load typography through external CSS imports.

## Current Brand Implementation

- Header and footer use the supplied official Navjyoti logo through `src/components/BrandLogo.tsx`.
- The temporary `NG` square mark is removed from shared header and footer branding.
- Approved logo source is stored at `source-assets/brand/navjyoti-logo-source.png`.
- Optimized public logo assets are stored at `public/images/brand/navjyoti-logo.png` and `public/images/brand/navjyoti-logo.webp`.
- The shared header uses a deep navy surface (`rgba(6, 21, 42, 0.96)`) with cyan borders, white navigation, and the official logo on its original white field.
- The homepage hero uses the supplied cyan particle-network animation because the owner requested an exact visual match to the reference video.
- `src/components/hero/LiveHeroGradient.tsx` serves optimized local WebM and MP4 files from `public/media/`, with no external hotlink.
- The original 1920x1080 source is retained at `source-assets/video/hero-cyan-network-source.mp4`; it is excluded from the public production path.
- AVIF and WebP poster fallbacks live in `public/images/hero/` and remain visible when reduced motion is requested, autoplay is blocked, or video loading fails.
- A dark navy readability scrim and subtle vignette protect text contrast without obscuring the cyan focal light and network movement.
- `src/components/hero/HeroCarousel.tsx` presents six solution categories using local responsive images, fade transitions, keyboard navigation, swipe support, previous/next controls, clickable indicators, and pause/play control.
- Carousel autoplay uses a 5.5-second delay, pauses on hover or when the browser tab is hidden, and is disabled when reduced motion is requested.
- Hero slide content is centralized in `src/data/heroSlides.ts`.
- Floating actions remain hidden near the top of the page and appear after scrolling so they do not cover mobile hero content or calls to action.
- Color usage should stay anchored in azure, ocean blue, cyan-teal, white, and restrained lime/green accents.

## Hero Validation

The current hero was browser-tested at `1920x1080`, `1600x900`, `1440x900`, `1280x800`, `1024x768`, `768x1024`, `480x854`, `390x844`, and `360x800`.

- No horizontal overflow was detected at any tested viewport.
- The local WebM video reached ready state `4`, played automatically, and advanced during the timed motion check.
- Responsive AVIF derivatives were selected by the browser.
- Autoplay, pause, next navigation, dark mode, and reduced-motion behavior passed.
- No browser console, hydration, or missing-asset errors remained.
- Audit output and screenshots are stored under `tmp/ui-audit/` for local review.
