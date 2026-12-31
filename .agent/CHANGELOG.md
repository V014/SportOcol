# SportOcol Changelog

## [2.1.1] — 2026-12-31 — Desktop Hero Headline Clearance Fix
### Fixed
- Moved desktop `.hero-poster__headline-wrap` out of `position: absolute` into its own full-width grid row (`grid-column: 1 / -1; grid-row: 1`) directly above the 3-column specs + track-spike photograph row so the image never blocks `"The Business Behind The Game"` or `"Chasing The Passion"`.
- Tightened desktop hero photo frame (`aspect-ratio: 4 / 3.7`, zero negative margins) and toned down parallax travel so the image stays cleanly framed on scroll.

## [2.1.0] — 2026-12-31 — Realistic Faceless Sports Photography Upgrade
### Changed
- Replaced all 3 cartoon/vector illustrations (`hero-athlete.jpg`, `athlete-dark.jpg`, `athlete-torch.jpg`) with authentic, non-cartoon sports photography cropped cleanly from SportOcol's grand-opening campaign posters plus a documentary relay baton exchange close-up:
  - `images/editorial/runner-spikes.jpg` (Home hero — low-angle calves & track spike sole on terracotta track)
  - `images/editorial/strobe-sprinter-crimson.jpg` (Home dark grid, Services hero, Contact card — real B&W stroboscopic sprinter color-graded with SportOcol crimson eye-bar & spikes)
  - `images/editorial/track-ribbon.jpg` (Home slate-blue Audience card — sculptural crimson ribbon track lanes 1–4)
  - `images/editorial/relay-baton.jpg` (Home ethos — documentary close-up of metallic relay baton handoff, zero faces)
  - `images/editorial/cleat-macro.jpg` (Services & About — hyper-detailed macro athletic cleat heel)
  - `images/editorial/track-bars.jpg` (About — terracotta track lanes ascending into growth bar-chart columns)
- Added SportOcol's signature 4-chevron (`>>>>`) forward speed badge matching the grand-opening campaign posters.
- Updated `.agent/AGENT.md`, `.agent/DESIGN_SYSTEM.md`, and `.agent/FEATURES.md` to codify photorealistic anonymity guidelines.

## [2.0.0] — 2026-12-31 — Modern Sporty Redesign
### Added
- Created `.agent/` documentation workspace (`AGENT.md`, `SPECS.md`, `SCENARIOS.md`, `FEATURES.md`, `DESIGN_SYSTEM.md`, `CHANGELOG.md`).
- Imported official SportOcol wordmark & standalone underlined-`O` brand mark into `images/brand/` (trimmed dark-on-light and light-on-dark transparent variants).
- Generated custom faceless athletic editorial illustrations designed to fade cleanly into studio light (`#EBEBEB`) and obsidian dark (`#111113`) backgrounds.
- Added unified design system stylesheet (`css/sportocol.css`) and modular vanilla JS controller (`js/sportocol.js`).
- Added new `about.html` page (completing README "Coming soon: About us page").
- Added global instant search overlay (`Ctrl+K` / `/`), interactive audience lane switcher, filterable 11-service catalog with slide-over detail drawer, validated callback form with URL pre-fill and one-click copy/mailto actions, scroll progress rail, ECG pulse & track-lane SVG motifs, and kinetic dark grid poster band.

### Changed
- Rebuilt `index.html`, `services.html`, `contact_us.html`, and `README.md` with fluid mobile-to-wide-desktop layouts.
- Replaced legacy heavy stack (jQuery, Bootstrap 4, `plugin.js`, mCustomScrollbar, broken `https:cdnjs` link) with zero-dependency modern HTML5/CSS3/ES6 JS.
- Corrected copy typos (`Institues` → `Institutes`, `Preperation` → `Preparation`, `Merchandizing` → `Merchandising`, broken `<textarea>Message </textarea>` default value, inconsistent copyright years).

### Preserved
- Legacy `css/`, `js/`, and `icon/` files left untouched for safe rollback reference unless removed later; all authentic SportOcol brand copy and contact details preserved.
