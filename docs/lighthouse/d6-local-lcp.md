# D6 — mobile LCP (LOCAL preview only)

**Environment:** `npx wrangler dev` on `http://127.0.0.1:8787` after `pnpm build` (2026-10-22).  
**Not production.** Production re-measure waits on D2 (`www` cutover).

| Setting | Value |
| --- | --- |
| Tool | Lighthouse **13.5.0** (via `npx lighthouse`) |
| Form factor | Mobile (`--form-factor=mobile --screenEmulation.mobile`) |
| Categories | Performance only |
| Runs per URL | 3 |
| Median | Middle value of three LCP times (ms) |

## Results (3-run median)

| Page | URL | Run 1 LCP | Run 2 LCP | Run 3 LCP | **Median LCP** | Median perf score |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| Home | `/` | 3.16 s | 3.16 s | 3.16 s | **3.16 s** (3162 ms) | 93 |
| Our team | `/our-team` | 1.89 s | 2.04 s | 2.04 s | **2.04 s** (2043 ms) | 99 |

Target from task sheet: **2.0 s** mobile LCP.

Raw JSON reports (local only, not committed): `docs/lighthouse/d6-runs/*.json`.

## Notes

- Earlier local medians on wrangler `:8787` (Lighthouse 12.8.2, 2026-10-13) were ~2.27 s home and ~2.04 s team in `docs/lighthouse/final-summary.json`. This D6 pass uses Lighthouse 13.5.0; home LCP is higher in this run set.
- Route checks including `/sitemap.xml` → 301 → `/sitemap-index.xml` passed via `pnpm check:routes` on the same preview (see `docs/lighthouse/route-checks.json`).
