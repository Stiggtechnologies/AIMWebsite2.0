# AIM technical SEO review — review only

This is a technical and information-architecture patch, not new clinical content. No Google verification, analytics tags, tracking, advertising, production promotion, or external claims were added.

Changes: canonical home and local H1; concussion local title/H1; reverse links from existing service→condition relationships; neutral canonical/local metadata for physiotherapy, WCB and MVA services/programs and chronic pain; Centre87 stable MedicalClinic schema (no disputed postcode or unverified hours); sitemap includes verified existing program and information pages, skips unsupported location listings and unpublished video detail pages, omits lastmod where no reliable content date is available and preserves source article dates. Existing robots file correctly references the canonical sitemap and disallows API/intake-form paths; no new blocking rules.

Unresolved release gates:
- #46 defines West noindex/neutral routing and suppresses analytics; release together with #47 roster review and this patch. No Google or Meta tag reactivation. Preview-only until approved. #46 shares the Centre87 page but modifies request-window copy separately; reconcile adjacent open PRs #25/#29/#37 rather than overwrite their intended changes. #52 persistent pain profile/roster pending: no duplicate edit.
- Centre87 postal code and suite in business listings conflict. Lease confirms Unit 100, 4936 87 Street NW, Edmonton. Verify postal code directly with authoritative address evidence and January staffed opening hours before publishing either in schema. Current public pages may still show unverified postal text pending operational correction.
- Existing homepage reviews/aggregate wording “based on 79+ Google Reviews” and link to external reviews, plus other review modules and footer rating, require clinical advertising/College review; no solicitation, replication, testimonial reuse or new review schema.
- Current MVA guide and service copy still contain Section B/legacy claims; a qualified reviewer must approve dated Care-First copy and eligibility rules before promotion. Do not replace review with SEO wording. The persistent pain profile already has a local title/canonical; pending team changes should not be duplicated.
- Search Console verification and indexing request remain separately authorized; no verification token or tracking in this branch. Indexing and rankings cannot be claimed from preview.

Before release verify homepage, concussion and condition links, Centre87, sitemap, robots and priority canonical tags in deployed preview/prod; ensure no stale location indexing, review technical/privacy holds, and confirm reviewer approval for clinical claims.
