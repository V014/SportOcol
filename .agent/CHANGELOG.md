# SportOcol Changelog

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
