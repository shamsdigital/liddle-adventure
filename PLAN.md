# Liddle Adventures — tasks D6, D2, D5, D8, D7

**Do not start implementation until this plan is confirmed.**

Source: *Liddle Adv. Task: 21-10-26* (PDF). Codebase: branch `Rupesh-21-10-26` at `c5c0a58`.

Work order: **D6 → D2 (BLOCKED) → D5 → D8 → D7**. D7 is blocked on D1 (see Open questions).

Goal and “Done when” text below is copied from the task sheet. “Where” is copied too.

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
| `scripts/check-wrangler-routes.mjs` | exists — asserts `/sitemap-index.xml` → 200; does not check `/sitemap.xml` |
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

Note: “Both URLs return 200” conflicts with a 301 from `/sitemap.xml`. Direct `/sitemap.xml` would be 301; follow-redirects would be 200 on `/sitemap-index.xml`. Confirm expected status before coding (Open questions).

### Checklist

- [x] Add `/sitemap.xml /sitemap-index.xml 301` to `public/_redirects`
- [ ] Extend `scripts/check-wrangler-routes.mjs` to assert `/sitemap.xml` redirects (status TBD: 301 vs 200-after-follow)
- [x] `pnpm build` and confirm `dist/sitemap-index.xml` + `dist/sitemap-0.xml` exist
- [x] Local wrangler: `/sitemap-index.xml` → 200, `/sitemap.xml` → 301 → `/sitemap-index.xml`
- [ ] Re-measure **production** mobile LCP for `/` and `/our-team` (3-run median). Preview baselines: home 2.27 s, team 2.04 s; target 2.0 s — **waiting on D2** (`www` cutover; Shams handling Cloudflare/Wix)
- [ ] If production LCP is still over 2.0 s, either a small code fix (preload / hero) or record the measured numbers and stop for a decision — do not start a large perf rewrite unasked — **waiting on D2**
- [ ] Record LCP numbers (local + production) for the KB execution report — **waiting on D2**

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
| `docs/cloudflare-checklist.md` | exists — 1.6 and 1.7 still `[ ]` |
| `scripts/crawl-dist.mjs` | exists — local `dist/` H1 + internal href check (not production) |
| `scripts/check-wrangler-routes.mjs` | exists — 200s, trailing-slash 301s, 404 page, headers |
| `src/data/site.ts` | exists — `canonicalUrl()` |
| `src/components/BaseHead.astro` | exists — `<link rel="canonical">` |
| `src/pages/robots.txt.ts` | exists |
| `src/pages/llms.txt.ts` | exists |
| `src/pages/404.astro` | exists |
| `public/_redirects` | exists |
| `netlify.toml` | exists — preview is noindexed; deleting the site is a dashboard action |
| KB execution report | **not in this repo** — reports live in `Liddle-adv-KB` (`Plan2.md`) |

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

Live HTML URLs today (from the built sitemap): `/`, `/programs`, `/curriculum`, `/enroll`, `/our-team`, `/privacy`.

`docs/PHASES.md` Phase 5 still says “Rich Results Test not run”. `Plan2.md` Task 2 marks it done. **Treat as not done**, per this task sheet.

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

- [ ] Inventory JSON-LD on each live URL (`view-source` or `curl` + extract `<script type="application/ld+json">`)
- [ ] Google Rich Results Test on every live HTML URL — 0 errors (warnings documented, not ignored if they fail the “0 errors” bar)
- [ ] schema.org validator on the same payloads — 0 errors
- [ ] Fix code if either tool reports errors (typical: missing required properties, invalid types, TODO values leaking)
- [ ] Re-run `pnpm build` (includes `scripts/lint-jsonld.mjs`)
- [ ] Save screenshots / JSON exports in KB `files/`
- [ ] Do not invent client-pending facts (`TODO_CLIENT_*` in `src/data/clientFacts.ts`) to “complete” schema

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

**You must do:** confirm which URLs count as “all live URLs” (include `/privacy`?); save validator results in KB `files/` (this repo has no `files/` directory); GSC access if a login wall blocks the agent.

---

## D8 — Repo docs vs live setup

**Priority:** green

