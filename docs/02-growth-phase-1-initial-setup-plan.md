# Growth Phase 1 — Initial Optimization Setup Plan

Site: `https://www.liddleadventures.com` (Astro 5 static, Cloudflare Workers Static Assets)
Business: Liddle Adventures Learning Academy · 564 Industrial Park Drive, Hillsville, VA 24343 · (276) 728-5793
Scope: Lighthouse/Core Web Vitals, technical SEO, on-page SEO, local SEO/GBP, structured data, GEO (generative engine optimization), AEO (answer engine optimization), measurement scaffolding.
Out of scope (moved to the ongoing phase): backlinks/link building, CMS, the 6-month plan.

Steps are ordered by dependency, not by date. `[CLIENT]` marks steps blocked on client information (consolidated in §10).

**Phase structure (decided 2026-10-12):**
- **Phase 1 (this plan): initial setup in code.** Everything that can be built without client data or owner accounts. URL renames (2.1) are **approved**.
- **Phase 2: go-live.** Collect the client information in §10, plus the owner setup tasks (Cloudflare DNS cutover and zone settings in Step 1, GBP and listings in Step 7, GSC/GA4/Bing in 9.2–9.4 and 9.7). Then fill the client-dependent content (5.3, 5.7, 6.2) and launch.
- **Phase 3: ongoing.** Audit, then the 6-month plan (backlinks, CMS, content, GBP posts, monthly GEO reporting).

**Current state (2026-10-22):** nameservers are on Cloudflare, the apex serves the new site, www is still pending, the Netlify preview still exists.

---

## Baseline audit (pre-Phase 1 findings)

| Area | Finding | Impact |
| --- | --- | --- |
| Performance | Google Fonts loaded via CSS `@import` inside the main stylesheet (render-blocking chain: HTML → CSS → fonts CSS → font files) | LCP/FCP, Speed Index |
| Performance | Homepage eagerly loads all 4 hero carousel JPGs (900×1400, ~80–180 KB each). Slide 1 (LCP) has no `fetchpriority="high"` | LCP, total bytes |
| Performance | All images are unoptimized JPGs served from `public/` (no AVIF/WebP, no `srcset`); ~3.6 MB of images in total | LCP, Speed Index |
| Performance | Logo is a 1024×1024, 141 KB JPG shown at ~50 px and also used as the favicon. No `width`/`height` | CLS, bytes |
| Performance | 11 of 15 homepage `<img>` have no `width`/`height` (10/10 on Programs, 7/7 on Team) | CLS |
| Performance | One 49 KB CSS bundle is shared by every page (named `general-6.*.css`) | FCP |
| Content | Duplicate image files (`hero.jpg` = `carousel-1.jpg` = `program-pre-k.jpg`, etc.), unused team photos, a typo-copy `scarlett-wesbrockk.jpg` | Hygiene |
| Tech SEO | Slugs `/general-6`, `/services-1` are not descriptive | Relevance, CTR |
| Tech SEO | Sitemap `lastmod` = build time for every URL (meaningless to crawlers) | Crawl signals |
| Tech SEO | `robots.txt` has no AI-crawler policy and no `llms.txt` | GEO |
| Schema | Good LocalBusiness/ChildCare base, but no `geo`, `hasMap`, `logo`, license, `WebSite`/`Organization` graph, `FAQPage`, or `Person` entities. `suggestedMinAge` only set for infants. Hours (`06:00–18:00 Mon–Fri`) need confirming | Rich results, entity clarity |
| Content | Thin per-program content on one long page. No FAQ, tuition or enrollment info, ratios, license info or "at a glance" facts | AEO/GEO answerability, long-tail |
| Local | `sameAs` uses `maps.google.com/?cid=12069737325898087632`. Need to confirm this CID matches the GBP share link | NAP / entity match |
| A11y | Auto-advancing carousel. Pause control and contrast need verifying | Lighthouse a11y |
| Measurement | Only a dormant Umami hook (`VITE_ANALYTICS_*`). No GA4/GSC/Bing | No data |

