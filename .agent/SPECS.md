# SportOcol Product Specifications

## Overview
- **Product**: Official marketing & consultancy showcase website for **SportOcol Sports Consultancy** (Malawi).
- **Primary Goal**: Present SportOcol as a bold, modern, trustworthy sport business consultancy—converting sporting bodies, institutes, and facility/sponsorship providers into inquiries.
- **Architecture**: Static multi-page web application (no build step required; deployable to GitHub Pages, Netlify, Vercel, or standard static hosting).

## Pages
| Page | File | Role |
| --- | --- | --- |
| Home | `index.html` | Brand poster hero, core philosophy, 3 featured services + interactive selector, audience showcase (carousel/tabs), Vision/Mission/Values, quick inquiry CTA |
| Services | `services.html` | Full catalog of all 11 consultancy services with category filters, live keyword search, and interactive detail drawer |
| About | `about.html` | Fulfils README "Coming soon: About us page" — SportOcol story, Vision/Mission/6 Core Values, New Year torch ethos, governance & target ecosystem |
| Contact | `contact_us.html` | Validated callback request form, office/contact directory, quick email/phone copy actions, and clear submission confirmation (mailto fallback until backend mailer is connected) |

## Brand Colors (Sampled from Uploaded Assets)
- **Primary Crimson (Logo "O" & Bar)**: `#9B2424`
- **Pulse Crimson (Christmas Card Red)**: `#E6213F`
- **Studio Alabaster (Light Poster / Card Base)**: `#EBEBEB`
- **Paper Off-White**: `#F5F4F1`
- **Obsidian Charcoal (Dark Poster Grid)**: `#111113`
- **Elevated Dark Surface**: `#1A1A1E`
- **Ink Black**: `#0E0E10`
- **Slate Steel Blue (New Year Card)**: `#4D879F`
- **Terracotta Track (New Year Card Lanes)**: `#CC5E4D`

## Verified Content Inventory

### Core Statements
- **Hero Headline**: `Chasing the Passion` / `Sports Consulting`
- **Hero Subcopy**: "While it may not seem like it when fans watch their favorite teams play, they are not watching a bunch of guys having fun, but rather watching a business function."
- **Vision**: "We strive to be the first 'Point-of-Call' for sport business solutions in Malawi."
- **Mission**: "To offer the most up-to-date, unmatched sporting and recreation experience to our Business Partners."
- **Values**: Integrity, Reliability, Inclusivity, Transparency, Accountability, Security.

### Full Services Catalog (11 Services)
1. **Sport Event Management** (`EVENTS`) — Competitions, Recreation, Tourism, Preparation. *(Original typo "Preperation" corrected.)*
2. **Strategic Plan Management** (`STRATEGY`) — Development, Implementation and Evaluation.
3. **Technology Management** (`PERFORMANCE`) — Athlete progress, Athlete performance report, Athlete efficiency.
4. **Media and Broadcast Contracts** (`COMMERCIAL`) — Presentations compilation, Public appearance overlook, Press releases management.
5. **Facilities' Management** (`INFRASTRUCTURE`) — Stadia and Arena, Sports Clubs: Designs, Construction, Maintenance, Upgrading, Rights Holding, Luxury Suites, Personal Seat Licenses.
6. **Sponsorship and Partnership Management** (`COMMERCIAL`) — Sourcing, Management, Servicing, Evaluating: Sustainability.
7. **Team Colour Management** (`BRANDING`) — Designs and Merchandising. *(Original spelling "Merchandizing" normalized.)*
8. **Sport Curricula** (`STRATEGY`) — Design and program reviews.
9. **Career Coaching** (`PERFORMANCE`) — Resume, cover letters, etc.
10. **Laws and Regulation Management** (`GOVERNANCE`) — Government, Religious bodies, Private organisations.
11. **General Management** (`GOVERNANCE`) — Organizational Structures of Governing Bodies, Human resource, Risks.

### Audience Pillars (3 Groups)
1. **Institutes** *(original typo "Institues" corrected)* — Government Departments, Education Institutions
2. **Sporting Bodies** — National Sport Organizations, Clubs & Professional Sports Leagues
3. **Providers** — Facilities' Owners, Sponsors and Partners

### Contact Details
- **Entity**: SportOcol Sports Consultancy
- **Postal Address**: P. O. Box 1738, Blantyre, Malawi
- **Email**: `sportocolsc@gmail.com`
- **Facebook**: `sportOcol265`
- **Phone (Contact page original)**: `+265 999 95 03 67`, `+265 884 52 38 12`
- **Phone (Footer original)**: `0999 950 367`, `+44 7495 130623`
- **Attribution**: Orbit Media (`https://facebook.com/orbitmediamw`)

> **Open Data Note**: The legacy `contact_us.html` listed `+265 884 52 38 12`, whereas the legacy footer listed `+44 7495 130623`. Both are preserved visibly in the contact section/footer until the owner confirms the preferred active numbers.

## Non-Functional Requirements
- **Performance**: Fast initial paint, no jQuery/Bootstrap JS overhead, lazy-loaded off-screen images.
- **Responsive Range**: Smooth layout from `320px` (compact phone) through `768px` (tablet), `1280px` (laptop), and `1920px+` (wide desktop).
- **Accessibility**: Semantic HTML5, keyboard-operable modals/filters/menus, WCAG AA contrast, `prefers-reduced-motion` support, descriptive alt text.
- **Legacy Bug Fixes**:
  - Fix broken CDN script typo (`https:cdnjs...` missing `//`) by eliminating unnecessary CDN dependencies.
  - Eliminate harsh image backgrounds interfering with text legibility (noted in original `README.md`).
  - Fix inconsistent header spanning & copyright years (`2021` vs `2023` → dynamic current year / 2027).
  - Replace non-functional dummy search icon button with a real instant search modal across pages & services.
