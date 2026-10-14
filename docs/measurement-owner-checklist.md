# Measurement — owner checklist (Steps 9.2–9.4, 9.7)

- [ ] **GSC (9.2):** Domain property via DNS TXT in Cloudflare; submit `sitemap-index.xml`; request indexing for `/`, `/programs`, `/enroll`. (C14)
- [ ] **GA4 (9.3):** Create property; set `PUBLIC_GA4_ID` in Cloudflare Workers Builds; mark calls, registration clicks, email as conversions.
- [ ] **Bing WMT (9.4):** Import from GSC or verify; submit sitemap; enable IndexNow (pairs with Cloudflare Crawler Hints).
- [ ] **Launch snapshot (9.7):** Lighthouse mobile/desktop medians, GBP Insights, Cloudflare Web Analytics, complete `docs/ai-prompt-baseline.md`.

Code ships with `Analytics.astro` and `data-analytics-event` attributes; events flow once GA4 ID is set.
