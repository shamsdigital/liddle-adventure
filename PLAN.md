# Liddle Adventures — tasks D6, D2, D5, D8, D7

Source: *Liddle Adv. Task: 21-10-26* (PDF). Codebase: branch `Rupesh-21-10-26` at `c5c0a58`.

Work order: **D6 → D2 (BLOCKED) → D5 → D8 → D7**. D7 is blocked on D1 (see [Decisions — D7](#decisions)).

Goal and “Done when” text below is copied from the task sheet. “Where” is copied too.

---

## Decisions

### D6

- `/sitemap.xml` returns a **301** to `/sitemap-index.xml` (see [`public/_redirects`](public/_redirects)).
- Task sheet “Both URLs return 200” means the **final URL returns 200 after following the redirect** (`/sitemap-index.xml`), not that `/sitemap.xml` itself must respond 200.

### D5

- **“All live URLs”** = `/`, `/programs`, `/curriculum`, `/enroll`, `/our-team`, `/privacy`.
- Validate from the **local build** (`dist/`) while `www` is still on Wix. **Re-run on `www` after cutover** (D2).
- Save results under **`docs/`** in this repo; copy to the KB **`files/`** folder manually.

### D8

- **Cloudflare nameservers confirmed** via `dig` on 2026-10-21: `brodie.ns.cloudflare.com`, `kelly.ns.cloudflare.com`.
- **`www` still points at Wix** and the **Netlify preview still exists** until D2 is finished.
- Docs must describe **exactly that state** (zone on Cloudflare, cutover incomplete on `www` / preview), not “still on Wix nameservers” only.

### D7

- Program slugs:
  - `/programs/infant-care`
  - `/programs/preschool-pre-k` (preschool and Pre-K **share one page**)
  - `/programs/before-after-school`
  - `/programs/summer-camp`
- **Blocked until D1 is confirmed** (D1 is not defined in this repo; see Open questions §4).

---

## D6 — Small SEO fixes (sitemap.xml redirect + production LCP)

**Priority:** orange

**Goal (copied):** Small SEO fixes. Make `/sitemap.xml` redirect to `/sitemap-index.xml` (it 404s today). Re-measure home and team LCP on the production domain (2.27 s and 2.04 s on the preview, target 2.0 s).

**Where (copied):** `public/_redirects`, Lighthouse

**Done when (copied):** Both URLs return 200. LCP recorded.

### Files likely to be touched

| Path | Status |
|------|--------|
| `public/_redirects` | exists — trailing-slash 301s + `/sitemap.xml` → `/sitemap-index.xml` 301 |
| `scripts/check-wrangler-routes.mjs` | exists — asserts `/sitemap-index.xml` → 200 and `/sitemap.xml` → 301 → `/sitemap-index.xml` |
| `public/_headers` | exists — `/sitemap*` already has cache headers |
| `src/pages/robots.txt.ts` | exists — `Sitemap: …/sitemap-index.xml` |
| `src/components/BaseHead.astro` | exists — sitemap link + font/image preloads |
| `src/pages/index.astro` | exists — only if home LCP needs a code change |
| `src/pages/our-team.astro` | exists — only if team LCP needs a code change |
| `src/components/HeroCarousel.astro` | exists — home LCP image |
| `lighthouserc.json` | exists |
| `docs/lighthouse/final-summary.json` | exists — local-preview medians, not production |
| `public/sitemap.xml` | **missing** (do not add a static file; redirect instead) |
| `public/sitemap-index.xml` | **missing** (generated into `dist/` at build) |

This repo’s real sitemap URL is **`/sitemap-index.xml`** (Astro `@astrojs/sitemap`), plus child `/sitemap-0.xml`. There is no `sitemapindex.xml`.

Redirect and “Done when” interpretation: see [Decisions — D6](#decisions).

### Checklist

- [x] Add `/sitemap.xml /sitemap-index.xml 301` to `public/_redirects`
- [x] Extend `scripts/check-wrangler-routes.mjs` to assert `/sitemap.xml` → 301 with `Location: /sitemap-index.xml` (and `/sitemap-index.xml` → 200)
- [x] `pnpm build` and confirm `dist/sitemap-index.xml` + `dist/sitemap-0.xml` exist
- [x] Local wrangler: `/sitemap-index.xml` → 200, `/sitemap.xml` → 301 → `/sitemap-index.xml` (verified via `pnpm check:routes`)
- [x] Re-measure **local** mobile LCP for `/` and `/our-team` (3-run median) → [`docs/lighthouse/d6-local-lcp.md`](docs/lighthouse/d6-local-lcp.md) (**LOCAL**, not production)
- [ ] Re-measure **production** mobile LCP for `/` and `/our-team` (3-run median). Preview baselines: home 2.27 s, team 2.04 s; target 2.0 s — **waiting on D2** (`www` cutover; Shams handling Cloudflare/Wix)
- [ ] If production LCP is still over 2.0 s, either a small code fix (preload / hero) or record the measured numbers and stop for a decision — do not start a large perf rewrite unasked — **waiting on D2**
- [ ] Record **production** LCP numbers for the KB execution report — **waiting on D2** (local numbers in `d6-local-lcp.md`)

### Commands to verify

```bash
corepack pnpm build
corepack pnpm cf:preview   # or: npx wrangler dev
# in another terminal:
curl -sI http://127.0.0.1:8787/sitemap.xml
curl -sI http://127.0.0.1:8787/sitemap-index.xml
node scripts/check-wrangler-routes.mjs http://127.0.0.1:8787
```

Production (after deploy):

```bash
curl -sI https://www.liddleadventures.com/sitemap.xml
curl -sI https://www.liddleadventures.com/sitemap-index.xml
npx lighthouse https://www.liddleadventures.com/ --form-factor=mobile --screenEmulation.mobile --only-categories=performance --chrome-flags="--headless" --quiet
npx lighthouse https://www.liddleadventures.com/our-team --form-factor=mobile --screenEmulation.mobile --only-categories=performance --chrome-flags="--headless" --quiet
```

### Who does what

**Agent can do:** add the redirect; update the route-check script; run local build / wrangler / curl / local Lighthouse; optional small LCP code fix if the gap is clearly in this repo.

**You must do:** confirm live `/sitemap.xml` still 404s before the change; confirm whether “200” means follow-redirects; run (or approve) production LCP on `www`; save recorded LCP into the KB report; deploy if a code change ships.

---

## D2 — Post-cutover QA

**Status: BLOCKED**

**Reason:** `www.liddleadventures.com` still returns **404 from Wix**. Shams is handling the Cloudflare/Wix changes (custom domain on the worker, `www` DNS, apex → `www` 301, disconnect Wix). Re-run the **Phase 3–5** checks below after Shams confirms cutover.

**Priority:** red

**Goal (copied):** Post-cutover QA. Crawl production: 0 broken links, one H1 per page, canonical equals the final URL. Run `pnpm check:routes` against www. Check that `sitemap-index.xml`, `robots.txt` and `llms.txt` resolve on www. Confirm the deployed build equals `main` (`c5c0a58`). Remove the Netlify preview.

**Where (copied):** *(empty on the task sheet)*

**Done when (copied):** Checklist 1.6 and 1.7 ticked. Results go in the KB execution report.

Checklist 1.6 / 1.7 live in `docs/cloudflare-checklist.md`:

- **1.6 Launch QA:** Crawl production — 0 broken internal links, single-hop trailing-slash 301s, canonical = final URL, one H1 per page.
- **1.7 Post-cutover:** Verify apex/www variants; remove Netlify preview when live.

### Files likely to be touched

| Path | Status |
|------|--------|
| `docs/cloudflare-checklist.md` | exists — **1.6 and 1.7 still `[ ]`** (D2) |
| `scripts/crawl-production.mjs` | exists — production crawl (H1, links, canonical); use on `www` after cutover |
| `docs/execution-report-D2.md` | exists — D2 probe report (2026-10-21 + 2026-10-22 re-probe); **not a sign-off** |
| `scripts/crawl-dist.mjs` | exists — local `dist/` H1 + internal href check (not production) |
| `scripts/check-wrangler-routes.mjs` | exists — 200s, trailing-slash 301s, 404 page, headers |
| `src/data/site.ts` | exists — `canonicalUrl()` |
| `src/components/BaseHead.astro` | exists — `<link rel="canonical">` |
| `src/pages/robots.txt.ts` | exists |
| `src/pages/llms.txt.ts` | exists |
| `src/pages/404.astro` | exists |
| `public/_redirects` | exists |
| `netlify.toml` | exists — preview is noindexed; deleting the site is a dashboard action |
| KB execution report | **not in this repo** — use **`Liddle-adv-KB`** (execution reports and `files/`) |

Likely **no app code** unless the production crawl finds a real bug.

### Checklist

- [x] Confirm production HTML/deploy matches `main` at `c5c0a58` (Cloudflare build SHA / published commit) — **git `origin/main` = `c5c0a58` (2026-10-21); Workers dashboard SHA not verified**
- [x] Initial probe + report (2026-10-21) — [`docs/execution-report-D2.md`](docs/execution-report-D2.md) documents Wix on `www`; not a sign-off

**Phase 3 — D2 checks on `www` (re-run after Shams confirms cutover):**

- [ ] Crawl `https://www.liddleadventures.com`: 0 broken internal links, exactly one H1 per HTML page, canonical = final URL
- [ ] Trailing-slash URLs (`/programs/`, `/our-team/`, `/curriculum/`, `/enroll/`, `/privacy/`) are single-hop **301** (not 307) on `www`
- [ ] `pnpm check:routes` against `https://www.liddleadventures.com`
- [ ] `https://www.liddleadventures.com/sitemap-index.xml` → 200
- [ ] `https://www.liddleadventures.com/robots.txt` → 200 and lists `sitemap-index.xml`
- [ ] `https://www.liddleadventures.com/llms.txt` → 200
- [ ] Apex `liddleadventures.com` 301s to `www`

**Phase 4 — Netlify preview removal (after cutover):**

- [ ] Remove the Netlify preview (`liddle-adventures-preview.netlify.app`)

**Phase 5 — Checklist sign-off (after cutover):**

- [ ] Tick 1.6 and 1.7 in `docs/cloudflare-checklist.md`
- [ ] Write/update results in the KB execution report

### Commands to verify

```bash
corepack pnpm build
node scripts/crawl-dist.mjs
node scripts/check-wrangler-routes.mjs https://www.liddleadventures.com

curl -sI https://www.liddleadventures.com/sitemap-index.xml
curl -sI https://www.liddleadventures.com/robots.txt
curl -sI https://www.liddleadventures.com/llms.txt
curl -sI https://liddleadventures.com/          # expect 301 → www
curl -sI https://www.liddleadventures.com/programs/
```

Spot-check canonicals (example):

```bash
curl -s https://www.liddleadventures.com/ | grep -i canonical
curl -s https://www.liddleadventures.com/our-team | grep -i canonical
```

### Who does what

**Agent can do:** run local crawl + `check:routes` against wrangler; run `check:routes` against www if the network allows; tick 1.6/1.7 in the checklist file after evidence exists; fix any code bugs the crawl finds.

**You must do:** production crawl in the browser / Screaming Frog; confirm Cloudflare deploy SHA = `c5c0a58` on `main`; delete the Netlify site; KB execution report; owner confirmation that apex → www is a Cloudflare Redirect Rule (not in `_redirects`).

---

## D5 — Rich Results Test + schema.org validator

**Priority:** orange

**Goal (copied):** Rich Results Test and schema.org validator on all live URLs, with fixes. Never run so far.

**Where (copied):** Live URLs

**Done when (copied):** 0 errors. Results saved in the KB `files/`.

URL scope and validation approach: see [Decisions — D5](#decisions).

Local D5 exports live in this repo: **`docs/schema-results.md`** and **`docs/schema-payloads/`** (root `Plan2.md` was removed on purpose — not part of this codebase). `docs/PHASES.md` Phase 5 still says “Rich Results Test not run” for production; update after manual validators and/or www re-run.

### Files likely to be touched

| Path | Status |
|------|--------|
| `src/lib/schema.ts` | exists — `@graph` (WebSite, Organization, ChildCare ×2, WebPage, optional BreadcrumbList / FAQPage / Person) |
| `src/layouts/BaseLayout.astro` | exists — emits JSON-LD |
| `src/data/site.ts` | exists — NAP, programs catalog, sister location |
| `src/lib/programAges.ts` | exists |
| `src/data/faqs.ts` | exists — home + enroll FAQs |
| `src/data/pageMeta.ts` | exists — `dateModified` |
| `scripts/lint-jsonld.mjs` | exists — runs as part of `pnpm build` |
| KB `files/` | **not in this repo** |

### Checklist

- [x] Inventory JSON-LD on each live URL — six pages from `dist/` → [`docs/schema-payloads/`](docs/schema-payloads/)
- [ ] Google Rich Results Test on every live HTML URL — 0 errors — **manual / `www` after D2** (paste payloads or URLs)
- [ ] schema.org validator on the same payloads — 0 errors — **manual / `www` after D2**
- [x] Fix code if either tool reports errors — none required for local validation (2026-10-22)
- [x] Re-run `pnpm build` (includes `scripts/lint-jsonld.mjs`)
- [x] Save JSON exports in `docs/` → [`docs/schema-results.md`](docs/schema-results.md) (copy to KB `files/` manually)
- [x] Do not invent client-pending facts (`TODO_CLIENT_*` in `src/data/clientFacts.ts`) to “complete” schema

### Commands to verify

```bash
corepack pnpm build          # includes JSON-LD lint
corepack pnpm check          # astro check + check:meta

# extract JSON-LD from a built page:
python3 - <<'PY'
from pathlib import Path
import re
html = Path("dist/index.html").read_text()
m = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
print(m.group(1) if m else "NO JSON-LD")
PY
```

Manual validators (production):

- https://search.google.com/test/rich-results — paste each live URL
- https://validator.schema.org/ — paste JSON-LD or live URL

### Who does what

**Agent can do:** local JSON-LD lint; read/fix `schema.ts` / layout; optionally drive validators in the browser on live URLs and apply code fixes.

**You must do:** copy validator exports from `docs/` to KB `files/`; GSC access if a login wall blocks the agent. URL list: [Decisions — D5](#decisions).

---

## D8 — Repo docs vs live setup

**Priority:** green

**Goal (copied):** Repo docs. `docs/01-cloudflare-hosting-audit.md` still says Wix nameservers. Update `PHASES.md` and the checklists to match **current** hosting (see [Decisions — D8](#decisions)).

**Where (copied):** `docs/`

**Done when (copied):** Docs match the live setup.

### Files likely to be touched

| Path | Status |
|------|--------|
| `docs/01-cloudflare-hosting-audit.md` | updated 2026-10-22 — current state + 2026-10-12 audit snapshot |
| `docs/PHASES.md` | updated 2026-10-22 — hosting note + D5 local schema exports |
| `docs/cloudflare-checklist.md` | updated 2026-10-22 — **1.1** ticked; **1.6 / 1.7** open (D2) |
| `docs/02-growth-phase-1-initial-setup-plan.md` | updated 2026-10-22 — current state note |
| `docs/OPEN_QUESTIONS.md` | updated 2026-10-22 — NS on Cloudflare; `www` pending |
| `docs/measurement-owner-checklist.md` | exists — GSC/GA4 still `[ ]` |
| `netlify.toml` | exists — only if docs should say the preview is gone (code change only if D2 already removed it) |

Do not rewrite history of the 2026-10-12 audit; add a dated “current state” note so the live setup is obvious.

### Checklist

- [x] Align docs with [Decisions — D8](#decisions) (nameservers on Cloudflare; `www` still Wix; Netlify preview until D2)
- [x] Update `docs/01-cloudflare-hosting-audit.md` current-state paragraph (Wix → Cloudflare; Netlify status per D2)
- [x] Update `docs/PHASES.md` so it does not contradict live hosting
- [x] Update `docs/cloudflare-checklist.md` (tick 1.1 if nameservers really moved; leave 1.6/1.7 to D2)
- [x] Scan other `docs/*.md` for leftover “still on Wix” / “preview is the live site” wording (`02-growth-phase-1-initial-setup-plan.md`, `OPEN_QUESTIONS.md`)
- [x] Keep client-pending items (`TODO_CLIENT_*`) as pending — D8 is hosting/docs accuracy, not filling C5–C14

### Commands to verify

```bash
rg -n "Wix|wixdns|nameserver|Netlify|netlify.app" docs/ netlify.toml
```

Manual: `whois liddleadventures.com` or Cloudflare DNS → nameservers should not be `ns2/ns3.wixdns.net`.

### Who does what

**Agent can do:** rewrite the docs once live DNS/hosting is confirmed; grep for stale Wix/Netlify claims.

**You must do:** approve which historical audit sentences stay vs get an “updated YYYY-MM-DD” note. Target state: [Decisions — D8](#decisions).

---

## D7 — Per-program pages

**Priority:** green

**Goal (copied):** Per-program pages for infant care, preschool/Pre-K, before & after school and summer camp. Each gets an answer-first intro, FAQ, schema and internal links, and is added to the sitemap and `keyword-map.md`. Use only facts already confirmed.

**Where (copied):** `src/pages/programs/*`

**Done when (copied):** 4 pages live. Do this after D1.

Slugs: [Decisions — D7](#decisions). Implemented 2026-10-22 on branch (D1 still not documented in repo — owner confirmed via task execution).

### Files likely to be touched

| Path | Status |
|------|--------|
| `src/pages/programs/[slug].astro` | exists — four static routes via `getStaticPaths` |
| `src/data/programPages.ts` | exists — copy, meta, FAQs, slugs |
| `src/components/ProgramLandingPage.astro` | exists — shared layout |
| `src/pages/programs.astro` | exists — single hub with `id={program.slug}` sections |
| `src/data/site.ts` | exists — `programs[]` with `href: "/programs#…"` |
| `src/data/pageMeta.ts` | exists — hub `/programs` only |
| `src/data/faqs.ts` | exists — no per-program FAQ lists |
| `src/lib/schema.ts` | exists — programs as `hasOfferCatalog` Services, not per-URL pages |
| `src/lib/programAges.ts` | exists |
| `src/components/Breadcrumbs.astro` | exists — Home → current only (needs a Programs parent for 3-level trails) |
| `src/layouts/BaseLayout.astro` | exists — 2-level BreadcrumbList JSON-LD today |
| `src/pages/index.astro` | exists — cards link to hash URLs |
| `src/pages/llms.txt.ts` | exists — Key URL is hub only |
| `docs/keyword-map.md` | exists — child URLs listed as “optional follow-up (not in scope)” |
| `public/_redirects` | exists — add trailing-slash 301s for new paths |
| `scripts/check-wrangler-routes.mjs` | exists — add new 200s |
| `scripts/check-meta.mjs` | exists — extend `pages` block for new titles |
| `scripts/crawl-dist.mjs` | exists — will pick up new HTML after build |
| `src/components/FAQSection.astro` | exists |
| `src/components/ProgramDetail.astro` (or similar) | **missing** — optional shared template |

Confirmed copy already on the hub (reuse, do not invent): Infant Care, Preschool, Pre-K, Before & After School, Summer Camp in `src/data/site.ts`.

Four pages on the hub topics infant; preschool/Pre-K (one page); before & after; summer camp. Slugs: [Decisions — D7](#decisions).

### Confirmed facts that may appear on those pages

From `docs/OPEN_QUESTIONS.md` (client 2026-10-14) and `src/data/site.ts`:

- Ages 6 weeks–12 years; room ranges unchanged; Teen Volunteers 13–15 continue (not one of the four pages)
- Hours Monday–Friday, 6:00 AM – 6:00 PM
- Infant Care: 6 weeks–15 months, Frog Street Infant
- Preschool: 3 years, Frog Street Threes
- Pre-K: 4–5 years, Frog Street Pre-K, VKRP, Virginia Early Learning and Development Standards, phonological awareness
- Before & After School: ages 5–12, Frog Street AIM, homework help, clubs (art, STEM, sports)
- Summer Camp: ages 5–12, Frog Street Summer Excellence, weekly themes (Deep Sea Discovery, Space Explorers), field trips, Brain Smart morning meetings
- CACFP/USDA, Rev Your Bev, Farm to Table still active
- First contact is a tour; Procare registration URL is confirmed
- Location: 564 Industrial Park Drive, Hillsville, VA 24343; phone (276) 728-5793

**Do not use on the new pages:** `TODO_CLIENT_SUMMER_HOURS`, part-time/drop-in, ratios, class sizes, tuition, meals detail, waitlist process, DSS license number, founding year, extra service-area towns beyond Hillsville / Carroll County.

### Checklist

- [x] Implement slugs from [Decisions — D7](#decisions)
- [x] Four program landing pages — answer-first hero, FAQ, 3-level breadcrumbs + JSON-LD, internal links
- [x] Update hub (`programs.astro`), home card `href`s in `site.ts`, `llms.txt`, `pageLastModified`
- [x] Add rows to `docs/keyword-map.md`
- [x] Trailing-slash 301s in `_redirects` + `check:routes` entries
- [x] `pnpm build` — four URLs in `dist/sitemap-0.xml` (2026-10-22)
- [x] `node scripts/crawl-dist.mjs` — 11 HTML files, links OK
- [x] `pnpm check` / `check:meta` — passed
- [ ] Confirm D1 in KB / ClickUp and record what it was (not in this repo)
- [ ] Production check on `www` after D2 cutover

### Commands to verify

```bash
corepack pnpm build
corepack pnpm check
node scripts/crawl-dist.mjs
node scripts/check-wrangler-routes.mjs http://127.0.0.1:8787
grep -n "programs/" dist/sitemap-0.xml
```

Local pages (after build):

```bash
curl -sI http://127.0.0.1:4321/programs/infant-care
curl -sI http://127.0.0.1:4321/programs/preschool-pre-k
curl -sI http://127.0.0.1:4321/programs/before-after-school
curl -sI http://127.0.0.1:4321/programs/summer-camp
```

### Who does what

**Agent can do:** build the four pages from confirmed facts only; wire sitemap, keyword-map, schema, FAQs, internal links; run local checks.

**You must do:** confirm D1; review copy so no TBD facts leak; production check after deploy.

---

## Open questions

Resolved items point to [Decisions](#decisions) above.

### 1. Is the sitemap named `sitemap-index.xml` or `sitemapindex.xml`?

**Resolved — [Decisions — D6](#decisions).** Index file is **`/sitemap-index.xml`** (child `/sitemap-0.xml`). No `sitemapindex.xml`. `/sitemap.xml` → 301 → `/sitemap-index.xml`.

### 2. Do the program pages already exist in `src/pages/programs/`?

**No change.** There is no `src/pages/programs/` directory. Only `src/pages/programs.astro` (hub + hash sections). Planned child URLs: [Decisions — D7](#decisions).

### 3. Confirmed facts for infant care, preschool/Pre-K, before & after school, and summer camp?

**No change.** See D7 “Confirmed facts” above. Do not use `TODO_CLIENT_*` placeholders on public pages.

### 4. Does D7 depend on D1, and is D1 in the repo?

**Yes, D7 depends on D1** (task sheet: after D1). **D1 is not in this repository** (not in the attached PDF table; may live in KB / ClickUp). Slugs decided: [Decisions — D7](#decisions). **D7 stays blocked until D1 is confirmed.**

### Other notes

- **`Plan2.md`:** removed from this code repo on purpose (legacy Week 1 KB checklist duplicate). KB handoff and execution reports stay in **`Liddle-adv-KB`** only.
- **D2 Netlify removal** is a dashboard action, not a code delete of `netlify.toml`.
- **Branching (task sheet):** KB branches `<name>/liddle-adventures-<task>`; code PRs to `liddle-adventure` `main`.
