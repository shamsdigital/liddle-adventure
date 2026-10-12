# LA Week 1 Task #1 — Phase log

Branch: `rupesh` · Site: https://www.liddleadventures.com

## Phase 0 — Recon & setup

- [x] `git checkout rupesh && git pull` (fresh clone into workspace)
- [x] Read repo structure (`package.json`, `astro.config.mjs`, layouts, `site.ts`, carousel)
- [x] Note: `docs/01-cloudflare-hosting-audit.md` not present on `rupesh`; Cloudflare handover will use new checklist (Phase 8)
- [x] `pnpm install --frozen-lockfile && npm run build` — baseline build **green** (2026-10-12)
- [x] Baseline Lighthouse mobile ×3 median (homepage, local preview) → `docs/lighthouse/baseline.json`
- [x] Created `docs/OPEN_QUESTIONS.md`, `docs/PHASES.md`, `src/data/clientFacts.ts`, `scripts/list-todos.mjs`
- [ ] Commit `phase-0`

**Baseline scores (home):** Perf 78, A11y 94, BP 100, SEO 100 · LCP ~5.7s, CLS ~0.042, TBT 0, SI ~1.7s

## Phase 1 — Technical SEO

- [x] URL renames (isolated commit, PENDING C3)
- [x] Canonical home trailing slash, sitemap lastmod, robots + llms.txt, favicons/OG, hreflang removed
- [x] Removed duplicate images: carousel-1.jpg, program-pre-k.jpg, scarlett-wesbrockk.jpg (hash-verified)
- [x] Commit `phase-1: technical SEO foundation`

## Phase 2 — Performance

- [x] Self-hosted fonts, src/assets images, LCP preload, inline CSS, `_headers`, Lighthouse CI
- [x] After-phase-2 Lighthouse home: Perf 94, A11y 100, BP 100, SEO 100 (LCP ~3.0s)
- [x] Commit `phase-2`

## Phase 3 — Accessibility

- [x] Carousel pause/play, hover/focus pause, aria-pressed dots, reduced motion
- [x] Skip link, focus-visible, 44px mobile nav targets, contrast tweaks on eyebrows
- [x] External links: noopener + “opens in new tab”
- [x] Commit `phase-3`

## Phase 4 — On-page SEO

- [x] `docs/keyword-map.md`, meta length check script, updated titles/descriptions
- [x] FAQ (home + enroll), at-a-glance, trust scaffold, program answer-first leads
- [x] Commit `phase-4`

## Phase 5 — Structured data

- [x] `@graph` in `src/lib/schema.ts`, program ages, FAQPage, Person on team page
- [x] `scripts/lint-jsonld.mjs` wired to build
- [x] C9 logged in OPEN_QUESTIONS (CID not auto-verified)
- [x] Commit `phase-5`

## Phase 6 — GEO / AEO

- [x] llms.txt + robots aligned; `docs/ai-prompt-baseline.md`; Last updated UI
- [x] Commit `phase-6`

## Phase 7 — Measurement

- [x] `Analytics.astro`, `.env.example`, UTM + measurement owner checklist
- [x] Commit `phase-7`

## Phase 8 — Owner handover docs

- [x] `docs/cloudflare-checklist.md`, `docs/gbp-local-seo-checklist.md`
- [x] Commit `phase-8`

## Phase 9 — Final verification & reporting

- [x] Build, JSON-LD lint, meta check, list-todos, crawl-dist (page routes)
- [x] Final Lighthouse (1 run/page) → `docs/lighthouse/final-summary.json`
- [x] `execution_report-to-shams-2026-10-12.md`
- [x] Commit `phase-9` + push `rupesh` + KB copy