**Goal (copied):** Repo docs. `docs/01-cloudflare-hosting-audit.md` still says Wix nameservers (they are on Cloudflare now). Update `PHASES.md` and the checklists to match.

**Where (copied):** `docs/`

**Done when (copied):** Docs match the live setup.

### Files likely to be touched

| Path | Status |
|------|--------|
| `docs/01-cloudflare-hosting-audit.md` | exists — line 5 still: DNS on **Wix** nameservers (`ns2/ns3.wixdns.net`); Netlify preview described as current |
| `docs/PHASES.md` | exists — Week 1 phase log; home/team LCP still above 2.0 s locally; Rich Results “not run” |
| `docs/cloudflare-checklist.md` | exists — 1.1–1.7 all still `[ ]`, including “Point nameservers to Cloudflare” |
| `docs/02-growth-phase-1-initial-setup-plan.md` | exists — C1 still “move nameservers off Wix” |
| `docs/OPEN_QUESTIONS.md` | exists — C1 answered as Wix/domain access shared; DNS cutover not marked done |
| `docs/measurement-owner-checklist.md` | exists — GSC/GA4 still `[ ]` |
| `netlify.toml` | exists — only if docs should say the preview is gone (code change only if D2 already removed it) |

Do not rewrite history of the 2026-10-12 audit; add a dated “current state” note so the live setup is obvious.

### Checklist

- [ ] Confirm live DNS nameservers are Cloudflare (whois / Cloudflare dashboard) — **required before rewriting**
- [ ] Update `docs/01-cloudflare-hosting-audit.md` current-state paragraph (Wix → Cloudflare; Netlify status per D2)
- [ ] Update `docs/PHASES.md` so it does not contradict live hosting
- [ ] Update `docs/cloudflare-checklist.md` (tick 1.1 if nameservers really moved; leave 1.6/1.7 to D2)
- [ ] Scan other `docs/*.md` for leftover “still on Wix” / “preview is the live site” wording (`02-growth-phase-1-initial-setup-plan.md`, `OPEN_QUESTIONS.md`)
- [ ] Keep client-pending items (`TODO_CLIENT_*`) as pending — D8 is hosting/docs accuracy, not filling C5–C14

### Commands to verify

```bash
rg -n "Wix|wixdns|nameserver|Netlify|netlify.app" docs/ Plan2.md netlify.toml
```

Manual: `whois liddleadventures.com` or Cloudflare DNS → nameservers should not be `ns2/ns3.wixdns.net`.

### Who does what

**Agent can do:** rewrite the docs once live DNS/hosting is confirmed; grep for stale Wix/Netlify claims.

**You must do:** confirm nameservers and whether Netlify still exists (D2); approve which historical audit sentences stay vs get a “updated 2026-10-21” note.

---

## D7 — Per-program pages (blocked on D1)

**Priority:** green

**Goal (copied):** Per-program pages for infant care, preschool/Pre-K, before & after school and summer camp. Each gets an answer-first intro, FAQ, schema and internal links, and is added to the sitemap and `keyword-map.md`. Use only facts already confirmed.

**Where (copied):** `src/pages/programs/*`

**Done when (copied):** 4 pages live. Do this after D1.

**Do not start D7 until D1 is identified and marked done.** D1 is not in this repo or in the attached task table (Open questions).

### Files likely to be touched

| Path | Status |
|------|--------|
| `src/pages/programs/` | **missing** — no directory; no child routes |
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

Four pages (task count) vs seven rooms on the hub: the four named topics are infant; preschool/Pre-K; before & after; summer camp. Slug spelling is an open question (`infant` vs `infant-care`, combined preschool/Pre-K vs two URLs).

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

### Checklist (after D1 is done)

- [ ] Confirm D1 is complete and record what it was
- [ ] Confirm the four slugs/URLs
- [ ] Add four pages under `src/pages/programs/` with answer-first intro, FAQ, schema, internal links
- [ ] Update hub, home cards, `llms.txt`, breadcrumbs, `pages` meta, `pageLastModified`
- [ ] Add rows to `docs/keyword-map.md`
- [ ] Trailing-slash 301s + `check:routes` entries
- [ ] `pnpm build` — new URLs in `dist/sitemap-0.xml`
- [ ] `node scripts/crawl-dist.mjs` — one H1, internal links resolve
- [ ] `pnpm check` / `check:meta` — title ≤ 60, description ≤ 155