Targets at the end of Phase 1 (mobile, lab data plus field data once available): Lighthouse **Performance ≥ 95, Accessibility 100, Best Practices 100, SEO 100**; LCP < 2.0 s, CLS < 0.05, INP < 200 ms, Speed Index < 2.5 s, TBT < 100 ms.

---

## Step 1 — Launch & cutover readiness

1.1 Complete the hosting cutover in `docs/01-cloudflare-hosting-audit.md` §4 (DNS → Cloudflare, custom domain, apex → www 301, Full (strict) SSL). `[CLIENT]`
1.2 Cloudflare zone settings: Brotli/HTTP/3 on (defaults), **Early Hints on**, Rocket Loader **off** (it conflicts with Astro scripts), Auto Minify n/a, Polish/Mirage not needed once images are optimized at build time.
1.3 **AI crawler settings (critical for GEO):** in Cloudflare → AI Crawl Control / Bots, make sure "Block AI bots" and the Cloudflare **managed robots.txt** do *not* block search/answer crawlers. Recommended policy: allow `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `Claude-SearchBot`, `Claude-User`, `Bingbot`, `Googlebot`, `Applebot`; decide on training crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `Applebot-Extended`, `CCBot`). Default recommendation for a local business: allow them. `[CLIENT decision]`
1.4 Turn on **Crawler Hints** (Cloudflare sends IndexNow pings to Bing/Yandex on content change).
1.5 Enable **Cloudflare Web Analytics** (cookieless, free) as the day-1 baseline before GA4 exists.
1.6 Launch QA crawl (Screaming Frog or similar) on workers.dev: 0 broken internal links, trailing-slash redirects single-hop 301, canonical = final URL, each page has exactly one H1.
1.7 After DNS goes live: confirm the apex and trailing-slash variants 301 to the right `www` URLs. Then delete the Netlify preview.

## Step 2 — Technical SEO foundation

2.1 **URL decision** `[CLIENT approve]`: rename `/general-6` → `/programs`, `/services-1` → `/curriculum`, `/student-registration` → `/enroll` (or keep). Recommended because descriptive slugs help relevance and CTR. Do it **before** launch: since this is a fresh start, renaming then costs nothing and needs no redirects. Update `navItems`, `pages`, `programs[].href`, the trailing-slash rules in `_redirects`, and the anchor links.
2.2 Canonical consistency: homepage canonical `https://www.liddleadventures.com/` (with slash), matching the sitemap and how Cloudflare serves `/`.
2.3 Sitemap: replace `lastmod: new Date()` with real per-page dates (frontmatter or a git-based date). Exclude 404. Drop `changefreq`/`priority` (Google ignores them).
2.4 `robots.txt`: explicit AI-crawler groups matching step 1.3, plus the sitemap line.
2.5 Add `/llms.txt` (and optionally `/llms-full.txt`): a plain-markdown summary of the business, programs, ages, hours, location, contact, and key page URLs.
2.6 Favicon and app icons: SVG or PNG favicon set (`favicon.ico` 32 px, `icon.svg`, `apple-touch-icon.png` 180 px), `site.webmanifest`. Stop using the 1024 px JPG as the favicon.
2.7 Dedicated OG image, 1200×630 (`/images/og-default.jpg`), plus optional per-page OG images.
2.8 Remove the stale `<link rel="alternate" hreflang="en-US">` unless more locales are planned (a single-locale self-reference adds nothing).
2.9 Remove the duplicate and unused image files flagged in the baseline once the client confirms which team photos are current. `[CLIENT]`

## Step 3 — Performance / Lighthouse / Speed Index

