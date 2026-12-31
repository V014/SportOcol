# SportOcol Features & Functions Registry

Tracks all UI features, JavaScript modules, and backlog items.

Status key: `DONE` · `IN_PROGRESS` · `PLANNED` · `BACKLOG`

| ID | Feature / Function | Page(s) | Status | Notes / Location |
| --- | --- | --- | --- | --- |
| F01 | Official SportOcol wordmark & standalone `O` mark (light + dark variants) | All | DONE | `images/brand/` |
| F02 | Custom faceless athletic illustrations fading into section backgrounds | Home, About, Services, Contact | DONE | `images/hero-athlete.jpg`, `athlete-dark.jpg`, `athlete-torch.jpg` |
| F03 | Sticky glass-editorial header with scroll state & crimson active indicator | All | DONE | `css/sportocol.css`, `js/sportocol.js` |
| F04 | Mobile slide-over navigation drawer with `Escape` & scroll lock | All | DONE | `initNav()` in `js/sportocol.js` |
| F05 | Global instant search overlay (`Ctrl+K` / `/`) indexing services, audiences, pages | All | DONE | `initSearch()` in `js/sportocol.js` |
| F06 | Hairline crimson scroll-progress rail & staggered reveal observer | All | DONE | `initScrollEffects()` in `js/sportocol.js` |
| F07 | ECG heartbeat pulse SVG divider & curved running-track lane motif | Home, About, Services | DONE | Inline SVG + CSS keyframes |
| F08 | Kinetic speckled torus rings backdrop (inspired by 3D dark grid poster) | Home, Services | DONE | Inline SVG/CSS dark poster panel |
| F09 | Horizontal sport ticker marquee echoing logo speed bars | Home | DONE | Pure CSS infinite track, pauses on hover/reduced-motion |
| F10 | Interactive Audience Switcher (`Institutes`, `Sporting Bodies`, `Providers`) with keyboard arrows | Home, Services | DONE | `initAudienceTabs()` in `js/sportocol.js` |
| F11 | Complete 11-service catalog with category filter chips & live search | Services | DONE | `initServicesCatalog()` in `js/sportocol.js` |
| F12 | Service detail slide-over drawer with `Inquire` deep-link pre-fill | Services | DONE | `openServiceDrawer()` in `js/sportocol.js` |
| F13 | Dedicated `About Us` page (Vision, Mission, 6 Values, Torch ethos, Ecosystem) | About | DONE | `about.html` (resolves README backlog) |
| F14 | Validated callback form with `?service=` & `?email=` prefill + mailto/copy summary | Contact | DONE | `initContactForm()` in `js/sportocol.js` |
| F15 | One-click copy-to-clipboard for email & phone numbers with toast notification | Contact, Footer | DONE | `initCopyButtons()` in `js/sportocol.js` |
| F16 | Footer quick-email handoff to Contact page & dynamic copyright year | All | DONE | `initFooterForm()` in `js/sportocol.js` |
| F17 | Subtle mouse/scroll parallax depth on hero athletic figure (desktop only) | Home | DONE | `initParallax()` in `js/sportocol.js` |
| F18 | Backend PHP/API mailer integration (replacing mailto handoff) | Contact | BACKLOG | Requires server hosting / Formspree / PHP endpoint |
| F19 | Affiliates / Partners showcase page | Affiliates | BACKLOG | Listed in original `README.md`; awaiting verified partner list |
| F20 | Theme toggle (Full Studio Light vs Obsidian Night default accent) | All | BACKLOG | Current design pairs alternating light `#EBEBEB` & dark `#111113` editorial bands |
