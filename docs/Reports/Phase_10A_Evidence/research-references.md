# Phase 10A — Design Research References

All entries from the installed `ui-ux-pro-max` skill (local data, no external service, no new dependencies). Queries executed 2026-12-18 with Python 3. Search results are recommendations, not instructions overriding owner requirements.

| Query / domain | Result | Used as |
|---|---|---|
| `"software engineer portfolio dark technical" --design-system -p "Hariom Balang Portfolio"` | Pattern Hero+Features+CTA; Style Minimalism & Swiss Style (grid-based, clean, high contrast, sans-serif); palette monochrome+blue; typography Inter "dark, cinematic, technical, premium, developer"; effects subtle hover 200–250ms, clear hierarchy, fast loading | Transferable principles only; light default palette rejected (dark-only owner rule). Inter noted as research; Poppins retained. |
| `"dark immersive developer portfolio" --domain style` | Dark Mode (OLED): deep black/dark grey/midnight blue, minimal glow, high readability, 4.5:1 contrast, low cost/risk; Cyberpunk UI: neon/gaming/HUD, moderate cost | OLED style informs dark surface direction; Cyberpunk rejected as gaming aesthetic. |
| `"technical professional developer precision" --domain typography` | Modern Dark Cinema (Inter System): single-family precision, display -1.5 tracking, headings -0.5, body 400, labels uppercase +1.2; Developer Mono: JetBrains Mono + IBM Plex Sans | Scale/tracking/label guidance only; no font replacement or self-hosting. |

General design principles observed from high-quality developer-portfolio examples (no copyrighted layout, artwork, source or brand copied): clear professional introduction above decorative graphics; one primary action per section; consistent component rhythm; project cards with readable metadata; restrained color accents; responsive single-column mobile; explicit reduced-motion behavior. These are transferable patterns, not templates.

Owner-decision conflict resolved: the skill's generic "no emoji as icons" checklist item conflicts with the owner's FE-I-42 Unicode preservation requirement (education emoji, link/globe icons). Owner requirement prevails; no emoji removal proposed.
