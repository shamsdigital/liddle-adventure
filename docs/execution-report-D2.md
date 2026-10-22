# D2 — Post-cutover QA execution report

**Date:** 2026-10-21 (UTC)  
**Target host (task sheet):** `https://www.liddleadventures.com`  
**Branch under test (git):** `origin/main` → `c5c0a58`  
**Agent:** automated checks (no fixes applied)

## Summary

| Area | Result |
|------|--------|
| `www` — Astro redesign live | **FAIL** — `www` still serves **Wix** (`x-wix-request-id`); main HTML and assets return **404** |
| `www` — `pnpm check:routes` | **FAIL** — all primary routes 404 |
| Apex — Astro on Cloudflare | **PASS** route script; crawl finds **canonical ≠ final URL** (pages served on apex, canonicals point to `www`) |
| Git `main` vs `c5c0a58` | **PASS** — match |
| Netlify preview removed | **FAIL** — preview still **200** |
| Apex → www redirect | **FAIL** — apex returns **200**, not 301 to `www` |

Re-run D2 on **`www`** after DNS cutover (Wix off `www`, Workers on `www`, apex → www 301).

---

## 1. Git: `main` vs expected deploy `c5c0a58`

| Check | Result | Detail |
|-------|--------|--------|
| `git rev-parse --short main` | **PASS** | `c5c0a58` |
| `git rev-parse --short origin/main` | **PASS** | `c5c0a58` |
| Matches task expected SHA | **PASS** | `c5c0a58` = `c5c0a58` |
| Cloudflare Workers build SHA (dashboard) | **N/A** | Not available from CLI; confirm in Workers Builds UI |

Note: local branch `Rupesh-21-10-26` is at `a6daa80` (D6 redirect); **`origin/main` is still `c5c0a58`**. Production apex behavior matches the Astro stack (robots, sitemap-index, security headers) but **`/sitemap.xml` → 404** on apex (D6 not on `main` yet).

---

## 2. `pnpm check:routes` — `https://www.liddleadventures.com`

Command:

```bash
corepack pnpm check:routes https://www.liddleadventures.com
```

Exit code: **1**

```
FAIL  / → 200 — status 404
FAIL  /programs → 200 — status 404
FAIL  /curriculum → 200 — status 404
FAIL  /enroll → 200 — status 404
FAIL  /our-team → 200 — status 404
FAIL  /robots.txt → 200 — status 404
FAIL  /llms.txt → 200 — status 404
FAIL  /sitemap-index.xml → 200 — status 404
FAIL  /our-team/ → 301 (not 307) — status 404 location (none)
FAIL  /programs/ → 301 (not 307) — status 404 location (none)
FAIL  /curriculum/ → 301 (not 307) — status 404 location (none)
FAIL  /enroll/ → 301 (not 307) — status 404 location (none)
FAIL  /general-6 → 404 custom page — status 404
FAIL  /nope → 404 custom page — status 404
PASS  /_headers → 404 — status 404
PASS  /.assetsignore → 404 — status 404
FAIL  Security headers on / — HSTS=yes XFO=no XCTO=nosniff
FAIL  /_astro/* immutable — no /_astro asset found in HTML

Wrote docs/lighthouse/route-checks.json (FAILED)
```

Sample response header on `www` (Wix):

- `server: cloudflare`
- `x-wix-request-id: …`

---

## 3. curl — `www` (task-required URLs)

| Check | Expected | Result | HTTP | Notes |
|-------|----------|--------|------|-------|
| `https://www.liddleadventures.com/sitemap-index.xml` | 200 | **FAIL** | 404 | Wix HTML 404 |
| `https://www.liddleadventures.com/robots.txt` | 200 | **FAIL** | 404 | No body; no `Sitemap:` line |
| `https://www.liddleadventures.com/llms.txt` | 200 | **FAIL** | 404 | |
| `robots.txt` lists `sitemap-index.xml` | present | **FAIL** | — | Not reachable on `www` |

---

## 4. Production crawl — `scripts/crawl-production.mjs`

New script: [`scripts/crawl-production.mjs`](../scripts/crawl-production.mjs)

### 4a. `https://www.liddleadventures.com` (task host)

```bash
node scripts/crawl-production.mjs https://www.liddleadventures.com
```

Exit code: **1**

| Metric | Count |
|--------|-------|
| Pages visited | 6 (seed paths) |
| Broken internal links | 0 |
| H1 ≠ 1 | 0 |
| Canonical ≠ final URL | 0 |
| **Fetch errors (non-200 HTML)** | **6** |

**Failures (could not analyze HTML):**

- `/` — HTTP 404
- `/programs` — HTTP 404
- `/curriculum` — HTTP 404
- `/enroll` — HTTP 404
- `/our-team` — HTTP 404
- `/privacy` — HTTP 404

### 4b. `https://liddleadventures.com` (reference — live Astro on apex)

```bash
node scripts/crawl-production.mjs https://liddleadventures.com
```

Exit code: **1** (canonical mismatches only)

