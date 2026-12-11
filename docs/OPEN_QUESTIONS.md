# Open questions — client / owner input

**Current state (2026-10-22):** nameservers are on Cloudflare, the apex serves the new site, www is still pending, the Netlify preview still exists.

| ID | Question | Where used (file/step) | Placeholder | Client item |
|----|----------|------------------------|-------------|-------------|
| OQ-C1 | Registrar access and Cloudflare account ownership for DNS cutover | docs/cloudflare-checklist.md §1.1 | — | C1 |
| OQ-C2 | Confirm no other services depend on current DNS (email, etc.) | docs/cloudflare-checklist.md §1.1 | — | C2 |
| OQ-C3 | Approve URL renames `/programs`, `/curriculum`, `/enroll` | Phase 1 URL commit | — | C3 |
| OQ-C4 | Confirm official hours, holidays, and closures (code assumes Mon–Fri 06:00–18:00) | clientFacts, schema, FAQ, at-a-glance | — | C4 |
| OQ-C5 | Virginia DSS license number(s) and year founded | Trust block, JSON-LD | `TODO_CLIENT_LICENSE_NUMBER`, `TODO_CLIENT_FOUNDING_YEAR` | C5 |
| OQ-C6 | Ratios, class sizes, meals detail, subsidy, tuition, waitlist/tour | Programs, FAQ | `TODO_CLIENT_RATIOS`, etc. | C6 |
| OQ-C7 | Current staff list vs 12 photos; photo consent; which unused photos to remove | Phase 1.9, team, Person schema | — | C7 |
| OQ-C8 | Vector logo (SVG/AI/EPS) for favicon crispness | Favicon generation | `TODO_CLIENT_VECTOR_LOGO` | C8 |
| OQ-C9 | GBP manager access; confirm Maps CID matches share link | schema sameAs/hasMap | — | C9 |
| OQ-C10 | Logins for Bing Places, Apple Business Connect, Yelp, directories | gbp-local-seo-checklist | — | C10 |
| OQ-C11 | Parent testimonials with written permission | Trust section | `TODO_CLIENT_TESTIMONIALS` | C11 |
| OQ-C12 | Allow or block AI training crawlers (GPTBot, ClaudeBot, etc.) | robots.txt comment | `TODO_CLIENT_AI_TRAINING_POLICY` | C12 |
| OQ-C13 | Service area confirmation (Hillsville, Galax, Carroll, Grayson, Wythe?) | keyword map, schema areaServed | `TODO_CLIENT_SERVICE_AREA` | C13 |
| OQ-C14 | GA4 / GSC / Bing verification IDs after launch | Analytics.astro | `PUBLIC_*` env vars | C14 |
| OQ-GEO | Latitude/longitude for ChildCare geo | JSON-LD | `TODO_CLIENT_GEO_LAT`, `TODO_CLIENT_GEO_LNG` | — |
| OQ-GBP-REV | GBP review URL for QR code | gbp checklist | `TODO_CLIENT_GBP_REVIEW_URL` | — |
| OQ-UMAMI | Keep or remove legacy Umami analytics hook | Analytics.astro | `TODO_CLIENT_UMAMI_DECISION` | — |

**Unused team photos:** deleted 2026-10-14. The client confirmed the Team page shows the leadership team only.

## Client answers — 2026-10-14

**Confirmed and applied in code:**
- Name "Liddle Adventures Learning Academy", address "564 Industrial Park Drive, Hillsville, VA 24343" ("Drive"), phone (276) 728-5793, email liddleadventuresla@gmail.com.
- Hours: Monday–Friday, 6:00 AM – 6:00 PM (C4). "Unconfirmed" flags removed.
- Ages: 6 weeks – 12 years. Room age ranges unchanged. Teen Volunteers (13–15) continue.
- Closures: the site points to local news and school vacation days. Implemented with a "Closures" line linking to WDBJ7 Closings & Delays.
- Virginia Quality: no. Child care subsidy: no. Neither is mentioned on the site.
- CACFP/USDA, Rev Your Bev and Farm to Table: still active.
- Liddle Tykes: link it, but don't refer families to it. The footer and at-a-glance copy are now neutral ("our sister center in Galax").
- First contact: a tour. "Book a tour" is now the primary CTA (hero, CTA section, `/enroll#tour`). Tour requests go to liddleadventuresla@gmail.com (phone or a mailto with a prefilled subject).
- Procare registration link is correct.
- No @liddleadventures.com email addresses (C2). The domain is safe to move.
- Team: leadership only, current bios approved, photo consent given (C7). Unused photos deleted.
- Socials: Facebook only. Other listings: none. Review quotes: allowed (approved ones only). GBP review QR card: yes.
- Wix/domain access was shared with Shams directly (C1). Nameservers moved to Cloudflare (`brodie.ns.cloudflare.com`, `kelly.ns.cloudflare.com`); **`www` still on Wix**, apex on Workers — finish in D2.

**Still pending from the client:**
| Item | Placeholder |
|------|-------------|
| Summer camp hours | `TODO_CLIENT_SUMMER_HOURS` |
| Part-time / drop-in care | `TODO_CLIENT_PART_TIME` |
| School vacation calendar link to show next to closures (school district URL) | `TODO_CLIENT_SCHOOL_CALENDAR_URL` |
| Virginia DSS license number (C5) | `TODO_CLIENT_LICENSE_NUMBER` |
| Year opened (C5) | `TODO_CLIENT_FOUNDING_YEAR` |
| Service area towns (C13) | `TODO_CLIENT_SERVICE_AREA` |
| Whether the old Wix "Book Online" page is still used | — |
| Google account to own GA4 / Search Console (C14) | — |
| Part B follow-ups: photos (in progress), vector logo, tuition/fee, waitlist, ratios, meals/allergies, sick policy, potty training, top questions, approved review quotes | various |
