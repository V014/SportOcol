# SportOcol Sports Consultancy

Official website for **SportOcol** — Malawi's first sport business consulting firm (*"Chasing the passion"*).

Redesigned with a modern, fluid, mobile-to-desktop editorial-sport system inspired by the SportOcol logo, 2026/2027 holiday card designs, technical grid posters, and faceless fading athletic illustrations.

## Pages
- `index.html` — Hero poster, ECG heartbeat divider, dark kinetic grid core services showcase, interactive audience lane switcher, torch ethos & Vision/Mission/Values, CTA band.
- `services.html` — Full 11-service catalog with category filter chips, live keyword search, and slide-over detail drawer.
- `about.html` — Brand story, Vision, Mission, and 6 Core Values.
- `contact_us.html` — Validated callback request form (with `?service=` and `?email=` pre-fill), mailto/copy summary handoff, and one-click copy contact directory.

## Key Features
- Zero runtime dependencies (pure semantic HTML5, modern CSS3, vanilla ES6 JS)
- Global instant search overlay (`Ctrl+K` / `/`)
- Responsive slide-over mobile drawer navigation
- Scroll progress rail, staggered reveal animations, subtle desktop parallax
- Full `prefers-reduced-motion: reduce` support and WCAG-conscious contrast
- Official SportOcol brand marks stored in `images/brand/`

## Project Tracking (`.agent/`)
See the `.agent/` folder for living documentation:
- `.agent/AGENT.md` — Agent conventions and working rules
- `.agent/SPECS.md` — Brand palette, verified content inventory, and specs
- `.agent/SCENARIOS.md` — User journeys and acceptance criteria
- `.agent/FEATURES.md` — Feature/function status registry
- `.agent/DESIGN_SYSTEM.md` — Color, typography, motif, and motion tokens
- `.agent/CHANGELOG.md` — Redesign history

## Remaining Backlog
- Connect a live server mailer (PHP / Formspree / API endpoint) for `contact_us.html`
- Add verified Affiliates / Partners page once partner list is confirmed
- Confirm preferred active phone numbers (see note in `.agent/SPECS.md`)
