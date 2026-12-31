# SportOcol Agent Guide

This `.agent/` directory tracks specifications, scenarios, feature status, design tokens, and changes for the **SportOcol Sports Consultancy** web application (`d:\Coding\JavaScript\SportOcol`).

## Brand Identity Snapshot
- **Organization**: SportOcol Sports Consultancy
- **Tagline**: *Chasing the passion*
- **Positioning**: Malawi's First Sport Business Consulting Firm
- **Visual Direction**: Editorial-sport technical poster system merging:
  1. SportOcol wordmark (`SPORTOCOL` with underlined crimson `#9B2424` "O" + 4 speed bars)
  2. Greeting-card warmth & symbolism (crimson ECG heartbeat pulse, flame torch, steel-blue & terracotta curved running-track lanes, crisp serif display numerals)
  3. Contemporary graphic-poster precision (hairline grids, tabular micro-specs, bold condensed display type, high-contrast studio light `#EBEBEB` & obsidian dark `#111113` panels)
  4. Faceless athletic figures fading seamlessly into section backgrounds

## Working Rules for Agents
1. **Preserve real content**: Never invent fake testimonials, fake client logos, or fabricated phone numbers/addresses. Keep SportOcol's authentic copy from `SPECS.md`.
2. **Keep tracking files in sync**: Whenever a page, component, function, or service changes, update `FEATURES.md`, `SCENARIOS.md`, and `CHANGELOG.md`.
3. **Zero unnecessary bloat**: Pure semantic HTML5, modern CSS3 (`css/sportocol.css`), and modular vanilla ES6 JavaScript (`js/sportocol.js`). Avoid re-introducing jQuery, Bootstrap 4, or heavy slider plugins unless strictly required.
4. **Fluid responsiveness**: Design mobile-first (320px–1920px+). Every visual grid, hairline divider, and stat block must collapse gracefully on small screens without horizontal overflow.
5. **Faceless figure compositing**: Athletic illustrations must always fade smoothly into their parent section background (`mask-image` / CSS radial-linear edge gradients + `mix-blend-mode` where appropriate) and remain legible behind or alongside text. Never obscure body copy contrast.
6. **Motion restraint & ease**: Use consistent athletic easing curves (`--ease-sprint`, `--ease-glide`), keep animations GPU-composited (`transform`, `opacity`, `clip-path`, `stroke-dashoffset`), and strictly honor `prefers-reduced-motion: reduce`.
7. **Accessibility**: Maintain WCAG AA contrast, semantic landmarks, keyboard navigation (`Escape` to close modals/search/drawers, visible `:focus-visible` outlines), and proper ARIA attributes.
8. **Verify visually**: Always test key breakpoints (mobile ~390px, tablet ~768px, desktop ~1440px) and interactive flows before marking scenarios complete.

## File Map
| File | Purpose |
| --- | --- |
| `.agent/AGENT.md` | Agent instructions, conventions, and workflow rules |
| `.agent/SPECS.md` | Product specifications, brand data, palette, and constraints |
| `.agent/SCENARIOS.md` | User journeys and testable acceptance criteria |
| `.agent/FEATURES.md` | Living registry of site features, functions, and statuses |
| `.agent/DESIGN_SYSTEM.md` | Color tokens, typography, motion, layout, and motif rules |
| `.agent/CHANGELOG.md` | History of redesign milestones and updates |
