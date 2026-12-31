# SportOcol Features & Functions Registry

Tracks all UI features, JavaScript modules, and backlog items.

Status key: `DONE` · `IN_PROGRESS` · `PLANNED` · `BACKLOG`

| ID | Feature / Function | Page(s) | Status | Notes / Location |
| --- | --- | --- | --- | --- |
| F01 | Official SportOcol wordmark & standalone `O` mark (light + dark variants) | All | IN_PROGRESS | `images/brand/` |
| F02 | Custom faceless athletic illustrations fading into section backgrounds | Home, About, Services, Contact | IN_PROGRESS | `images/hero-athlete.png`, `athlete-dark.png`, `athlete-torch.png` |
| F03 | Sticky glass-editorial header with scroll state & crimson active indicator | All | IN_PROGRESS | `css/sportocol.css`, `js/sportocol.js` |
| F04 | Mobile slide-over navigation drawer with `Escape` & scroll lock | All | IN_PROGRESS | `initNav()` in `js/sportocol.js` |
| F05 | Global instant search overlay (`Ctrl+K` / `/`) indexing services, audiences, pages | All | IN_PROGRESS | `initSearch()` in `js/sportocol.js` |
| F06 | Hairline crimson scroll-progress rail & staggered reveal observer | All | IN_PROGRESS | `initScrollEffects()` in `js/sportocol.js` |
| F07 | ECG heartbeat pulse SVG divider & curved running-track lane motif | Home, About, Services | IN_PROGRESS | Inline SVG + CSS keyframes |
| F08 | Kinetic speckled torus rings backdrop (inspired by 3D dark grid poster) | Home, Services | IN_PROGRESS | Inline SVG/CSS dark poster panel |
| F09 | Horizontal sport ticker marquee echoing logo speed bars | Home | IN_PROGRESS | Pure CSS infinite track, pauses on hover/reduced-motion |
| F10 | Interactive Audience Switcher (`Institutes`, `Sporting Bodies`, `Providers`) with keyboard arrows | Home, Services | IN_PROGRESS | `initAudienceTabs()` in `js/sportocol.js` |
| F11 | Complete 11-service catalog with category filter chips & live search | Services | IN_PROGRESS | `initServicesCatalog()` in `js/sportocol.js` |
| F12 | Service detail slide-over drawer with `Inquire` deep-link pre-fill | Services | IN_PROGRESS | `openServiceDrawer()` in `js/sportocol.js` |
| F13 | Dedicated `About Us` page (Vision, Mission, 6 Values, Torch ethos, Ecosystem) | About | IN_PROGRESS | `about.html` (resolves README backlog) |
| F14 | Validated callback form with `?service=` & `?email=` prefill + mailto/copy summary | Contact | IN_PROGRESS | `initContactForm()` in `js/sportocol.js` |
| F15 | One-click copy-to-clipboard for email & phone numbers with toast notification | Contact, Footer | IN_PROGRESS | `initCopyButtons()` in `js/sportocol.js` |
| F16 | Footer quick-email handoff to Contact page & dynamic copyright year | All | IN_PROGRESS | `initFooterForm()` in `js/sportocol.js` |
| F17 | Subtle mouse/scroll parallax depth on hero athletic figure (desktop only) | Home | IN_PROGRESS | `initParallax()` in `js/sportocol.js` |
| F18 | Backend PHP/API mailer integration (replacing mailto handoff) | Contact | BACKLOG | Requires server hosting / Formspree / PHP endpoint |
| F19 | Affiliates / Partners showcase page | Affiliates | BACKLOG | Listed in original `README.md`; awaiting verified partner list |
| F20 | Theme toggle (Full Studio Light vs Obsidian Night default accent) | All | BACKLOG | Current design pairs alternating light `#EBEBEB` & dark `#111113` editorial bands |