3.1 **Fonts:** self-host Playfair Display (600/700) and Raleway (400–700) with the Astro Fonts API or `@fontsource-variable/*`. Subset to Latin, `font-display: swap`, preload only the hero heading weight, and add metric-matched fallbacks (`size-adjust`) to avoid CLS. Then remove the Google Fonts `@import` and the preconnects.
3.2 **Images:** move images from `public/` to `src/assets/` and render with Astro `<Picture>`/`<Image>` (sharp at build time): AVIF + WebP, responsive `widths`/`sizes`, intrinsic `width`/`height` on every image.
3.3 **LCP hero:** slide 1 `loading="eager"` + `fetchpriority="high"` + `<link rel="preload" as="image" imagesrcset=…>`. Slides 2–4 `loading="lazy"`/`decoding="async"` (and only after first interaction or a delay).
3.4 Logo: export a ~120 px WebP/AVIF plus an SVG if one is available, with explicit dimensions. `[CLIENT: vector logo?]`
3.5 CSS: let Astro split per-page CSS or inline critical CSS (`build.inlineStylesheets: "auto"`). Audit unused rules in `global.css`.
3.6 JS: keep the carousel and header scripts tiny. Verify with Lighthouse TBT ≈ 0. Load any third-party (GA4) after interaction or via Cloudflare Zaraz to keep the main thread clean.
3.7 Caching: verified in hosting (`/_astro` immutable). Once images go through `src/assets`, they become hashed and immutable too.
3.8 Add **Lighthouse CI** (GitHub Action on PRs, against the Workers preview URL) with budgets that match the targets above, so regressions fail CI.
3.9 Field data: enable Cloudflare Web Analytics RUM (Core Web Vitals) and watch CrUX/GSC CWV once traffic qualifies.

## Step 4 — Accessibility & best practices (Lighthouse a11y/BP = 100)

4.1 Carousel: visible pause/play button (WCAG 2.2.2), pause on hover/focus, respect `prefers-reduced-motion` (already partially in place). Replace `role="tablist"` dots with buttons and `aria-pressed`, or implement a proper tabs pattern.
4.2 Colour-contrast audit of coral/navy/cream combinations, especially small uppercase labels.
4.3 Focus-visible styles, skip-to-content link, 44 px tap targets in the mobile nav.
4.4 Mark external links (Procare, curriculum sites) `rel="noopener"` and label "opens in new tab" where `target="_blank"`.
4.5 No console errors; all images have meaningful alts (already passing; keep it that way).

## Step 5 — On-page SEO & content

5.1 Keyword map (one primary intent per URL):
   - Home → "child care / daycare in Hillsville VA"
   - Programs hub → "infant care, toddler, preschool, Pre-K Hillsville VA / Carroll County"
   - Program pages (new, optional but recommended) → `/programs/infant-care`, `/programs/toddler`, `/programs/preschool`, `/programs/pre-k`, `/programs/before-after-school`, `/programs/summer-camp`
   - Curriculum → "Frog Street curriculum / STREAMin3 / VKRP Hillsville"
   - Team → "licensed childcare staff Hillsville"
   - Enroll → "enroll / register daycare Hillsville VA", "childcare tuition Hillsville"
5.2 Rewrite titles (≤ 60 chars) and meta descriptions (≤ 155 chars) per the map, with town and county in each. Make H1s match intent.
5.3 Content depth per program: ages, daily schedule, teacher:child ratio, meals (CACFP), curriculum, what to bring, and how to enroll. Plus a CTA (call / Procare registration). `[CLIENT data]`
5.4 New **FAQ** section on the home and enroll pages (also feeds AEO): hours, ages, tuition or subsidy acceptance (Virginia Child Care Subsidy?), meals, licensing, waitlist, tours, holidays, sick policy. `[CLIENT data]`
5.5 "At a glance" fact block (home + footer): license, ages served, hours, address, phone, service area (Hillsville, Galax, Carroll County, Grayson County?).
5.6 Internal linking: home program cards → program pages → enroll; curriculum ↔ programs; sister location (Liddle Tykes) cross-link with clear entity separation.
5.7 Trust/E-E-A-T: license number and a link to the Virginia DSS facility search, staff credentials (CPR, CDA, years of experience), founding year, photos of the real facility, parent testimonials (with permission). `[CLIENT]`
5.8 Image SEO: descriptive file names (`infant-room-hillsville-daycare.avif`) and alts that describe the scene.

## Step 6 — Structured data (schema.org JSON-LD)

