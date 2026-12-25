# lumendelve.com

Official website, Codex Wiki, Release Notes archive, and store compliance pages for **Lumendelve** — a co-op fantasy MMO coming soon to iOS, Android, macOS, and Windows.

> **Discord Invite Rotation Reminder**
> The current Discord invite (`https://discord.gg/JygmYR4Qb`) was generated on **2026-12-24** and expires after **30 days (2027-01-23)**.
> Replace it with a permanent invite in [`js/site-config.js`](js/site-config.js) and update static links in `index.html`, `wiki/`, `releases/`, `support/`, `privacy/`, `terms/`, and `account-deletion/`.

## Structure

Static HTML, CSS, and vanilla JavaScript deployed directly to `https://lumendelve.com/`:

- **Homepage (`/`)**:
  - `index.html` — Four-band visual showcase: full-viewport sunlit hero, interactive 4→8 Class & Level 50 Specialization tree with widescreen in-engine stage, interactive World showcase (6 cities, 13 field maps, calibrated world map), and Coming Soon closing banner with compact footer.
  - `css/tokens.css`, `css/base.css`, `css/sections.css` — Design tokens, base chrome/lightbox, and section styles.
  - `js/site-config.js` — Centralized Discord URL, support contact (`dev@njorda.net`), release status, and platform metadata.
  - `js/data-classes.js` — 4 starter classes, 8 Level 50 specializations, emblems, and 16:9 action shots.
  - `js/data-world.js` — 6 cities, 13 field maps (`Lv 1–110`), and calibrated world-map marker coordinates.
  - `js/app.js` — Header scroll state, mobile drawer, crossfading stage viewers, world tabs, map markers, and fullscreen lightbox.
- **Codex Wiki (`/wiki/`)** — Searchable game database (`6,085` entries across `19` categories).
- **Release Notes (`/releases/`)** — Chronological patch archive.
- **Compliance & Support** — `/support/`, `/privacy/`, `/terms/`, `/account-deletion/`, `sitemap.xml`, `robots.txt`.

## Media Assets (`assets/`)

- `assets/brand/` — Vector lantern crest (`crest.svg`) and display wordmark (`wordmark.svg`).
- `assets/hero/` — Desktop & mobile WebP art for the opening vista and closing gate banner.
- `assets/symbols/` — 12 circular class & specialization emblems (`256×256` transparent WebP).
- `assets/shots/specs/` — 12 widescreen (`1440×810` WebP) in-engine class & specialization shots.
- `assets/shots/cities/` — 6 player-free (`1440×810` WebP) in-engine city photographs.
- `assets/shots/maps/` — 13 player-free (`1440×810` WebP) in-engine field map photographs.
- `assets/map/world-map.webp` — Illustrated world map (`1024×1024` WebP).
- `assets/og-card.jpg`, `assets/emblem.png` — Social preview card and emblem.

## Sync Scripts

```bash
./scripts/sync-wiki.sh
./scripts/sync-releases.sh
```

## Local Preview

```bash
python3 -m http.server 8080
```
