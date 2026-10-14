# LA Week 1 Task #2 — Finish Phase 1 initial setup

**Aim:** Sign off Phase 1 (initial setup in code). Task #1 on `rupesh` was accepted; this closes the gaps the audit found. Work only on `rupesh`. Base is `main` at `2f96d2a`. URL renames (`/programs`, `/curriculum`, `/enroll`, `/our-team`) are approved. The site was never live on the old slugs, so do not redirect `/general-6`, `/services-1`, `/student-registration`, or Wix URLs. Do not chase C1–C14 or Cloudflare/GBP/GA4 account setup.

**Out of scope:** client facts, DNS, GBP, listings, GSC/GA4/Bing accounts, program subpages, deleting unused team photos.

## Task 0 — Merge main into rupesh

- [x] `git checkout rupesh && git pull`, then `git fetch origin && git merge origin/main` (merge, not rebase)
- [x] `public/_headers`: keep all of main (security headers, HSTS, cache, workers.dev noindex). The `/_astro/*` immutable rule is already there
- [x] `public/_redirects`: trailing-slash 301s only (Task 3 content applied during merge)
- [x] [astro.config.mjs](astro.config.mjs): keep our sitemap `serialize`/`filter` and `build` block; keep main’s `output: "static"`; drop main’s `priority` logic
- [x] [package.json](package.json): union — our `prebuild`/`build`/`check` plus main’s `cf:preview`/`cf:deploy`, `engines`, `wrangler` devDependency, and `workerd` in `onlyBuiltDependencies`
- [x] `pnpm-lock.yaml`: regenerated via `pnpm install`
- [x] [src/components/BaseHead.astro](src/components/BaseHead.astro): keep ours; absolute `ogImageUrl`
- [x] [src/data/site.ts](src/data/site.ts): keep ours; no `assetUrl()` (unused)
- [x] Acceptance: `pnpm build`, `pnpm check`, and `npx wrangler deploy --dry-run` are green
- [x] Commit `task-0: merge main`

## Task 1 — Hero fetched once; home LCP under 2s

Problem: [src/pages/index.astro](src/pages/index.astro) preloads via a separate `getImage()`, so the preload AVIF URL does not match the `<Picture>` URL. The ~36 KB hero downloads twice and fights the font preload. Lab LCP is ~2.5s, with ~1.9s render delay.

- [x] Preferred: build hero slide 1 `<picture>` from the same `getImage()` results as the preload (AVIF + WebP), so both use one URL
- [x] Fallback if that does not win: remove the manual preload; the `<img>` already has `fetchpriority="high"`
- [x] Preload only the hero H1 font ([src/components/BaseHead.astro](src/components/BaseHead.astro) already preloads Playfair latin). Drop a second font preload if it does not help LCP
- [x] Acceptance: Lighthouse network log shows the hero once. Home mobile LCP < 2.0s (3-run median). Re-check the team page (last median was 2.03s)
- [x] Commit `task-1: single hero fetch and home LCP`

## Task 2 — Structured data

Ages today are months in [src/lib/programAges.ts](src/lib/programAges.ts) (infant 0–15, and so on). Schema.org wants years.

- [x] `suggestedMinAge` / `suggestedMaxAge` in years: infant 0–1.25, wobbler 1.33–1.92, toddler 2–2.99, preschool 3–3.99, Pre-K 4–5, school-age and summer 5–12. Or `QuantitativeValue` with `unitCode: "MON"` for under-2 only
- [x] Liddle Tykes in [src/lib/schema.ts](src/lib/schema.ts): remove its `openingHoursSpecification`; both centers are `ChildCare` with `parentOrganization` → `/#organization`; remove `subOrganization` from the Adventures business node
- [x] Keep “sister location, separate center in Galax” in [src/pages/llms.txt.ts](src/pages/llms.txt.ts) and the footer
- [x] Update [scripts/lint-jsonld.mjs](scripts/lint-jsonld.mjs) to fail if any `suggestedMaxAge` > 18
- [x] Rich Results Test and schema.org validator on all 5 pages (Workers preview from Task 8, or pasted HTML). Save results to the KB
- [x] Acceptance: 0 validator errors
- [x] Commit `task-2: schema ages and sister location`

## Task 3 — Redirects, assets, cleanup

- [x] Replace [public/_redirects](public/_redirects) with only trailing-slash 301s: `/our-team/`, `/programs/`, `/curriculum/`, `/enroll/` → no slash. No old-slug, Wix, or splat rules
- [x] Delete unreferenced originals under `public/images/*` that are duplicated in `src/assets/images`. Keep `public/images/og-default.jpg`. Grep `dist/` so nothing else references `/images/`
- [x] Delete `src/assets/images/Carousel-4.jpg 23-50-58-734.jpg`
- [x] Rewrite `HOW-TO-REPLACE.txt` as [docs/how-to-replace-images.md](docs/how-to-replace-images.md) (`src/assets/images` + [src/data/images.ts](src/data/images.ts)) so it does not deploy
- [x] Leave unused team photos (C7 is Phase 2)
- [x] Compress `public/icon.png` (512px, ~332 KB → under 40 KB)
- [x] Fix [src/data/clientFacts.ts](src/data/clientFacts.ts) `gbpShareUrl`: `https://share.google/y99TKYS9l8ubZqJWf` (drop the trailing `7`)
- [x] Acceptance: `dist/` has no `HOW-TO-REPLACE.txt`, no `.DS_Store`, no unreferenced JPGs. `dist/` about 4–5 MB, down from 7.9 MB
- [x] Commit `task-3: redirects and asset cleanup`

