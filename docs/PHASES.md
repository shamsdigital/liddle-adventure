# LA Week 1 Task #1 — Phase log

Branch: `rupesh` · Site: https://www.liddleadventures.com

**Current state (2026-10-22):** nameservers are on Cloudflare, the apex serves the new site, www is still pending, the Netlify preview still exists.

`rupesh` is pushed. Confirmed remote update `038e922..0c1c29e`.

## Phase 0 — Recon & setup

- [x] `git checkout rupesh && git pull` (fresh clone into workspace)
- [x] Read repo structure (`package.json`, `astro.config.mjs`, layouts, `site.ts`, carousel)
- [x] Note: `docs/01-cloudflare-hosting-audit.md` not present on `rupesh`; Cloudflare handover uses `docs/cloudflare-checklist.md` (Phase 8)
- [x] `pnpm install --frozen-lockfile && npm run build` — baseline build **green** (2026-10-12)
- [x] Baseline Lighthouse mobile ×3 median (homepage, local preview) → `docs/lighthouse/baseline.json`
- [x] Created `docs/OPEN_QUESTIONS.md`, `docs/PHASES.md`, `src/data/clientFacts.ts`, `scripts/list-todos.mjs`
- [x] Commit `phase-0` (`958279b`)

**Baseline scores (home, 3-run median):** Perf 78, A11y 94, BP 100, SEO 100 · LCP ~5.7s, CLS ~0.042, TBT 0, SI ~1.7s

## Phase 1 — Technical SEO

- [x] URL renames (isolated commit `2851bff`, PENDING C3). Live old page was `/student-registration` (hyphenated); redirects cover that path.
- [x] Canonical home trailing slash, sitemap lastmod, robots + llms.txt, favicons/OG, hreflang removed
- [x] Removed duplicate images: carousel-1.jpg, program-pre-k.jpg, scarlett-wesbrockk.jpg (hash-verified). Unused team photos listed, not deleted (C7).
- [x] Commit `phase-1: technical SEO foundation` (`916a1a7`)

## Phase 2 — Performance

- [x] Self-hosted fonts, `src/assets` images, LCP preload, `_headers`, Lighthouse CI
- [x] Follow-up (uncommitted): `<Picture>` emits AVIF + WebP; stylesheets inlined (`inlineStylesheets: "always"`); Lighthouse CI preset is mobile (the earlier config set `preset: "desktop"` at the same time as mobile form factor)
- [x] After-phase-2 Lighthouse home (earlier, before AVIF): Perf 94, A11y 100, BP 100, SEO 100 (LCP ~3.0s) in `docs/lighthouse/after-phase-2.json`
- [x] Commit `phase-2` (`3bc5118`) — follow-up image/CSS changes are not in that commit

## Phase 3 — Accessibility

- [x] Carousel pause/play, hover/focus pause, aria-pressed dots, reduced motion
- [x] Skip link, focus-visible, 44px mobile nav targets
- [x] Contrast (computed, white `#ffffff` background):

  | Token | Before | Ratio | After | Ratio |
  |-------|--------|-------|-------|-------|
  | Eyebrow | `#3d0b78` | 13.84:1 | `#2a1454` | 15.83:1 |
  | Hero kicker | `#0f6e6f` | 6.03:1 | `#0a5859` | 8.23:1 |
  | Focus ring | `#5ec4b8` | 2.09:1 (fails 3:1 UI) | `#3d0b78` | 13.84:1 |

  Small wordmark coral `#0f6e6f` on white stays 6.03:1 (passes AA for normal text).
- [x] Logo is decorative (`alt=""`) next to the wordmark so the link name matches the visible text
- [x] External links: noopener + “opens in new tab”
- [x] Commit `phase-3` (`c3f826a`) — focus-ring and logo-alt follow-up is uncommitted

## Phase 4 — On-page SEO

- [x] `docs/keyword-map.md`, meta length check script, updated titles/descriptions
- [x] FAQ (home + enroll), at-a-glance, trust scaffold, program answer-first leads
- [x] Optional `/programs/<slug>` pages not built (follow-up)
- [x] Commit `phase-4` (`63d1255`)

## Phase 5 — Structured data

- [x] `@graph` in `src/lib/schema.ts`, program ages, FAQPage, Person on team page
- [x] Follow-up: each Person includes the built WebP `image` URL
- [x] `scripts/lint-jsonld.mjs` wired to build — passed on the latest build
- [x] C9 logged in OPEN_QUESTIONS (CID not auto-verified)
- [x] Local schema validation + payload exports (2026-10-22) → `docs/schema-results.md`, `docs/schema-payloads/`; Google Rich Results / schema.org on **`www`** pending D2 cutover
- [x] Commit `phase-5` (`a410b74`) — Person `image` follow-up is uncommitted

## Phase 6 — GEO / AEO

- [x] llms.txt + robots aligned; `docs/ai-prompt-baseline.md` (results left blank); Last updated UI
- [x] Commit `phase-6` (`2036d93`)

## Phase 7 — Measurement

- [x] `Analytics.astro`, `.env.example`, UTM + measurement owner checklist
- [x] Events present: `click_call`, `click_email`, `click_registration`, `click_directions`, `click_sister_location`, `click_social`
- [x] Latest `dist/` has no `googletagmanager` when env vars are unset
- [x] Commit `phase-7` (`188e5fb`) — directions/social attributes added in the uncommitted follow-up

## Phase 8 — Owner handover docs

- [x] `docs/cloudflare-checklist.md`, `docs/gbp-local-seo-checklist.md`
- [x] Review QR not generated (`TODO_CLIENT_GBP_REVIEW_URL`)
- [x] Commit `phase-8` (`5d23d5b`)
- Status: **Handed to client** (checklists only; not executed)

## Phase 9 — Final verification & reporting

- [x] `npm run build` green; JSON-LD lint passed; `npm run check` (0 errors); `node scripts/list-todos.mjs`; `node scripts/crawl-dist.mjs` (6 HTML files, internal links OK)
- [x] No `TODO_CLIENT_` in `dist/` HTML, XML, or txt
- [x] `robots.txt`, `llms.txt`, sitemap present in `dist/`
- [x] Final Lighthouse mobile, **3-run median**, local preview `http://127.0.0.1:4321`, Lighthouse 12.8.2, 2026-10-12 → `docs/lighthouse/final-summary.json` and `docs/lighthouse/final-runs/`
- [x] `execution_report-to-shams-2026-10-12.md` (and `execution_report-to-shams.md`, same report)
- [x] Commit `phase-9` (`6a1b907`), follow-up `08e9f86`, and push note `0c1c29e`
- [x] Push `rupesh` — confirmed `origin/rupesh` at `0c1c29e` (`git log -1 --oneline origin/rupesh`)
- [x] KB copy — `week-1/task-1/` on `Liddle-adv-KB` `main` (report + `LA_Week1_Task1_phases.md`)

**Final median (mobile lab):**

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT | SI |
|------|------|------|----|-----|-----|-----|-----|----|
| Home | 98 | 100 | 100 | 100 | 2406 ms | ~0 | 0 | 1056 ms |
| Programs | 100 | 100 | 100 | 100 | 1803 ms | 0 | 0 | 1053 ms |
| Curriculum | 100 | 100 | 100 | 100 | 1728 ms | 0 | 0 | 1053 ms |
| Enroll | 100 | 100 | 100 | 100 | 1729 ms | 0 | 0 | 1054 ms |
| Team | 99 | 100 | 100 | 100 | 2030 ms | 0 | 0 | 1055 ms |

Home and team LCP are still above the 2.0s target. INP was not measured (field only).
