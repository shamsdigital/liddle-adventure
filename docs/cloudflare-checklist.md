# Cloudflare launch checklist (Steps 1.1–1.7)

**Current state (2026-10-22):** nameservers are on Cloudflare, the apex serves the new site, www is still pending, the Netlify preview still exists.

- [x] **1.1 DNS cutover (C1, C2):** Point nameservers to Cloudflare (`dig NS liddleadventures.com` → `brodie.ns.cloudflare.com`, `kelly.ns.cloudflare.com`, 2026-10-22). Remaining: `www` on Workers, apex → www 301 on production, SSL Full (strict), confirm email/DNS dependencies — **D2**.
- [ ] **1.2 Performance defaults:** Brotli/HTTP/3 on; **Early Hints on**; **Rocket Loader off**; no Polish/Mirage required once build-time images are optimized.
- [ ] **1.3 AI crawlers (C12):** AI Crawl Control must not block search/answer bots; decide training bots (`TODO_CLIENT_AI_TRAINING_POLICY`). Site `robots.txt` + `/llms.txt` align with policy.
- [ ] **1.4 Crawler Hints:** Enable IndexNow pings on publish.
- [ ] **1.5 Web Analytics + RUM (3.9):** Enable cookieless Cloudflare Web Analytics for day-1 baseline.
- [ ] **1.6 Launch QA:** Crawl production — 0 broken internal links, single-hop trailing-slash 301s, canonical = final URL, one H1 per page.
- [ ] **1.7 Post-cutover:** Verify apex/www variants; remove Netlify preview when live.

Static assets: `public/_headers` sets immutable caching for `/_astro/*`.