## Task 4 — GA4 loads without a click

[src/components/Analytics.astro](src/components/Analytics.astro) waits for pointer, scroll, or key, so bounces are never counted.

- [x] Load gtag on `window.load`, then `requestIdleCallback` (fallback `setTimeout` ~2s). Do not wait for interaction
- [x] Keep delegated clicks. Send `link_url`, `link_text`, `page_location` (not `event_category` / `event_label`)
- [x] Outbound clicks (Procare, Maps, social, Liddle Tykes): send before navigation (`transport_type: "beacon"`)
- [x] Still render nothing when `PUBLIC_GA4_ID` is unset
- [x] Acceptance: `PUBLIC_GA4_ID=G-TEST123 pnpm build` shows a GA4 request with no interaction. Home TBT stays 0 and Perf stays ≥ 95
- [x] Commit `task-4: load GA4 after idle`

## Task 5 — CSS delivery

- [x] In [astro.config.mjs](astro.config.mjs), set `build.inlineStylesheets` from `"always"` to `"auto"`
- [x] 3-run mobile Lighthouse before and after, home and programs
- [x] Keep `"auto"` unless it measurably hurts LCP after Task 1. If it does, record the numbers and stop for a decision
- [x] Commit `task-5: inline stylesheets auto`

## Task 6 — Hours wording

- [x] [src/components/AtAGlance.astro](src/components/AtAGlance.astro): drop “(confirm with center)”
- [x] FAQ: same
- [x] [src/pages/llms.txt.ts](src/pages/llms.txt.ts): drop “unconfirmed — verify with the center”
- [x] Visible text: “Monday–Friday, 6:00 AM – 6:00 PM”
- [x] Keep unconfirmed only in [src/data/clientFacts.ts](src/data/clientFacts.ts) and [docs/OPEN_QUESTIONS.md](docs/OPEN_QUESTIONS.md)
- [x] Commit `task-6: plain hours wording`

## Task 7 — Accessibility and small fixes

- [x] Header and footer logo links: `aria-label` must contain the visible brand text, or remove `aria-label` and let the visible text name the link (`label-content-name-mismatch`)
- [x] [scripts/list-todos.mjs](scripts/list-todos.mjs): stop calling `rg`. Walk files with Node `fs` so CI and Cloudflare builds work
- [x] [.github/workflows/lighthouse.yml](.github/workflows/lighthouse.yml): `pull_request` to `main` only
- [x] Commit `task-7: a11y label, todo walker, lighthouse trigger`

## Task 8 — Lighthouse CI and wrangler checks

- [x] [lighthouserc.json](lighthouserc.json): `numberOfRuns: 3`. Keep LCP ≤ 2000 as an error if every page is under 2.0s; otherwise `warn`, and say so in the report
- [x] Measure on `pnpm cf:preview` (`wrangler dev`), not `astro preview`. Mobile Lighthouse ×3 per page
- [x] Route checks, results in the report:
  - `/`, `/programs`, `/curriculum`, `/enroll`, `/our-team`, `/robots.txt`, `/llms.txt`, `/sitemap-index.xml` → 200
  - trailing-slash variants of the four pages → 301, not 307
  - `/general-6` and `/nope` → 404 with the custom 404 page
  - `/_headers` and `/.assetsignore` → 404
  - responses include `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`; `/_astro/*` is immutable
- [x] Commit `task-8: wrangler lighthouse and route checks`

## Task 9 — Repo hygiene and handoff

- [x] Move raw Lighthouse JSON (`docs/lighthouse/*-run-*.json`, `final-runs/`, `final/`) to `Liddle-adv-KB`. Keep only `baseline.json` and `final-summary.json` in the code repo
- [x] Remove `execution_report-to-shams*.md` and the stray `.gitkeep` from the code repo root. Reports live only in the KB repo
- [x] Fix stale Task #1 report §5 (“local commits, not on origin/rupesh”) in the KB copy
- [x] One commit per task, already pushed on `rupesh`
- [x] Open a PR `rupesh` → `main`. Do not merge
- [x] KB report: `Liddle-adv-KB/week-1/task-2/execution_report-to-shams.md` with a status table per task, before/after 3-run mobile medians (Perf, A11y, BP, SEO, LCP, CLS, TBT, SI) from `wrangler dev`, Task 8.3 route results, Rich Results and schema validator results, and anything unfinished with a reason

## Sign-off

- [x] `rupesh` contains `main`; build, check, JSON-LD lint, and `wrangler deploy --dry-run` are green
- [x] Hero fetched once. Home and team LCP < 2.0s, or a measured explanation
- [x] Every page: Perf ≥ 95, A11y/BP/SEO 100
- [x] Validators: 0 errors. Ages in years. Liddle Tykes has no invented hours
- [x] Trailing-slash URLs return 301 on workerd. No legacy redirects
- [x] `dist/` has no duplicate or internal files
- [x] GA4 loads without interaction when an ID is set, and renders nothing without one
- [x] No “unconfirmed” wording in public output
- [x] PR open. Report in the KB
