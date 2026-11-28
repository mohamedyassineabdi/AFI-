# Coverage report

> **Update, 27 November 2026:** The initial capture figures below are historical. The current inventory is documented in [docs/audit/01-cadrage-inventaire.md](docs/audit/01-cadrage-inventaire.md): the institutional manifest contains 2,866 entries, and the GIS dataset contains 47 geometry files and 46 amenities files. Completeness and visual parity remain unverified.

## Institutional site — www.afi.nat.tn

- Direct HTTP attempt: DNS resolution failure from build container.
- Independent web fetch of French homepage and root: HTTP 503.
- Public search index: 33 page URLs listed in `seeds.json`, across French, Arabic and English. This is a seed inventory, not a verified complete sitemap. Indexed snippets are not sufficient to recreate the exact layout and content; no search snippets were used to fabricate pages.
- Original institutional HTML and assets included: **0**. Original page functionality and visual parity: **not verified**.
- Collector and replay engine: implemented and synthetic fixture tests passed. Actual collection must take place from an authorized, reachable connection. Dynamic content, PDFs, forms, language switching and embedded resources require coverage checks after collection.

## GIS — afi.e-industrie.gov.tn

Source: the two supplied HAR files from 24 November 2026, especially the 212-entry second capture, and its earlier derived local mirror.

| Component | Included | Limitation |
|---|---|---|
| Map HTML/CSS/JS | Actual captured frontend, locally adapted | Not pixel-diff verified; some substitutions |
| Zone registry | 47 records | Captured snapshot, not all historical AFI zones |
| Plot registry | 720 records | Searchable snapshot, not all cadastral parcels |
| GeoJSON | 129 features for Enfidha 2 | 46 of 47 known zones' details not included |
| Amenities | 11 categories for Enfidha 2 | 46 of 47 known zones' details not included |
| Four local read-only data APIs | Included | Server reimplementation, not original PHP |
| Search and map frontend | Original captured code, adapted | No end-to-end browser test |
| Available plots list | Reconstructed | Original liste.php not captured |
| Base map | 79 captured tiles per earlier mirror inventory | Other tiles missing; no satellite capture |
| Interest submission | Disabled | Local read-only demonstration |
| Analytics | Disabled | Not part of offline functionality |

## Separate connected services

CRM, recruitment, public procurement and any authenticated or administrative systems are not replicated. They are distinct services, not recoverable from public portal captures. Their private backends would require source/database exports and authorization from the operator.

## Acceptance gate before describing this as an exact replica

1. Obtain all original public HTML, assets and linked documents and discover/verify all routes per language, including archives and pagination.
2. Reconcile local manifest against the official sitemap and navigation. No unexpected missing resources or links. Document legitimate exclusions.
3. Capture GIS list page and complete permitted detail data; verify status and geometry display and map provider licensing.
4. Compare original and local pages at desktop/mobile viewports; check fonts, images, responsive layout, menus, search, filters, exports and language switching. Compare key screenshots and interactions.
5. Document authorized form simulations versus real official transactions. Never route local submissions to official endpoints.
6. Fix issues and rerun local tests. Only then designate a verified public-facing replica. Private backend identity still requires owner-provided source and configuration.
