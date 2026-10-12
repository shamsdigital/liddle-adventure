# Execution report — LA Week 1 Task #1

**Filename note:** The PDF asks for `execution_report-to-shams-todays date.md`. The task message asks for `execution_report-to-shams.md`. This file is `execution_report-to-shams-2026-10-12.md`. The same text is also in `execution_report-to-shams.md`.

**Branch:** `rupesh` (local). GitHub `rupesh` is still the starting commit `038e922`.  
**Date:** 2026-10-12  
**Push:** failed on 2026-10-12. Local commit `08e9f86` is on `rupesh`. HTTPS push: `could not read Username for 'https://github.com': Device not configured` (`gh auth status` reports not logged in). SSH push: `Permission denied (publickey)`. Remote `rupesh` is still `038e922`. The KB repo was not updated.  
**Time spent:** earlier phase commits plus this follow-up. PDF estimate was 2h.

## 1. Summary

Phases 0–8 are implemented on local `rupesh`: technical SEO (URL renames pending C3), self-hosted fonts, AVIF/WebP images, accessibility, on-page scaffolds, `@graph` JSON-LD, `robots.txt` / `llms.txt`, analytics scaffolding, and owner checklists. The latest build, JSON-LD lint, meta check, dist TODO scan, and link crawl pass.

Mobile Lighthouse (3-run median, local preview) now meets Perf ≥ 95 on every page. Homepage LCP median is **2.41s** and team LCP median is **2.03s**, both above the 2.0s target. Programs, curriculum, and enroll are under 2.0s.

The follow-up is committed locally as `08e9f86`. That commit and the 11 phase commits before it are not on GitHub.

## 2. Phase table

| Phase | Status | Notes |
|-------|--------|-------|
| 0 | Done | Baseline build and Lighthouse. Commit `958279b` is local only. |
| 1 | Done / Partial | URL renames in `2851bff`, **PENDING C3**. Unused team photos listed, not deleted (C7). |
| 2 | Done / Partial | Fonts, images, LHCI. Follow-up adds AVIF and inlined CSS. Home LCP still above 2.0s. |
| 3 | Done | Carousel, skip link, contrast ratios recorded, focus ring contrast fixed. |
| 4 | Done / Partial | FAQ, at-a-glance, trust scaffold. `/programs/<slug>` not built. |
| 5 | Done / Partial | `@graph` plus Person images. Rich Results Test not run. |
| 6 | Done | llms.txt, last updated, AI prompt baseline with blank results. |
| 7 | Done | Analytics events including directions and social. IDs are env-only. |
| 8 | Handed to client | Cloudflare and GBP checklists only. |
| 9 | Partial | Verification and this report are done. Push was not done. |

## 3. PDF step coverage (1.1–9.7)

| Step | Status |
|------|--------|
| 1.1–1.7 | Handed to client — `docs/cloudflare-checklist.md` |
| 2.1 | Done in code — isolated commit; **PENDING C3 approval** |
| 2.2–2.8 | Done |
| 2.9 | Partial — hash-verified dupes removed; unused team photos listed (C7) |
| 3.1–3.7 | Done. `/_astro` cache headers in `public/_headers`. CSS inlined on the latest build. |
| 3.8 | Done — `lighthouserc.json` asserts mobile budgets against local preview |
| 3.9 | Handed to client — Cloudflare Web Analytics RUM in the checklist |
| 4.1–4.5 | Done |
| 5.1–5.8 | Partial — keyword map and content scaffold; optional `/programs/<slug>` not built |
| 6.1–6.7 | Done in code — build-time JSON-LD lint passed. Schema.org / Rich Results validators not run. |
| 7.1–7.7 | Handed to client — `docs/gbp-local-seo-checklist.md` |
| 8.1–8.5 | Done |
| 8.7 | Handed to client — prompt table only; result cells left blank |
| 9.1 | Done — `Analytics.astro`, `.env.example` |
| 9.2–9.4, 9.7 | Handed to client — `docs/measurement-owner-checklist.md` |
| 9.5–9.6 | Done — event attributes and `docs/utm-conventions.md` |

