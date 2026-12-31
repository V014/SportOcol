# SportOcol Design System

Derived directly from the SportOcol logo, 2026 Christmas & 2027 New Year cards, and the two reference poster directions.

## Color Tokens
```css
--brand-crimson:     #9B2424;  /* Exact sampled logo "O" + bar */
--brand-crimson-dk:  #781919;  /* Hover / pressed state */
--brand-pulse:       #E6213F;  /* Christmas card neon pulse red */
--brand-slate:       #4D879F;  /* New Year card steel blue */
--brand-track:       #CC5E4D;  /* New Year card terracotta track */

--surface-studio:    #EBEBEB;  /* Studio gray light canvas (card & poster match) */
--surface-paper:     #F5F4F1;  /* Elevated light card */
--surface-white:     #FFFFFF;
--surface-obsidian:  #111113;  /* Dark technical grid canvas */
--surface-carbon:    #18181C;  /* Elevated dark card */

--ink-primary:       #0E0E10;
--ink-secondary:     #4A4A52;
--ink-muted:         #6C6C75;
--ink-on-dark:       #F4F4F2;
--ink-on-dark-muted: #A1A1AA;

--rule-light:        rgba(14, 14, 16, 0.14);
--rule-dark:         rgba(255, 255, 255, 0.12);
```

## Typography Pairing
Three purposeful voices echoing the posters and holiday cards:
1. **Display Condensed (`--font-display`)**: `Barlow Condensed` (700, 800, 900) — aggressive, athletic poster headlines (`SPORTOCOL`, section headers, stat numbers).
2. **Editorial Serif (`--font-serif`)**: `Instrument Serif` (400 / italic) — refined high-contrast numerals (`01`, `2027`, `11`) and emotional pull-lines matching the `25 Dec / Happy New Year` cards.
3. **Body UI (`--font-body`)**: `Plus Jakarta Sans` (400–700) — crisp, modern geometric readability.
4. **Technical Specs (`--font-mono`)**: `JetBrains Mono` (400, 500, 600) — hairline callouts, index numbers, coordinates, metadata tags (`tabular-nums`).

## Signature Visual Motifs
- **Four Speed Bars**: Derived from the SportOcol logo beneath the wordmark; used for hero dividers, active nav underlines, and section transitions.
- **Four Forward Chevrons (`>>>>`)**: Directly echoing SportOcol's grand-opening campaign posters; used as crisp kinetic accents beside display kickers, section headers, and action cues.
- **ECG Heartbeat Pulse**: Single glowing crimson line sweeping across transition dividers (Christmas card reference).
- **Curved Track Lanes (1–5) & Aerial Track Geometry**: Steel-blue & terracotta sweeping lane arcs framing the audience/CTA bands (New Year & grand-opening poster references).
- **Technical Poster Grid**: Subtle 48px–64px hairline gridlines on obsidian dark bands and studio light edges, paired with crisp flanking spec labels.
- **Photorealistic Anonymous Athletes**: Real documentary sports photography (macro track spike crops, monochrome stroboscopic sprinter on obsidian with crimson accent pop, relay baton handoff close-up, aerial overhead shadow track) faded cleanly into `#EBEBEB` light and `#111113` dark surfaces — zero cartoons or visible faces.

## Motion Language
- `--ease-sprint`: `cubic-bezier(0.22, 1, 0.36, 1)` — crisp launch, athletic deceleration.
- `--ease-glide`: `cubic-bezier(0.16, 1, 0.3, 1)` — silky drawers, tabs, and overlays.
- `--ease-snap`: `cubic-bezier(0.4, 0, 0.2, 1)` — fast button/hover micro-interactions.
- Reveal stagger: 50ms–70ms per sibling card, max 420ms total wait.
- Respects `@media (prefers-reduced-motion: reduce)` globally.

## Spacing & Radii
- Max container width: `1400px` with fluid side gutter `clamp(1.15rem, 3.5vw, 3.25rem)`.
- Corner language: crisp editorial architectural radii (`0px`–`4px` for technical panels/buttons, `20px`–`24px` exclusively on signature split highlight cards echoing the greeting cards).
- Vertical section rhythm: `clamp(4.5rem, 9vw, 8.5rem)`.
