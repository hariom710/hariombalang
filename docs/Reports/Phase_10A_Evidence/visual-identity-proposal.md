# Professional Visual Identity Proposal — Hariom Balang Software Engineer Portfolio

**Status: PROPOSAL. No design choice below is approved until the owner decides. No application file was changed.**

## Owner clarification (authoritative)

This is a personal **Software Engineer** portfolio for Hariom Balang — not an Apple website or product showcase. "Apple-inspired" in the master specification is interpreted strictly as transferable principles: strong typography, hierarchy, spacing, refined dark surfaces, purposeful whitespace, controlled motion, interaction polish. No Apple logos, product styling, marketing language or identity. The site keeps its own distinctive identity. This clarification does not permit removing animations, graphics, sections, assets or reducing quality.

## Research references (verified via installed ui-ux-pro-max skill, 2026-12-18)

| Reference | Source | Transferable observation |
|---|---|---|
| Minimalism & Swiss Style | skill `--design-system "software engineer portfolio dark technical"` | Grid-based, clean, high-contrast, sans-serif, functional; strong hierarchy and spacing. Default palette is light — rejected; principles only. |
| Modern Dark Cinema (Inter System) | skill `--domain typography "technical professional developer precision"` | Single-family precision system; Inter 700 display -1.5 tracking, 600 headings -0.5, 400 body, 500 uppercase labels +1.2. Mood: dark, cinematic, technical, premium, developer. |
| Developer Mono | skill typography | JetBrains Mono + IBM Plex Sans for code/technical emphasis; monospace accents for technical labels only. |
| Dark Mode (OLED) | skill `--domain style "dark immersive developer portfolio"` | Deep black/dark grey/midnight blue, minimal glow, high readability, 4.5:1+ contrast, low cost/risk. Fits dark-only requirement. |
| Cyberpunk UI | skill style query | Neon/gaming/HUD aesthetic — explicitly not appropriate for a professional engineering portfolio; rejected. |

External portfolio examples were evaluated only at the level of transferable principles (hierarchy, project showcasing, technical branding); no layout, artwork or source code was copied. No brand identity was adopted.

## Current palette (preserve section-specific colors)

Source-verified: primary `#050816`, secondary `#aaa6c3`, tertiary `#151030`, black-100 `#100d25`, black-200 `#090325`, white-100 `#f3f3f3`; violet `#915eff`, teal `#00cea8`; Google-style conic gradients (`#4285F4`, `#EA4335`, `#FBBC05`, `#34A853`) on rotating borders; green/cyan hero gradients. Education card gradients (blue/green, red/yellow, yellow/green) and per-section accents are identity elements — do not flatten into one color.

## Direction A — Professional Engineering

- **Rationale:** recruiter-first clarity; technical competence without spectacle overload.
- **Palette proposal:** bg `#070A13`, elevated `#111827`, primary action `#8B5CF6` → hover `#7C3AED`, secondary `#22D3EE`, accent `#34D399`, text `#F8FAFC`, muted `#94A3B8`, border `#1E293B`. Keep existing section gradients intact.
- **Typography:** retain Poppins (owner requirement); refine scale/weight/tracking only. Display 700–800 with -0.02em, headings 600–700, body 400 at 16–17px/1.6, labels 500 uppercase +0.08em.
- **Surfaces:** layered dark cards, 1px low-contrast borders, subtle elevation shadow, no heavy glass blur.
- **Hero:** name + "Software Engineer" eyebrow above typewriter; CTA row (Resume, Contact); 3D computer as right/below balance, never obscuring text.
- **Sections:** eyebrow → heading → one-line support → content; consistent container and 24/32/48px rhythm.
- **Animation:** preserve all 31 families with current timing; harmonize easing only after owner approval.
- **3D compatibility:** excellent — existing scenes remain, framed by calmer surfaces.
- **Responsive:** single-column mobile with CTA first; 8pt spacing scale.
- **Accessibility:** high contrast; visible focus; reduced-motion untouched.
- **Pros:** strongest recruiter first impression; lowest performance/implementation risk. **Cons:** less distinctive than immersive options.

## Direction B — Immersive Futuristic Engineering

- **Rationale:** memorable 3D-forward identity; cosmic/digital network atmosphere.
- **Palette proposal:** bg `#050914`, surface `#0E1526`, primary `#8B5CF6`, secondary `#22D3EE`, accent `#34D399`; restrained cyan/violet glows; existing Stars/gradient identity preserved.
- **Typography:** Poppins retained; slightly larger display, tighter tracking, mono technical labels (JetBrains Mono as an accent font only if licensed and justified — not approved here).
- **Surfaces:** dark translucent layers with minimal blur, thin luminous borders, controlled glow behind headings.
- **Hero:** typewriter and "Software Engineer" title over animated space/arcs; 3D object as centerpiece but text remains legible.
- **Sections:** subtle depth; each section one accent; cards with faint gradient edges.
- **Animation:** all families preserved; coordinate ambient motion so decorative effects do not compete with text.
- **3D compatibility:** strongest synergy with future Digital Network Earth and nebula concepts.
- **Responsive:** reduce decorative density on small screens only via layout, not by removing graphics; keep all canvases.
- **Accessibility:** glow must never reduce contrast; reduced-motion unchanged.
- **Pros:** most distinctive; aligns with owner's future 3D interests. **Cons:** higher GPU/CSS complexity and readability risk if overdone.

