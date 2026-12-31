# SportOcol User Scenarios & Acceptance Criteria

## S1 — First Impression & Brand Discovery (Home)
- **Actor**: Executive at a national sport federation visiting on desktop (`1440px`) or mobile (`390px`).
- **Flow**: Lands on `index.html`, sees SportOcol wordmark, bold condensed hero headline, faceless athletic runner fading seamlessly into `#EBEBEB` studio background, hairline spec callouts, and ECG pulse accent.
- **Acceptance Criteria**:
  - Logo uses official SportOcol artwork cleanly without clipping or white boxes.
  - Primary CTA (`Explore Services` / `Request Consultation`) is visible above the fold on mobile and desktop.
  - Zero text overlaps unreadably over background artwork.
  - Horizontal scrollbar never appears at `320px`–`1920px`.

## S2 — Interactive Mobile Navigation
- **Actor**: Mobile user browsing on a phone.
- **Flow**: Taps menu trigger in sticky header → full-height sleek navigation drawer slides in smoothly → taps `Services` or presses `Escape` to dismiss.
- **Acceptance Criteria**:
  - `aria-expanded` updates cleanly.
  - Focus stays accessible and body scroll locks while open.
  - Active page link is highlighted with a crimson bar indicator.

## S3 — Global Quick Search Overlay
- **Actor**: Returning visitor looking for "Sponsorship" or "Stadium" info from any page.
- **Flow**: Clicks Search button (or presses `/` or `Ctrl+K`) → instant search overlay opens → types `"sponsor"` → sees live matching services, audience groups, and pages → selects result and jumps directly to the relevant section or drawer.
- **Acceptance Criteria**:
  - Works on every page (`index.html`, `services.html`, `about.html`, `contact_us.html`).
  - Empty query shows suggested quick links.
  - `Escape` or backdrop click closes overlay smoothly.

## S4 — Services Filtering & Detail Drawer (`services.html`)
- **Actor**: Club administrator comparing consultancy options.
- **Flow**: Filters all 11 services by category (`All`, `Events & Ops`, `Strategy & Gov`, `Performance`, `Commercial`, `Infrastructure`) and/or live search input → clicks any service card → slide-over detail drawer displays full scope, deliverables overview, ideal audience, and pre-filled `Inquire About This Service` link to `contact_us.html?service=...`.
- **Acceptance Criteria**:
  - Smooth transition animations when filtering/re-layouting cards.
  - Result counter updates accurately (e.g., `SHOWING 03 / 11`).
  - Clicking `Inquire About This Service` passes the service name via URL query param and pre-selects it in the contact form.

## S5 — Audience Showcase Interaction
- **Actor**: Sponsor or government stakeholder exploring whether SportOcol serves their sector.
- **Flow**: Switches smoothly between `01 Institutes`, `02 Sporting Bodies`, and `03 Providers` via interactive lane tabs or keyboard arrows (`←` / `→`).
- **Acceptance Criteria**:
  - Active tab animates crimson lane indicator cleanly.
  - Panel transitions smoothly with fade + subtle horizontal slide.
  - Works seamlessly via click, touch, and keyboard.

## S6 — Contact Callback Form & Direct Actions (`contact_us.html`)
- **Actor**: Potential partner submitting an inquiry.
- **Flow**: Lands on `contact_us.html` (optionally with `?service=...`), fills Name, Phone/Email, Service Topic, and Message → submits → client-side validation checks required fields and email syntax → displays crisp inline errors if invalid, or rich confirmation panel with one-click `Open in Email App` (`mailto:`) and `Copy Summary` actions.
- **Acceptance Criteria**:
  - No raw browser `alert()` popups.
  - Original broken `<textarea>Message </textarea>` default value replaced with true `placeholder`.
  - One-click copy buttons for phone/email show inline `"Copied"` toast feedback.

## S7 — Scroll Progress, Reveals & Reduced Motion
- **Actor**: User scrolling through sections, including users with vestibular sensitivity.
- **Flow**: Scrolls down any page → top hairline crimson progress bar tracks scroll, staggered poster cards/hairlines reveal gently via `IntersectionObserver`, and subtle runner parallax reacts smoothly on desktop.
- **Acceptance Criteria**:
  - With `prefers-reduced-motion: reduce`, reveals are instant, parallax is disabled, and pulse/ticker animations pause cleanly.
  - Content is always readable even if JS fails (`no-js` graceful fallback).

## S8 — Footer Quick Email CTA
- **Actor**: Visitor at the bottom of any page.
- **Flow**: Enters email in footer quick-reach field and clicks `Email Us` → validates email → redirects gracefully to `contact_us.html?email=...` (pre-filled) or opens confirmation toast.
- **Acceptance Criteria**:
  - Zero broken form reloads; valid email carries over seamlessly to contact page.