6.1 Restructure into one `@graph`: `WebSite`, `Organization` (logo, sameAs: Facebook, GBP, other socials), `ChildCare` (LocalBusiness subtype, with `@id` `/#business`), and `WebPage` per page with `breadcrumb`.
6.2 Add to the business: `geo` (lat/lng), `hasMap` (GBP URL), `logo`, `image` (1200 px), `openingHoursSpecification` (confirmed), `areaServed`, `priceRange` (confirm), `paymentAccepted`, and `hasCredential`/`identifier` for the state license. `[CLIENT]`
6.3 Programs as `Service` (or `ChildCare` `hasOfferCatalog`) with numeric `suggestedMinAge`/`suggestedMaxAge` on `audience` for every program (currently only infants).
6.4 `FAQPage` on pages with visible FAQs (the content must be visible on the page).
6.5 `Person` entities for the team (name, jobTitle, worksFor, image).
6.6 Make the sister location a separate `ChildCare` entity linked via `parentOrganization`/`subOrganization`, not nested as the same business.
6.7 Validate every page in the Rich Results Test and Schema.org validator. Add a build-time JSON-LD lint check.

## Step 7 — Local SEO & Google Business Profile

GBP: https://share.google/y99TKYS9l8ubZqJWf

7.1 Confirm that the GBP CID matches the site's `placesUrl`, and use the canonical Maps URL in `sameAs`/`hasMap`. `[CLIENT: GBP manager access]`
7.2 NAP audit: name, address, phone and hours must match exactly across the site, GBP, Facebook, and the Virginia DSS listing.
7.3 GBP optimization: primary category **Child care agency** (or Day care center), plus secondary categories (Preschool, Kindergarten-prep / After school program, Summer camp). Add the programs as Services with descriptions, attributes, photos (exterior, classrooms, staff), a business description, and the opening date.
7.4 GBP website link → `https://www.liddleadventures.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp`. Set the appointment/booking link → the enroll page.
7.5 Review engine: a short review-request link and QR code for the front desk and parent emails, plus an owner-response routine. Then display reviews on the site (no self-serving review schema).
7.6 GBP Q&A seeded with real FAQs. Posts cadence starts in the ongoing phase.
7.7 Core listings only (foundational citations, not link building): Bing Places (import from GBP), Apple Business Connect, Facebook page NAP, Yelp, Virginia DSS license listing, and childcare directories (Care.com, Winnie, ChildCareCenter.us). Wider citation and backlink work moves to the ongoing phase. `[CLIENT logins]`

## Step 8 — GEO / AEO (AI search & answer engines)