## 4. Lighthouse

**Method:** Lighthouse CLI 12.8.2, headless Chrome, mobile, local `npm run preview` at `http://127.0.0.1:4321`. Final numbers are the **median of 3 runs** per page (`docs/lighthouse/final-summary.json`, raw runs in `docs/lighthouse/final-runs/`). Baseline home median is in `docs/lighthouse/baseline.json`.

| Page | Perf | A11y | BP | SEO | LCP (ms) | CLS | TBT (ms) | SI (ms) |
|------|------|------|----|-----|----------|-----|----------|---------|
| Home (baseline median) | 78 | 94 | 100 | 100 | 5707 | 0.042 | 0 | 1718 |
| Home (final median) | 98 | 100 | 100 | 100 | 2406 | ~0 | 0 | 1056 |
| Programs | 100 | 100 | 100 | 100 | 1803 | 0 | 0 | 1053 |
| Curriculum | 100 | 100 | 100 | 100 | 1728 | 0 | 0 | 1053 |
| Enroll | 100 | 100 | 100 | 100 | 1729 | 0 | 0 | 1054 |
| Team | 99 | 100 | 100 | 100 | 2030 | 0 | 0 | 1055 |

**INP:** NOT MEASURED (field / CrUX only).

**Targets:** Perf, A11y, BP, SEO, CLS, TBT, and SI meet the lab targets on these runs. Home LCP (2.41s) and team LCP (2.03s) are above 2.0s.

## 5. Files changed / commits

Local commits, not on `origin/rupesh`:

| Hash | Message |
|------|---------|
| `958279b` | phase-0: recon, docs scaffold, baseline build |
| `2851bff` | phase-1: URL renames (PENDING C3 approval) |
| `916a1a7` | phase-1: technical SEO foundation |
| `3bc5118` | phase-2: fonts, optimized images, lighthouse CI |
| `c3f826a` | phase-3: carousel a11y, skip link, contrast, external links |
| `63d1255` | phase-4: keyword map, FAQ, at-a-glance, meta checks |
| `a410b74` | phase-5: @graph JSON-LD and build-time lint |
| `2036d93` | phase-6: GEO freshness and AI prompt baseline doc |
| `188e5fb` | phase-7: env-driven analytics scaffolding |
| `5d23d5b` | phase-8: cloudflare and GBP owner checklists |
| `6a1b907` | phase-9: final verification and execution report |
| `08e9f86` | phase-9: record 3-run Lighthouse medians and close remaining gaps |

`08e9f86` commits the follow-up: AVIF `<Picture>`, inlined CSS, mobile Lighthouse CI settings, focus-ring contrast, decorative logo alt, Person `image` URLs, `click_directions` / `click_social`, 3-run Lighthouse files, this report, and `docs/PHASES.md`.

## 6. Open questions / missing client info

Merged from `docs/OPEN_QUESTIONS.md`.

