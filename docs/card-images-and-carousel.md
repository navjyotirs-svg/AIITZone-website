# Card Images And Card Layout

## Current Phase

The service, industry, product, portfolio, and hero carousel visuals use local, scene-specific AI-generated photography rather than a repeated dashboard template.

- Assets live in `public/images/`.
- Original model outputs live in `source-assets/generated-originals/`.
- Source copies live in `source-assets/images/`, outside the production public image path.
- The source register lives at `source-assets/image-source-register.json`.
- Card image paths and alt text are defined in `src/data/imageAssets.ts`.
- All service, industry, and product card image references are unique and local.
- Premium master images use `-premium.webp` filenames and are produced at `4096x2560` (`16:10` 4K).
- The 60 referenced masters have 60 unique file hashes.
- Service images emphasize teams, workflows, and relevant devices.
- Industry images emphasize the real business environment with software integrated naturally.
- Product images emphasize inspectable software interfaces in realistic device contexts.
- Responsive production derivatives live in `public/images/responsive/`.
- Production derivatives are exported as AVIF, WebP, and JPEG fallback at `480`, `768`, `1080`, `1440`, and `1920` widths.
- `src/components/PremiumCardImage.tsx` serves AVIF first, WebP second, and JPEG fallback through a reusable `16:10` media frame.
- Responsive image URLs include an asset version so regenerated visuals replace stale browser-cached card images immediately.
- No card hotlinks external image URLs.

## Hero Carousel

The homepage hero uses a dedicated carousel that is separate from the static service, industry, and product card grids.

- Six unique solution slides are defined in `src/data/heroSlides.ts`.
- Each slide uses a topic-matched local image and the same AVIF, WebP, and JPEG responsive pipeline as the cards.
- The carousel supports autoplay, hover pause, explicit pause/play, previous/next controls, clickable indicators, keyboard navigation, mobile swipe, tab-visibility pause, and reduced-motion fallback.
- Carousel content remains in normal document flow so slide text and controls stay readable at narrow widths.

## Card Layout

`src/components/CardGrid.tsx` renders cards as a static responsive grid.

- Cards are not duplicated for animation.
- Cards do not use marquee, hover-scroll, or horizontal carousel behavior.
- Desktop pages use three columns where space allows; tablet uses two columns; mobile uses one column.
- The homepage partner strip uses a wrapping static row instead of an animated marquee.
- Card visuals use subtle hover zoom, contrast/saturation lift, depth shadow, gradient overlay, and a light sweep to make the UI feel more alive without changing layout.

## Maintenance

When replacing card images, keep filenames SEO-friendly, use local WebP files, produce a `4096x2560` master, and avoid external hotlinks. Update `src/data/imageAssets.ts` unless a new card category is added.

Run `npm run images:regenerate` to recreate the 4K masters from the scene-specific PNG originals and rebuild all responsive AVIF/WebP/JPEG derivatives. This command no longer creates the old repeated dashboard template.

Run `npm run images:build` after manually replacing any `public/images/*-premium.webp` file. The script strips metadata, creates responsive AVIF/WebP/JPEG derivatives, copies source assets into `source-assets/images/`, and refreshes `source-assets/image-source-register.json`.

Before final launch, owner approval is still required for visual quality and legal/source sign-off. The current register marks images as project-local generated/processed assets rather than externally licensed stock photos.

## Hydration Safeguard

`src/app/layout.tsx` uses `suppressHydrationWarning` on both `<html>` and `<body>` because some browser extensions inject attributes into the root document before React hydrates. This prevents extension-added attributes from showing a Next.js hydration overlay while keeping the server-rendered layout unchanged.
