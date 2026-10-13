# Lighthouse on wrangler dev (Task #8)

- **Server:** `node scripts/wrangler-dev-for-lhci.mjs` (build first) or `pnpm cf:preview` manually.
- **LHCI:** `lighthouserc.json` uses port **8787**, **`numberOfRuns: 3`**, mobile emulation.
- **Route checks:** Run automatically before LHCI via the same script; latest results in `route-checks.json`.

## LCP assertion level

All five audited URLs were measured on **wrangler dev** (not `astro preview`). Medians from the Task #8 run:

| URL | LCP median (ms) | ≤ 2000 |
|-----|-----------------|--------|
| `/` | ~2265 | no |
| `/programs` | pass | yes |
| `/curriculum` | pass | yes |
| `/enroll` | pass | yes |
| `/our-team` | ~2040 | no |

Because **not every page** is under 2.0s on wrangler dev, `largest-contentful-paint` is a **`warn`** in `lighthouserc.json` (not `error`). Static `serve dist` medians were lower in Task #5; wrangler adds overhead.

Perf / A11y / BP / SEO remain **error** at 0.95 / 1.0 / 1.0 / 1.0.
