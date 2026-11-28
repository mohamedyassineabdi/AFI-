# AFI GIS — unofficial local mirror

> **Update, 27 November 2026:** The initial dataset counts below are historical. There are now 47 geometry files (46 non-empty) and 46 amenities files. See [the updated inventory](../docs/audit/01-cadrage-inventaire.md); the data remains a dated snapshot and must not be treated as live availability.
Source: supplied `afi.e-industrie.gov.tn(1).har`, capture dated 24 November 2026. This is the interactive industrial land portal, not the institutional WordPress site. For local development only; do not present this copy as official or publish without authorization.

## Run on Windows
Extract the ZIP, open the folder, double-click START_WINDOWS.bat (requires Python 3), then open http://127.0.0.1:8000/ in your browser. Alternatively, in a terminal inside the folder run `py -3 server.py` or `python server.py`. Stop with Ctrl+C. No pip/npm dependencies. Server binds to loopback only. Optional `--port 8001`.

## Contents
- `public/index.html`: captured original page and inline frontend logic, adapted to run locally.
- `public/_vendor/`: captured scripts, styles, images and 79 map tiles. Some fonts and icons are missing or substituted with system fonts/text. No satellite tiles captured; blank map areas indicate missing tiles.
- `data/`: 47 zones, 720 searchable plots, 129 Enfidha 2 geometry features, 11 Enfidha 2 amenities.
- `server.py`: local Python server replays four original read-only route names. Missing zone geometries/amenities return empty datasets, not invented data. Query filters used by the original UI are primarily local; the zones route replays the full snapshot regardless of query parameters.
- `public/list.html`: reconstructed sortable/searchable list, not the original `liste.php` HTML (absent from HAR).

## Differences and safeguards
Original private PHP code and database are not available. No analytics, live requests or contact submission; the interest modal is a read-only demonstration and all POST requests are rejected. Promoter and project properties removed from GeoJSON. The local banner distinguishes the copy from the official service. Only the captured zone has detailed geometry and amenities. Static snapshots do not reflect current availability. The data and graphics retain their original ownership; OpenStreetMap attribution is displayed. Missing assets may affect rendering. The code was syntax-checked and route replay tested with in-memory requests; actual browser navigation was blocked by the execution environment, so full end-to-end rendering is unverified.
