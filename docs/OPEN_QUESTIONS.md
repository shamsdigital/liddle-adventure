# Open questions — client / owner input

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

**Unused team photos in repo (not on site):** courtney-hodges, elizabeth-oakes, jennifer-akers, morgan-stoneman, reanna-hill, scarlett-wesbrock (site shows 5 staff; 12 images present). Awaiting C7 before deleting non-duplicate unused files.