8.1 Crawl access: complete steps 1.3, 2.4 and 2.5 (crawlers allowed, `llms.txt` live).
8.2 Answer-first content: each program and FAQ section opens with a 1–2 sentence direct answer, followed by detail, using question-style H2/H3s ("What ages does Liddle Adventures accept?").
8.3 Entity consistency: the same name, address, phone, founder (Tammy Utt), and service area on the site, GBP, Facebook, directories and schema, so LLMs resolve one entity distinct from Liddle Tykes.
8.4 Fact density: concrete, quotable facts (license #, ratios, hours, ages, curriculum names, meals program, years in operation, number of classrooms). `[CLIENT]`
8.5 Freshness signals: visible "Last updated" on key pages, matching sitemap `lastmod` and schema `dateModified`.
8.6 Bing coverage matters (it feeds ChatGPT search and Copilot): Bing Webmaster setup (step 9) plus IndexNow via Crawler Hints.
8.7 Baseline prompt test (manual, to be repeated monthly in the ongoing phase): about 20 prompts such as "best daycare in Hillsville VA", "Pre-K programs Carroll County Virginia", and "infant care near Galax VA" across ChatGPT, Perplexity, Gemini, Copilot and Google AI Overviews. Record mention, citation URL, and accuracy.

## Step 9 — Measurement scaffolding (code ready, IDs added later)

Integration is left for the owner. This step only makes the code ready, so adding an ID is a config change.

9.1 Env-driven, render-only-if-set analytics component:
   - `PUBLIC_GA4_ID` → GA4 tag (loaded deferred, or via Cloudflare Zaraz)
   - `PUBLIC_GSC_VERIFICATION` → `<meta name="google-site-verification">` (only needed if not verifying by DNS)
   - `PUBLIC_BING_VERIFICATION` → `<meta name="msvalidate.01">`
   - Remove or keep the legacy Umami vars. `[CLIENT decision]`
   These are set as **build variables** in Cloudflare Workers Builds, because they are read at build time.
9.2 **GSC** (owner action later): Domain property verified by a DNS TXT record in Cloudflare (preferred, no code). Submit `sitemap-index.xml`, and request indexing for key URLs after cutover.
9.3 **GA4** (owner action later): create the property, add the Measurement ID as a build variable, and mark key events as conversions.
9.4 **Bing Webmaster Tools** (owner action later): import from GSC (fastest), submit the sitemap, and enable IndexNow.
9.5 Event tracking plan, implemented in 9.1 as data attributes now, so events start flowing as soon as the IDs exist:
   - `click_call` (tel: links), `click_email`, `click_registration` (outbound to Procare), `click_directions` (Maps), `click_sister_location`, `click_social`
   - Scroll depth on program pages, carousel interaction (optional)
9.6 UTM conventions for GBP, Facebook, email, and print QR codes.
9.7 Baseline snapshot at launch: Lighthouse (mobile and desktop, 3 runs median), GBP Insights, Cloudflare Web Analytics, and the AI prompt test from 8.7.

## Step 10 — Information required from the client

| # | Needed | Used in |
| --- | --- | --- |
| C1 | Registrar access (nameservers on Cloudflare; `www` cutover pending) and Cloudflare account ownership decision | 1.1 |
| C2 | Confirm nothing else depends on the domain's current DNS (e.g. email forwarding) | 1.1 |
| C3 | Approval of URL renames (`/programs`, `/curriculum`, `/enroll`) | 2.1 |
| C4 | Official hours (currently assumed Mon–Fri 06:00–18:00), holidays/closures | 5.5, 6.2, 7.2 |
| C5 | Virginia DSS license number(s) for both locations, and the year founded | 5.7, 6.2, 8.4 |
| C6 | Teacher:child ratios, class sizes, meals provided, subsidy accepted, tuition (or "call for rates"), waitlist/tour process | 5.3, 5.4, 8.4 |
| C7 | Current staff list (the repo has 12 team photos but 5 people on the site), credentials, and photo consent | 2.9, 5.7, 6.5 |
| C8 | Vector logo (SVG/AI/EPS), high-resolution real facility photos | 2.6, 2.7, 3.4, 7.3 |
| C9 | GBP manager access (or confirmation of the CID/category), other social profile URLs beyond Facebook | 6.1, 7.1–7.6 |
| C10 | Logins or claim permission for Bing Places, Apple Business Connect, Yelp, and childcare directories | 7.7 |
| C11 | Parent testimonials with written permission | 5.7, 7.5 |
| C12 | AI-crawler policy decision (allow or block training bots) | 1.3, 2.4 |
| C13 | Service area confirmation (Hillsville, Galax, Carroll County, Grayson County, Wythe?) | 5.1, 6.2 |
| C14 | GA4 / GSC / Bing IDs (owner adds after Phase 1) | 9.1–9.4 |

## Exit criteria for Phase 1

- Site live on `www` via Cloudflare, with no indexable duplicates (workers.dev, Netlify, apex). *(Not fully met as of 2026-10-22 — see current state note above.)*
- Lighthouse targets met on all pages (mobile), and Lighthouse CI enforcing budgets.
- Schema validates with 0 errors. FAQ, program and fact content published.
- GBP and core listings NAP-consistent. Review flow live.
- `robots.txt`, `llms.txt` and Cloudflare AI settings aligned. AI prompt baseline recorded.
- Analytics/verification code ready behind env vars, so the owner can plug in GA4/GSC/Bing without code changes.

**Next:** audit for the ongoing phase (6 months), covering backlinks, CMS, content calendar, GBP posts, monthly GEO/AI-visibility reporting, and CWV monitoring.