## Direction C — Technical Architecture

- **Rationale:** software-systems metaphor — structure, layers, modules, data flow.
- **Palette proposal:** bg `#080B14`, surface `#111827`, primary `#818CF8`, secondary `#22D3EE`, accent `#34D399`, borders `#1F2937`; semantic grid accents (indigo/cyan/green).
- **Typography:** Poppins retained; structured hierarchy; mono labels for stack, commits, architecture terms.
- **Surfaces:** grid/blueprint overlays, module-like cards, connector lines echoing the experience timeline.
- **Hero:** "Software Engineer" title with a systems-flow motif; 3D object inside a framed "system panel"; typewriter retained.
- **Sections:** clear information architecture; projects as modules; certificates as verified nodes.
- **Animation:** timeline connectors and nodes are natural heroes; preserve all families; no new motion density.
- **3D compatibility:** good; future architecture-ecosystem hero concept fits naturally.
- **Responsive:** grid collapses cleanly; connector lines adapt or hide only if decorative (never hide content).
- **Accessibility:** strong structure; focus states mirror module borders.
- **Pros:** distinctive and professional; communicates full-stack/systems thinking. **Cons:** risks looking diagram-heavy; needs restraint to stay recruiter-friendly.

## Recommended direction

**Direction A (Professional Engineering), with selective Direction B surface accents** is recommended: it best serves the primary audience (recruiters/hiring managers), carries the lowest readability and performance risk, and preserves every existing animation and 3D scene. Direction B's restrained cyan/violet depth can be adopted as an accent layer for the hero and contact section without making the whole site gaming-like. Direction C remains a strong alternative if the owner prefers a systems metaphor. This is a design judgment, not a measured performance result.

## Component styling principles (proposed, not implemented)

- Navbar: stable height, clear brand mark, visible active/underline state, consistent mobile menu.
- Buttons: primary filled with sufficient contrast; secondary outlined; resume button distinct; ≥44px touch targets.
- Headings: eyebrow (uppercase tracked) → bold heading → short support; one primary action per section.
- Education/Experience cards: keep gradients, glows and animations; harmonize padding and border radius only.
- Technology items: preserve 13 balls and decals; adjust surrounding label spacing only.
- Project/Certificate cards: consistent image aspect ratio and text rhythm; lazy loading preserved.
- Profiles: uniform card structure, no emoji-as-icon changes (FE-I-42 preserved).
- Form: labeled inputs, visible focus, inline status messages, existing validation unchanged.
- Footer/status/focus: consistent link hover and visible keyboard focus.

## Spacing/layout (proposed)

8pt base scale (8/16/24/32/48/64/96); fluid container `min(100% - 2*gutter, 1200px)`; section padding clamp 48–96px; card padding 20–28px; preserve `max-w-7xl` where it currently works; maintain 320–3840px coverage and live resize behavior.

## Future 3D concept comparison (evaluation only)

| Concept | First impression | SE relevance | Originality | Animation | Mobile | Complexity | Budget | Licensing |
|---|---|---|---|---|---|---|---|---|
| AI robot | High | High | Medium | High | Medium | High | 2–4 MB | must verify |
| Architecture ecosystem | High | Very high | High | Medium | Medium | High | 1–3 MB | procedural possible |
| Coding cube | Medium | High | Medium | Medium | High | Low | <1 MB | procedural possible |
| Futuristic processor | High | High | Medium | Medium | High | Medium | 1–3 MB | must verify |
| Robotic hand + digital core | Very high | Medium | High | High | Low–Medium | Very high | 3–6 MB | must verify |

No model selected, downloaded or integrated. Existing hero computer untouched.

## Digital Network Earth concept (not implemented)

Dotted/outlined continents; rotating globe; animated connection arcs; glowing nodes; travelling data particles; atmospheric rim; interactive rotation. Preserve current Earth behavior until a separately approved replacement phase. Procedural rendering is not assumed faster than GLTF.

## Animated space background concept (not implemented)

Preserve existing Stars. Add subtle nebula shader clouds, twinkling particles, depth/parallax, restrained violet/cyan accents; readable text; responsive; explicit reduced-motion handling. Background supports content, never dominates. No new shaders this phase.
