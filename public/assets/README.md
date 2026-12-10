# Pebble Media V2 assets

The reference homepage screenshot is a visual guide only. Do not crop it into production components.

## Ready

| Path | Notes |
| --- | --- |
| `/assets/branding/pebble-logo.svg` | Orange wordmark |
| `/assets/branding/pebble-logo-light.svg` | Light wordmark for orange/black |
| `/assets/branding/pebble-logo-dark.svg` | Dark wordmark |
| `/assets/portfolio/posters/*.webp` | Eight vertical film posters |
| `/assets/textures/grain.svg` | Optional grain, not applied globally |

## Required before later phases

Replace the labeled SVG placeholders with production files. Keep the path configurable in `src/lib/assets.ts`.

### Mascot — same character throughout

| File | Ratio | Phase | Spec |
| --- | --- | --- | --- |
| `mascot/hero-penguin.webp` | 4:5, transparent | 3 | 3D close-up, fluffy black/white, large eyes, orange beak, playful. Sunglasses optional. Dominates the right side and may overlap About. |
| `mascot/about-penguin.webp` | 4:3, transparent | 4 | Same character reclining in an oversized orange beanbag, sunglasses, sneakers. |
| `mascot/services-penguin.webp` | 1:1, transparent | 5 | Same character peeking from the lower-right edge. |
| `mascot/brands-penguin.webp` | 1:1, transparent | 7 | Same character peeking from the right edge. |
| `mascot/contact-penguin.webp` | 4:3, transparent | 8 | Same character at a desk with a laptop, rear three-quarter. |

Export at least 1600px on the long edge. Prefer WebP or PNG. Do not substitute a different mascot per section.

### Journal

| File | Ratio | Phase | Spec |
| --- | --- | --- | --- |
| `journal/studio-mug.jpg` | 4:5 | 8 | Editorial photograph of a Pebble mug on a studio desk. Warm light. Not an illustration. |

### Portfolio video

Eight 9:16 films exist in the previous site at `d:\rj\shardul\29-08-2026\public\reels\`. Copy into `/assets/portfolio/` before Phase 6. Do not stretch them to landscape.

### Brand logos

Do not invent lockups. Add official client artwork to `/assets/brands/` and set `logo` on entries in `src/data/brands.ts` when supplied.
