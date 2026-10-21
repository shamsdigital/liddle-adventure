# Cloudflare Hosting Audit — Liddle Adventures

Audit date: 2026-10-12
Target: `https://www.liddleadventures.com` on Cloudflare (Workers Static Assets)

**Current state (2026-10-22):** nameservers are on Cloudflare, the apex serves the new site, www is still pending, the Netlify preview still exists.

**Audit snapshot (2026-10-12):** the domain's DNS was still on **Wix** nameservers (`ns2/ns3.wixdns.net`); the redesign preview was on Netlify (`liddle-adventures-preview.netlify.app`).

Approach: **fresh start on Cloudflare** — no URLs, redirects or sitemaps are carried over from the old Wix site.

## 1. Framework check

| Check | Result |
| --- | --- |
| Built with Astro? | **Yes** — Astro 5 (`astro@^5.14.5`), `.astro` pages/components, Tailwind v4 via Vite |
| Rendering mode | `output: "static"` — 6 prerendered HTML pages + `robots.txt` + sitemap |
| Server code / API routes / forms | None. `robots.txt.ts` is prerendered at build time. Registration links out to Procare |
| Node-only APIs at runtime | None (`node:fs` in `index.astro` runs at build time only) |
| Needs `@astrojs/cloudflare` adapter? | **No.** Pure static output is served by Workers Static Assets with zero Worker script |

Verdict: **fully Cloudflare-compatible**. No Astro migration step is needed in the plan.

## 2. Findings and fixes (applied in this change)

| # | Finding | Severity | Fix |
| --- | --- | --- | --- |
| 1 | `_headers` rule `https://liddle-adventures.workers.dev/*` can never match (workers.dev hosts are `<worker>.<account>.workers.dev`) | Medium | Removed; the `https://:version.:subdomain.workers.dev/*` rule already covers production and preview workers.dev hosts with `X-Robots-Tag: noindex` |
| 2 | `.DS_Store` files were being uploaded as public assets | Low | Deleted from `public/`, added `public/.assetsignore` |
| 3 | `HOW-TO-REPLACE.txt` and stray `Carousel-4.jpg 23-50-58-734.jpg` were publicly served | Low | Excluded via `.assetsignore` (files kept in repo for the client workflow) |
| 4 | Cloudflare `html_handling` issues **307** for trailing-slash URLs | Medium | Kept explicit 301s in `_redirects` (verified 301 on workerd) |
| 5 | No HSTS, no cache policy for images/sitemap | Medium | `Strict-Transport-Security` + cache headers for `/images/*`, `/sitemap*`, `/robots.txt` (`/_astro/*` stays immutable) |
| 6 | Homepage sitemap priority never set to 1.0 (URL compared without trailing slash) | Low | Fixed comparison in `astro.config.mjs` |
| 7 | Netlify preview is indexable (`robots.txt` Allow, no noindex) → duplicate-content risk | **High** | `X-Robots-Tag: noindex` for all Netlify responses in `netlify.toml` |
| 8 | `wrangler.jsonc` lacked explicit workers.dev/preview settings and production route guidance | Low | Added `workers_dev`, `preview_urls`, commented custom-domain route |

Already correct (from earlier prep, kept): `output: "static"`, `.nvmrc`/`.node-version` = 22, `wrangler` dev dependency, `cf:preview`/`cf:deploy` scripts, `.wrangler/` ignored, absolute OG/JSON-LD image URLs, `404-page` not-found handling.

## 3. Verification (run locally on workerd via `wrangler dev`)

| Request | Result |
| --- | --- |
| `/`, `/our-team`, `/robots.txt` | 200 |
| `/our-team/` | 301 → `/our-team` |
| `/nope` | 404 with custom 404 page |
| `/_headers`, `/.assetsignore`, `/images/HOW-TO-REPLACE.txt` | 404 (not deployed) |
| Security headers / `/_astro/*` immutable cache | Present |
| `astro check` | 0 errors, 0 warnings |
| `wrangler deploy --dry-run` | OK, no bindings |

## 4. Deployment setup (Cloudflare dashboard)

**Recommended: Workers Builds (Git integration)**
1. Workers & Pages → Create → Import a repository → this GitHub repo.
2. Build command: `pnpm build` · Deploy command: `npx wrangler deploy` · Non-production branch deploy command: `npx wrangler versions upload` · Root directory: `/`.
3. Build variables: none required today. Analytics IDs from the Growth Phase 1 plan get added here later (they are read at build time).

**DNS cutover (client access required — see flags)**
1. Add `liddleadventures.com` as a zone in Cloudflare → only DNS records still needed are carried over (no MX/TXT records exist today; confirm nothing else, e.g. email forwarding, is in use).
2. At the registrar, switch nameservers from Wix to the two Cloudflare nameservers.
3. Once the zone is **Active**: Worker → Settings → Domains & Routes → add Custom Domain `www.liddleadventures.com` (or uncomment `routes` in `wrangler.jsonc`).
4. Add a proxied DNS record for the apex (`liddleadventures.com`) and a **Redirect Rule**: `liddleadventures.com/*` → `https://www.liddleadventures.com/${1}` (301, preserve query string). `_redirects` cannot do host-level redirects.
5. SSL/TLS: Full (strict), Always Use HTTPS on, minimum TLS 1.2. Enable HSTS `includeSubDomains`/preload only after a stable month.
6. Disconnect the domain from Wix and keep the Netlify preview (noindexed) until launch QA is signed off, then delete it.

## 5. Client / owner flags for hosting

- Registrar login for `liddleadventures.com` (it may be registered through Wix) to change nameservers.
- Confirm no email or other service depends on the domain's current DNS at Wix.
- Cloudflare account owner: agency account or client account?
- Wix plan cancellation date, so it is not cancelled before DNS propagation completes.