| Metric | Count |
|--------|-------|
| Pages visited | 6 |
| Broken internal links | 0 |
| H1 ≠ 1 | 0 |
| **Canonical ≠ final URL** | **6** |

**Canonical failures (apex host, `www` in `<link rel="canonical">`):**

| Path | Final URL after redirects | Canonical in HTML |
|------|-------------------------|-------------------|
| `/` | `https://liddleadventures.com/` | `https://www.liddleadventures.com/` |
| `/programs` | `https://liddleadventures.com/programs` | `https://www.liddleadventures.com/programs` |
| `/curriculum` | `https://liddleadventures.com/curriculum` | `https://www.liddleadventures.com/curriculum` |
| `/enroll` | `https://liddleadventures.com/enroll` | `https://www.liddleadventures.com/enroll` |
| `/our-team` | `https://liddleadventures.com/our-team` | `https://www.liddleadventures.com/our-team` |
| `/privacy` | `https://liddleadventures.com/privacy` | `https://www.liddleadventures.com/privacy` |

Expected after cutover: user agent hits **`www`**, canonical equals final URL. Today apex serves the site while canonicals already assume `www`.

---

## 5. Additional D2 checks

| Check | Result | Detail |
|-------|--------|--------|
| Trailing-slash 301 on `www` (`/programs/`, etc.) | **FAIL** | 404, not 301 |
| Trailing-slash 301 on apex | **PASS** | e.g. `/programs/` → 301 `/programs` (via `check:routes` on apex) |
| Apex `https://liddleadventures.com/` → www | **FAIL** | **200** on apex (no 301 to `www`) |
| `www` homepage | **FAIL** | **404** (Wix) |
| Netlify preview removed | **FAIL** | `https://liddle-adventures-preview.netlify.app/` → **200** (Netlify) |
| `check:routes` on apex (informational) | **FAIL** | All checks pass except **`/sitemap.xml` → 404** (D6 redirect not on live deploy); see §9 |
| `/sitemap.xml` on apex | **FAIL** | **404** (D6 redirect not on `main`/deploy yet) |

---

## 6. Master pass/fail table (D2 scope)

| # | Check | Pass/Fail |
|---|--------|-----------|
| 1 | `origin/main` SHA = `c5c0a58` | **PASS** |
| 2 | Production on `www` serves Astro (not Wix) | **FAIL** |
| 3 | `pnpm check:routes` on `www` | **FAIL** |
| 4 | `sitemap-index.xml` on `www` → 200 | **FAIL** |
| 5 | `robots.txt` on `www` → 200 | **FAIL** |
| 6 | `llms.txt` on `www` → 200 | **FAIL** |
| 7 | `robots.txt` references `sitemap-index.xml` on `www` | **FAIL** |
| 8 | Crawl `www`: 0 broken internal links | **FAIL** (no HTML; all seed URLs 404) |
| 9 | Crawl `www`: exactly one H1 per page | **FAIL** (not testable on `www`) |
| 10 | Crawl `www`: canonical = final URL | **FAIL** (not testable on `www`) |
| 11 | Trailing-slash 301s on `www` | **FAIL** |
| 12 | Apex → `www` 301 | **FAIL** |
| 13 | Netlify preview removed | **FAIL** |
| 14 | Cloudflare dashboard build = `c5c0a58` | **N/A** (manual) |
| 15 | Checklist 1.6 / 1.7 signed off | **FAIL** (blocked by rows 2–13) |

---

## 7. Failures to fix (later — out of scope for this run)

1. **DNS / hosting:** Point **`www.liddleadventures.com`** at Cloudflare Workers static assets; disconnect Wix on `www`.
2. **Redirect rule:** Apex → `https://www.liddleadventures.com/${path}` (301), as in hosting audit.
3. **Re-verify** canonical = final URL on **`www`** after cutover (apex-only serving causes mismatch today).
4. **Delete** Netlify preview site when `www` QA passes.
5. **Deploy** D6 `/sitemap.xml` redirect when merging to `main` (optional for D2 pass on apex).
6. **Re-run** this report’s commands on `www` after cutover.

---

## 8. KB copy

Task sheet also asks for results in the KB execution report. Copy this file (or a summary table) into `Liddle-adv-KB` when the owner workflow requires it.

---

## 9. Re-probe (2026-10-22)

| Check | Result |
|-------|--------|
| `www` `/` | **404** (unchanged) |
| Apex `/` | **200** (Astro on Cloudflare) |
| `pnpm check:routes` on `www` | **FAIL** — all routes 404 |
| `pnpm check:routes` on apex | **FAIL** — only `/sitemap.xml` → **404** (D6 redirect on branch, not on live `main` deploy); other checks pass |
| Apex → `www` 301 | **FAIL** — apex still **200** |
| Netlify preview | **FAIL** — still **200** |
| `scripts/crawl-production.mjs` on apex | **FAIL** canonical QA — 0 broken internal links; canonicals still point at `www` while served on apex |

**D2 remains BLOCKED** until Shams completes `www` cutover, apex → `www` redirect, and Netlify removal.
