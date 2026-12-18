# Phase 10A — Current Website Visual Audit

Source: production preview `http://localhost:4190/`, verified bundle `index-W2_rsX1K.js` / `index-i5w60DBr.css`, Chrome 159 headless, 2026-12-18. Screenshots in this directory: 01 hero desktop, 02 about/education desktop, 03 technology desktop, 04 contact desktop, 05 hero mobile, 06 about mobile.

| Area | Observed | Proposal (not applied) |
|---|---|---|
| Navbar | Handwritten logo + bold name, hamburger mobile; stable across widths | Keep; harmonize active state spacing |
| Hero | Large blue "Hi, I'm Hariom"; typewriter roles in green; animated arc background; 3D computer lower area | Add persistent "Software Engineer" eyebrow and Resume/Contact CTA in a future phase; keep all motion |
| About | Eyebrow/heading/support structure; long readable paragraph; service cards with 3D icons | Refine line-length and paragraph spacing only |
| Education | Three animated cards, correct Unicode icons/dashes (FE-I-42), gradient borders, particles | Preserve fully; harmonize card padding only |
| Experience | Timeline with travelling light, company logos | Preserve; no connector changes |
| Technology | 13 balls with correct logos, demand frameloop, SVG decals | Preserve; adjust surrounding label spacing only |
| Projects | Lazy images, tilted cards, gradient hover | Preserve; consistent image aspect ratio only |
| Certificates | Lazy cards, mock-free links, credential icons | Preserve |
| Profiles | Rotating gradient borders, correct icons | Preserve |
| Contact | Form with validation, Earth canvas, animated border | Preserve; harmonize input spacing only |
| Footer | Social links, animated capsule footer | Preserve |
| Global background | Stars + gradient accents | Preserve; no shader changes |

Cross-cutting: no overflow/overlap in captured states; typography consistent (Poppins 6 weights); dark-only; all animations present. No problem invented; no removal proposed. Mobile computer hidden is existing historical behavior — not a defect to "fix" with new restrictions.
