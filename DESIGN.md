# Design System (`DESIGN.md`) — Hariom Balang Portfolio

**Phase:** 08 — Premium Design System  
**Visual Direction (`OD-003`):** Evidence-First Engineering Dark Space Identity  
**Motion Directive (`OD-005` / `PR-17`):** **Preserve All Motion** — Retain original 3D scenes (`ComputersCanvas`, `13` interactive technology spheres, `EarthCanvas`, `StarsCanvas`), `Typewriter`, `Tilt`, Framer Motion entrances, and CSS animations at full speed under normal browsing, while honoring `prefers-reduced-motion: reduce`.

---

## 1. Semantic Color Tokens (`src/styles/tokens.css` & `tailwind.config.js`)

| Token | Hex / Value | Role | Measured Contrast |
|---|---|---|---|
| `--color-bg` | `#050816` | Primary deep-space canvas | — |
| `--color-surface` | `#10152B` | Secondary control & badge surface | — |
| `--color-surface-elevated` | `#151030` | Elevated section/timeline container | — |
| `--color-surface-card` | `#100D25` | Card surface fill | — |
| `--color-text` | `#F8FAFC` | Primary copy & headings | `19.07:1` on `#050816`, `17.24:1` on `#10152B`, `17.47:1` on `#151030` |
| `--color-text-muted` | `#B8C4D9` | Muted metadata, captions & badges | `11.34:1` on `#050816`, `10.25:1` on `#10152B`, `10.39:1` on `#151030` |
| `--color-accent` | `#6D28D9` | Primary CTA fill (`Resume`, submit actions) | `7.10:1` (`#FFFFFF` text — WCAG AAA pass, upgraded from `4.00:1`) |
| `--color-accent-hover` | `#5B21B6` | Primary CTA hover fill | `8.98:1` (`#FFFFFF` text — WCAG AAA pass) |
| `--color-accent-teal` | `#2DD4BF` | Technical highlight / secondary gradient anchor | `10.72:1` on `#050816` |
| `--color-accent-sky` | `#38BDF8` | Hero/sky highlight accent | `9.31:1` on `#050816` |
| `--color-focus` | `#60A5FA` | Keyboard `:focus-visible` indicator & caret tint | `7.85:1` on `#050816` |
| `--color-success` | `#4ADE80` | Inline status confirmation text/border | `10.35:1` on `#10152B` |
| `--color-error` | `#FCA5A5` | Inline validation/failure status text/border | `9.50:1` on `#10152B` |
| `--color-border` | `rgba(148, 163, 184, 0.24)` | Single-border card/surface outline | — |

---

## 2. Typography & Browser Surfaces (`src/index.css` & `src/styles.js`)

- **Font Family:** Self-hosted `"Poppins"` (`@fontsource/poppins` `400` and `700` subsets, zero external Google Fonts requests) with system fallback stack.
- **Scale & Hierarchy:**
  - Hero Display (`styles.heroHeadText`): `40px` -> `80px`, `font-black`, `leading-[98px]` on desktop, `text-wrap: balance`.
  - Section Heading (`styles.sectionHeadText`): `30px` -> `50px`, `font-black`, `text-wrap: balance`.
  - Subheading / Label (`styles.sectionSubText`): `15px` -> `18px`, `uppercase`, `tracking-wider`.
  - Body Copy: `16px`–`17px` base readability (`leading-[30px]`).
  - Numeric Consistency: `.tabular-nums` (`font-variant-numeric: tabular-nums`) available for metrics/dates/badges.
- **Browser Surfaces:** Themed `::selection`, `caret-color`, `:focus-visible` outlines (`2px solid var(--color-focus)`), and `text-underline-offset: 3px`.

---

## 3. Elevation, Radii & Reusable Primitives (`src/components/ui/`)

- **Radii:** `--radius-card: 16px`, `--radius-input: 10px`, `--radius-control: 9999px` (pills/CTAs).
- **Elevation Discipline:** Single-border (`var(--color-border)`) paired with scoped deep drop shadow (`var(--shadow-card)`).
- **Primitives Implemented (Zero New Third-Party UI Libraries):**
  - `Button`: Polymorphic `button` / `a` with `primary` (`7.10:1` contrast), `secondary`, and `ghost` variants + `sm`/`md`/`lg` sizing.
  - `Card`: Standardized surface card container with `--radius-card` and surface tokens.
  - `Badge`: Compact tabular pill tag with `>= 10:1` muted contrast.
  - `SectionHeading`: Uniform section eyebrow + `<h2>` header hierarchy.
  - `StatusBanner`: Accessible inline `role="status"` / `role="alert"` feedback component prepared for Phase 11 Contact reliability.
