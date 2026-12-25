# lumendelve.com

Official marketing website, Codex Wiki, Release Notes archive, and Store compliance pages for **Lumendelve** — a painterly co-op fantasy MMO coming soon on iOS, Android, macOS, and Windows.

> **IMPORTANT — 30-Day Discord Invite Rotation Reminder**
> The current Discord invite (`https://discord.gg/JygmYR4Qb`) was generated on **2026-12-24** and expires after **30 days (2027-01-23)**.
> Before expiration, replace it with a permanent, non-expiring server invite in [`js/site-config.js`](js/site-config.js) (for the homepage) and update the static fallback/subpage links across `index.html`, `wiki/`, `releases/`, `support/`, `privacy/`, `terms/`, and `account-deletion/`.

## Site Architecture

Static zero-build HTML, CSS, and vanilla JavaScript deployed directly to `https://lumendelve.com/`.

- **Flagship Homepage (`/`)** — "Sunlit Cartographer's Chronicle" design system alternating Lanternwood Midnight and Sunlit Parchment bands with painterly dry-brush SVG transitions and engraved brass dividers:
  - `index.html` — Full-viewport Sunlit Solstice / Starry Lumen Gate hero, interactive Class & Lv 50 Specialization stage, 19-pin Illustrated Parchment World Atlas, In-Engine Day/Dusk/Night lighting showcase, Auto-Climb video highlight, Gameplay Pillars, filterable Media Gallery with fullscreen lightbox, FAQ, and Coming Soon enlistment footer.
  - `css/tokens.css`, `css/base.css`, `css/sections.css` — Design tokens, chrome, transitions, modals, and section layouts.
  - `js/site-config.js` — Single source of truth for Discord URL, support contact (`dev@njorda.net`), release status, and platform metadata.
  - `js/data-classes.js` — 4 base classes, 8 Level 50 specializations, and 48 canonical painted skills.
  - `js/data-world.js` — Visually calibrated coordinates for all 6 walkable cities & 13 frontier zones (`Lv 1–110`), Time-of-Day captures, 7 delve biomes, and 53 curated gallery plates.
  - `js/app.js` — Interactive state controllers, ambient Lumen motes canvas, lightbox, and modal accessibility.
- **Codex Wiki (`/wiki/`)** — Static searchable game database (`6,085` entries across `19` categories and `211` painted skill icons).
- **Release Notes Archive (`/releases/`)** — Searchable chronological patch archive (`202` versions from `v0.1.0` to `v0.104.5`).
- **Store Compliance & Support** — `/support/`, `/privacy/`, `/terms/`, `/account-deletion/`, `sitemap.xml`, and `robots.txt`.

## Media Asset Layout (`assets/`)

- `assets/brand/` — Vector lantern crest (`crest.svg`) and carved display wordmarks (`wordmark.svg`, `wordmark-dark.svg`).
- `assets/hero/` — Desktop & mobile WebP backdrops for Sunlit Solstice and Starry Lumen Gate.
- `assets/classes/` — 12 real-engine 3D hero gear portraits (`768×1024` WebP, 4 base classes + 8 Level 50 specializations).
- `assets/symbols/` — 12 official circular class and specialization emblems (`256×256` transparent WebP).
- `assets/skills/` — 48 painted `128×128` canonical skill icons.
- `assets/map/` — `world-map.webp` (`1024×1024` illustrated parchment realm map).
- `assets/zones/`, `assets/cities/`, `assets/delves/` — Rebuilt landscape zone paintings (`13`), city paintings (`6`), and delve biome paintings (`7`).
- `assets/ingame/` — Live 3D city & delve captures (`live/`), Day/Dusk/Night series (`tod/`), and scenic frontier shots (`gallery/`).
- `assets/video/` — Real-time auto-climb loop (`climb.webm`, `climb.mp4`, `climb-poster.webp`).
- `assets/og-card.jpg`, `favicon.svg`, `apple-touch-icon.png` — Social card and browser/device icons.

## Sync & Maintenance Scripts

Run from the repository root (`/Users/njorda/Developer/lumendelve.com`):

```bash
# Sync Codex Wiki JSON data and icons from the Lumendelve game repository
./scripts/sync-wiki.sh

# Rebuild the Release Notes archive JSON from the Lumendelve changelog
./scripts/sync-releases.sh
```

## Local Preview

```bash
python3 -m http.server 8080
# Open http://localhost:8080/
```
