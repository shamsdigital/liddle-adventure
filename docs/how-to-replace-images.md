# How to replace site photos

Optimized images are built from **`src/assets/images/`** and wired in **`src/data/images.ts`**.  
Do not drop files into `public/images/` except the shared OG JPEG (see below).

## Add or swap a photo

1. Replace the file under `src/assets/images/` (same filename), or add a new file there.
2. Import it in `src/data/images.ts` and assign it on `siteImages` or `teamImages`.
3. Run `pnpm build` — Astro emits AVIF/WebP under `/_astro/`.

## Home hero carousel (order)

| File | Use |
|------|-----|
| `hero.jpg` | Slide 1 |
| `carousel-2.jpg` | Slide 2 |
| `carousel-3.jpg` | Slide 3 |
| `carousel-4.jpg` | Slide 4 |

Other home sections: `statement.jpg`, `rhythm.jpg`, program cards (`program-infant.jpg`, etc.).

## Team photos

`src/assets/images/team/` — map each filename in `teamImages` in `src/data/images.ts`.  
Unused team files can stay on disk until Phase 2 (C7).

## Site-wide

| File | Use |
|------|-----|
| `logo.jpg` | Header/footer (via `OptimizedImage`) |
| `playroom.jpg` | Programs intro |
| `indoor-play.jpg`, `sleeping-baby.jpg` | Registration and reuse |

## Social / OG image

`public/images/og-default.jpg` (1200×630) is the canonical share image. Regenerate with:

```bash
node scripts/generate-brand-assets.mjs
```

That script reads `src/assets/images/hero.jpg` and `logo.jpg` for OG and favicons.

## Formats

JPG sources are fine. Prefer reasonable dimensions; the build pipeline resizes and compresses.
