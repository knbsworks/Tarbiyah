# Tarbiyah v2.15 — Clean Source Report

This cleanup intentionally preserves the existing visual design and browser-side behavior.

## Runtime changes

- Kept `public/index.html` byte-for-byte unchanged.
- Kept every UI/runtime JavaScript module under `public/assets/js/` byte-for-byte unchanged.
- Kept `settings.css`, `explore.css`, and `atmosphere.css` byte-for-byte unchanged.
- Cleaned only provably shadowed declarations from `public/assets/css/tarbiyah.css`.
  - 948 declarations removed.
  - 104 fully shadowed/empty rule blocks removed.
  - `!important` declarations reduced from 2,876 to 2,754 without changing the final declaration map for any exact selector/property/context.
  - Core stylesheet reduced from 474,525 bytes to 445,547 bytes.
- Reformatted and decomposed `src/index.js` into small named helpers while preserving all Worker routes, visitor-gate behavior, cookies, D1 operations, and asset routing.
- Reformatted `public/service-worker.js` while preserving cache name, cache list, install/activate behavior, navigation fallback, and core-asset strategy.

## Project organization

- Moved historical validation/change-note `.txt` files into `docs/history/` so the production root contains only active source/configuration plus documentation.
- Added a concise root `README.md` describing the runtime structure and the visual-parity maintenance rule.

## Verification performed

- All local `<script>`, `<link>`, image/source references in `public/index.html` resolve to existing files.
- No duplicate HTML IDs were found.
- All four CSS files parse without top-level CSS parser errors.
- Every JavaScript file passes `node --check`.
- Every service-worker `CORE` path exists.
- The cleaned core CSS has the same final exact-selector/property cascade map as the original, with selector order preserved.
- All 20 visual/UI files outside the cleaned core stylesheet are byte-identical to the supplied v2.15 reference.
- Cloudflare Worker behavior matched the original across method/origin/name validation, new/existing visitor paths, health route, welcome gate, authorized HTML, and static assets.
- Service-worker behavior matched the original across install, activate, ignored requests, navigation success/fallback, core cache hit/miss, and non-core assets.

No redesign, layout change, content change, interaction change, breakpoint change, or visual restyling was introduced.