### Commands to verify

```bash
corepack pnpm build
corepack pnpm check
node scripts/crawl-dist.mjs
node scripts/check-wrangler-routes.mjs http://127.0.0.1:8787
grep -n "programs/" dist/sitemap-0.xml
```

Local pages (slugs TBD):

```bash
curl -sI http://127.0.0.1:4321/programs/infant-care
curl -sI http://127.0.0.1:4321/programs/preschool
curl -sI http://127.0.0.1:4321/programs/before-after-school
curl -sI http://127.0.0.1:4321/programs/summer-camp
```

### Who does what

**Agent can do:** build the four pages from confirmed facts only; wire sitemap, keyword-map, schema, FAQs, internal links; run local checks.

**You must do:** unblock D1; choose slugs (especially preschool vs Pre-K as one page or two); review copy so no TBD facts leak; production check after deploy.

---

## Open questions

### 1. Is the sitemap named `sitemap-index.xml` or `sitemapindex.xml`?

**`sitemap-index.xml`.** That is what this repo generates and what D2 and D6 both name.

`sitemapindex.xml` (no hyphen) does not exist and is not referenced. Child file: `sitemap-0.xml`.

D2 and D6 do **not** disagree on the index filename. D6 additionally wants **`/sitemap.xml`** (no “index”) to redirect to **`/sitemap-index.xml`**, because `/sitemap.xml` 404s today.

Related: D6 “Done when: Both URLs return 200” vs a 301. Should `/sitemap.xml` be 301, or 200 after following redirects?

### 2. Do the program pages already exist in `src/pages/programs/`?

**No.** There is no `src/pages/programs/` directory. Only `src/pages/programs.astro` (hub + hash sections). Child URLs are documented as follow-up / out of scope in `docs/keyword-map.md`, `docs/PHASES.md`, and `Plan2.md`.

### 3. Confirmed facts for infant care, preschool/Pre-K, before & after school, and summer camp?

See D7 “Confirmed facts” above. Short version: all four programs exist in hub copy with ages and Frog Street curricula; hours Mon–Fri 06:00–18:00; summer **camp hours are TBD** (`TODO_CLIENT_SUMMER_HOURS`); ratios/tuition/meals/waitlist are TBD. Keyword-map today targets the hub only (`infant care Hillsville`, `preschool Carroll County VA`).

### 4. Does D7 depend on D1, and is D1 in the repo?

**Yes, D7 depends on D1** — task sheet Done when: “4 pages live. Do this after D1.”

**D1 is not in this repository** (no D1–D8 IDs in docs or code). It is also **not in the attached PDF table** (only D2, D5, D6, D7, D8). The PDF footer says “I’d start with D1, D2 and D3” — those live in the KB / ClickUp, not here.

**D7 stays blocked** until you say what D1 is and that it is done.

### Other blockers found while exploring

- **Four pages vs two rooms:** “preschool/Pre-K” is one task line but two programs in `src/data/site.ts` (Preschool 3 years vs Pre-K 4–5). Combined URL or two URLs? Task says **4 pages**, so likely one combined page plus infant, before & after, summer.
- **Slugs:** growth plan suggests `/programs/infant-care`, `/programs/pre-k`, `/programs/before-after-school`, `/programs/summer-camp`. Code slugs are `infant`, `prek`, `before-after`, `summer`.
- **D5 result location:** KB `files/` is not in this git repo (`Plan2.md`: reports live only in `Liddle-adv-KB`).
- **D2 Netlify removal** is a dashboard action, not a code delete of `netlify.toml`.
- **D8** must not claim Cloudflare DNS until whois/dashboard confirms it; the audit file is still written as if Wix is current.
- **Branching (task sheet, not for this repo’s code work):** each developer branches from latest KB `main` as `<name>/liddle-adventures-<task>` for the report; code PRs go to `liddle-adventure` `main`. This file is only the code-repo plan.

---

Confirm this PLAN.md before any D6–D7 implementation.