| ID | Question | Placeholder | Client |
|----|----------|-------------|--------|
| OQ-C1 | Registrar / Cloudflare ownership | — | C1 |
| OQ-C2 | DNS dependencies (email) | — | C2 |
| OQ-C3 | Approve URL renames | — | C3 |
| OQ-C4 | Official hours and holidays (code keeps Mon–Fri 06:00–18:00, marked unconfirmed) | — | C4 |
| OQ-C5 | DSS license and founding year | `TODO_CLIENT_LICENSE_NUMBER`, `TODO_CLIENT_FOUNDING_YEAR` | C5 |
| OQ-C6 | Ratios, tuition, subsidy, meals, waitlist | `TODO_CLIENT_RATIOS` and related placeholders in `src/data/clientFacts.ts` | C6 |
| OQ-C7 | Staff photos / consent. Unused photos not deleted: courtney-hodges, elizabeth-oakes, jennifer-akers, morgan-stoneman, reanna-hill, scarlett-wesbrock | — | C7 |
| OQ-C8 | Vector logo | `TODO_CLIENT_VECTOR_LOGO` | C8 |
| OQ-C9 | GBP CID vs the share link. `sameAs` uses the existing Maps CID and was not re-verified | — | C9 |
| OQ-C10 | Directory logins | — | C10 |
| OQ-C11 | Testimonials | `TODO_CLIENT_TESTIMONIALS` | C11 |
| OQ-C12 | AI training bot policy (robots currently allow training crawlers) | `TODO_CLIENT_AI_TRAINING_POLICY` | C12 |
| OQ-C13 | Service area | `TODO_CLIENT_SERVICE_AREA` | C13 |
| OQ-C14 | GA4 / GSC / Bing IDs | `PUBLIC_*` env vars | C14 |
| OQ-GEO | Lat/lng | `TODO_CLIENT_GEO_LAT`, `TODO_CLIENT_GEO_LNG` | — |
| OQ-GBP-REV | Review URL / QR | `TODO_CLIENT_GBP_REVIEW_URL` | — |
| OQ-UMAMI | Keep or remove legacy Umami | `TODO_CLIENT_UMAMI_DECISION` | — |

## 7. Handed to client/owner

- Cloudflare cutover and crawler settings — `docs/cloudflare-checklist.md`
- GBP and listings — `docs/gbp-local-seo-checklist.md`
- GSC / GA4 / Bing — `docs/measurement-owner-checklist.md`
- AI prompt baseline (fill the result cells manually) — `docs/ai-prompt-baseline.md`

## 8. Risks / approvals

- **C3:** URL renames are in `2851bff` so they can be reverted on their own.
- **C12:** Training crawlers are allowed in `robots.txt` until the owner decides.
- **C7:** Unused team images were not deleted. Byte-identical duplicates and `scarlett-wesbrockk.jpg` were removed.
- **C4:** Hours in copy, FAQ, and schema are the existing Mon–Fri 06:00–18:00 and are marked unconfirmed.
- **LCP:** Home and team lab LCP are still above 2.0s.
- **Push:** GitHub rejected the push. HTTPS needs a login; SSH has no key. Remote `rupesh` is still `038e922`.

## 9. How to verify

```bash
git checkout rupesh
npx pnpm@10.4.1 install --frozen-lockfile
npm run build
npm run check
node scripts/list-todos.mjs
node scripts/crawl-dist.mjs
npm run preview
# Lighthouse mobile against http://127.0.0.1:4321/
```

Remote branch URL (still the starting commit until a push): https://github.com/shamsdigital/liddle-adventure/tree/rupesh

## 10. Exit criteria (honest)

- [x] Build green; JSON-LD lint green; no `TODO_CLIENT_` in `dist/` HTML, XML, or txt
- [x] `robots.txt`, `llms.txt`, and sitemap in `dist/`
- [x] Analytics markup absent when env vars are unset
- [x] Lighthouse Perf ≥ 95 on the measured pages (home median 98)
- [ ] LCP < 2.0s on every page — home 2.41s, team 2.03s
- [ ] GBP / listings live — owner
- [ ] Rich Results Test — not run
- [ ] Report and phases pushed to `Liddle-adv-KB`, code pushed to `rupesh` — push failed (HTTPS: no GitHub username; SSH: publickey denied)

## Links

These KB links are the intended paths. They are **not live** until someone pushes.

- Code (local commits, remote not updated): https://github.com/shamsdigital/liddle-adventure/tree/rupesh
- Report (after a future push to the KB default branch): `https://github.com/shamsdigital/Liddle-adv-KB/blob/<default-branch>/week-1/task-1/execution_report-to-shams-2026-10-12.md`
- Phases (after a future push): `https://github.com/shamsdigital/Liddle-adv-KB/blob/<default-branch>/week-1/task-1/LA_Week1_Task1_phases.md`
