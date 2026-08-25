# Image Selection Checklist

Use this checklist before approving any card, portfolio, case-study, blog, or homepage feature image.

## Approval Checks

- Does it accurately represent the card title?
- Is the software or business context immediately understandable?
- Is the production master at least `4096x2560` for landscape cards?
- Is the main subject sharp?
- Are hands and faces correct?
- Are screens proportionally correct?
- Is the interface believable?
- Is the composition suitable for a `16:10` crop?
- Are brand accents subtle and professional?
- Is there unnecessary visual clutter?
- Does it look consistent with the other cards?
- Does it still look clear when displayed smaller?
- Is the image legally usable?
- Is the source recorded?
- Is there a mobile-safe crop?

Reject the image if any important requirement fails.

## Production Processing

- Keep source images in `source-assets/images/`.
- Keep original generated PNG files in `source-assets/generated-originals/`.
- Export AVIF at quality `55-65`.
- Export WebP at quality `78-86`.
- Export JPEG fallback at quality `82-88`.
- Export responsive widths where the source supports them: `480`, `768`, `1080`, `1440`, `1920`.
- Do not upscale to create a width larger than the source image supports.
- Remove unnecessary metadata.
- Preserve visible quality; do not judge by file size alone.

## Regeneration Workflow

Run `npm run images:regenerate` to recreate all referenced `4096x2560` masters from the scene-specific generated originals, then export responsive AVIF/WebP/JPEG derivatives at `480`, `768`, `1080`, `1440`, and `1920`.

The generated visual direction is premium photorealistic business imagery with three deliberately different treatments:

- Services: people, workflows, and relevant technology in context.
- Industries: recognizable real-world environments with software integrated naturally.
- Products: close, inspectable software and device compositions.

All treatments require sharp `16:10` composition, correct hands and faces, believable devices, no watermark, no copied brand interface, and restrained azure/ocean/cyan/lime accents.
