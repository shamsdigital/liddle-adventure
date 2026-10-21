# D5 — Schema validation (local `dist/` build)

**Date:** 2026-10-22  
**Scope:** Six live URLs from [PLAN.md Decisions — D5](../PLAN.md#decisions) (not fetched from `www`; Wix still serves production HTML).  
**Build:** `corepack pnpm build` (includes `scripts/lint-jsonld.mjs` — passed).  
**Payloads:** Paste-ready JSON in [`docs/schema-payloads/`](schema-payloads/).

| URL | `dist/` file | Payload |
| --- | --- | --- |
| `/` | `dist/index.html` | [`home.json`](schema-payloads/home.json) |
| `/programs` | `dist/programs/index.html` | [`programs.json`](schema-payloads/programs.json) |
| `/curriculum` | `dist/curriculum/index.html` | [`curriculum.json`](schema-payloads/curriculum.json) |
| `/enroll` | `dist/enroll/index.html` | [`enroll.json`](schema-payloads/enroll.json) |
| `/our-team` | `dist/our-team/index.html` | [`our-team.json`](schema-payloads/our-team.json) |
| `/privacy` | `dist/privacy/index.html` | [`privacy.json`](schema-payloads/privacy.json) |

## Local validation summary

Checks beyond `lint-jsonld.mjs`: required/recommended fields for common `@type`s, duplicate `@id` within a page, cross-page consistency for shared `@id`s, `WebPage.url` vs HTML `<link rel="canonical">`, and `grep` for `TODO` / `TODO_CLIENT_` under `dist/` (no matches).

| URL | Types in `@graph` (top-level + page-specific) | Problems | Status |
| --- | --- | --- | --- |
| `/` | WebSite, Organization, ChildCare+LocalBusiness (×2), WebPage, FAQPage | — | **PASS** (local) |
| `/programs` | … + BreadcrumbList | — | **PASS** (local) |
| `/curriculum` | … + BreadcrumbList | — | **PASS** (local) |
| `/enroll` | … + BreadcrumbList, FAQPage | — | **PASS** (local) |
| `/our-team` | … + BreadcrumbList, Person (×5) | — | **PASS** (local) |
| `/privacy` | … + BreadcrumbList | — | **PASS** (local) |

**Shared graph (every page):** `WebSite` (`#website`), `Organization` (`#organization`), primary `ChildCare`/`LocalBusiness` (`…liddleadventures.com/#business`), sister `ChildCare`/`LocalBusiness` (`…liddletykes.com/#business`, no `openingHoursSpecification` by design).  
**Cross-page:** Shared `@id`s use the same `@type` and core fields on all six pages. Each `WebPage.url` matches that page’s canonical.

**Notes (not treated as local errors):**

- `founder` on the primary business is a minimal `Person` (name only); team-page `Person` nodes include `jobTitle` and `image`.
- Sister center intentionally omits hours (matches `lint-jsonld.mjs` rule).
- Google Rich Results / schema.org **manual** runs not done in this pass — use tables below after paste.

## Client-pending fields (omitted from JSON-LD — do not invent)

These remain `TODO_CLIENT_*` in `src/data/clientFacts.ts` and are stripped by `omitTodo()` / never appear in `dist/`:

| Field | Would appear on |
| --- | --- |
| `licenseNumber` / `hasCredential` | Primary `#business` |
| `geoLatitude` / `geoLongitude` | Primary `#business` `geo` |
| `priceRange` | Primary `#business` |
| `paymentAccepted` | Primary `#business` |

Provide confirmed values when ready; no code change required for D5 local PASS.

## Google Rich Results Test (manual)

| URL | Detected items | Errors | Warnings |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

Paste each live URL (after cutover) or paste JSON from `docs/schema-payloads/*.json` into [Rich Results Test](https://search.google.com/test/rich-results).

## schema.org validator (manual)

| URL | Detected items | Errors | Warnings |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |
| | | | |

Use [validator.schema.org](https://validator.schema.org/) with the same payloads.

## Re-run on www after cutover

- [ ] Re-run Rich Results Test and schema.org validator on all six URLs on `https://www.liddleadventures.com` (D2 cutover complete).
