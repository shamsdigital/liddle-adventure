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

- [ ] Pending

## Phase 3 — Accessibility

- [ ] Pending

## Phase 4 — On-page SEO

- [ ] Pending

## Phase 5 — Structured data

- [ ] Pending

## Phase 6 — GEO / AEO

- [ ] Pending

## Phase 7 — Measurement

- [ ] Pending

## Phase 8 — Owner handover docs

- [ ] Pending

## Phase 9 — Final verification & reporting

- [ ] Pending
