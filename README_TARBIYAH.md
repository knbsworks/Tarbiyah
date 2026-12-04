# Tarbiyah v2.48 — Qurʾān Settings Clone

- Rebuilt Listen & Reflect as a restrained Settings-style workspace with four primary destinations: Library, Saved, Playback and Sources.
- Library keeps Qurʾān, Duʿāʾ, Reminders and All, with search, quick Surah ranges, a dedicated vertically scrollable Surah list, selected-Surah view, progress, bookmarks/favourites and reciter selection.
- Saved and Playback use nested left navigation so only one focused task is visible at a time.
- Preserved the Quran.com reciter catalogue, playback speed, repeat, volume, autoplay, translation modes and sleep timer.
- Removed repeated labels, decorative reciter initials and duplicate navigation while retaining the underlying controls and IDs.
- Uses a dedicated `quran-workspace.css` rather than accumulating another override block in the main stylesheet.
- Desktop, tablet and mobile spacing/scroll behavior are explicitly defined.
- The persistent bottom Apple-style player, `core-ui.js`, and `sticky-app-runtime.js` remain unchanged.

# Tarbiyah v2.42 — Mindful Qurʾān Workspace

- Rebuilt Listen & Reflect around the Tarbiyah Core Panel / Settings visual language.
- Preserved search, four library modes, three reciters, the one-line Surah rail, quick ranges, continue listening, bookmarks, favourites, recent history, repeat, translation, volume, speed, autoplay, translation style and sleep timer.
- Removed the previous large in-section player treatment; playback options now live in curated Settings-style rows.
- The persistent Apple-style bottom player remains byte-for-byte unchanged in HTML and its JavaScript files are unchanged.
- Responsive desktop, tablet and mobile layouts are included.

# Tarbiyah v2.39 — Qurʾān Workspace

- Rebuilt the Listen & Reflect Qurʾān experience around an immediately accessible 114-Surah library.
- Preserved every existing listening feature and control.
- Added compact Surah rows, Surah-number search, clearer reciter selection, progress hierarchy, and responsive desktop/mobile organisation.
- The persistent Apple-style bottom player is intentionally unchanged in design, markup, controls, and behaviour.

# Tarbiyah v2.35 — Detached Masjid Reveal Icon

- Restored the original 🕌 masjid icon on the Ṣalāh Progress reveal band.
- The icon is absolutely positioned outside the centered text track, so it cannot disturb the title/hint alignment.
- Kept `Ṣalāh Progress · Tap to reveal` mathematically centered as the canonical text unit.
- Increased `Tap to reveal` size and weight for clearer balance with the title.
- Quote cycling, 3D flip and the reverse-face progress system are unchanged.

# Tarbiyah v2.34 — Reveal Front Clean Alignment

This build removes the accumulated reveal-front alignment experiments and rebuilds the front of the Ṣalāh Progress band as one clean text-only track.

- No masjid icon.
- One centered row: Ṣalāh Progress · Tap to reveal.
- Larger, clearer typography.
- Shared vertical geometry on desktop and mobile.
- Existing 3D flip, reverse face, quote system, Settings, Explore and Atmosphere are unchanged.


## v2.48 Qurʾān Settings clone
Listen & Reflect now uses the existing Settings panel interaction and spacing system rather than a separate Qurʾān UI architecture.


## Icon refresh
All legacy favicon/PWA icon assets and the old inline SVG favicon were removed. The site now uses one aligned Tarbiyah Arabic artwork across browser favicon, Apple touch icon, PWA icons, and the maskable app icon.


## Canonical icon sweep
The approved aligned Tarbiyah Arabic mark is the only active site/app identity asset. It is wired through all favicon sizes, ICO, Apple touch icon, PWA any/maskable icons, PWA shortcut icons, install previews, the welcome gate, Windows tile metadata, and social preview metadata. Legacy icon filenames were removed to avoid stale browser/PWA cache reuse.
