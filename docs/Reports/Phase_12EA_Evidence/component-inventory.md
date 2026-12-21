# Component Inventory — Phase 12E-A Baseline

Source files: **35** · Total lines: **3,512** · Total bytes: **115,322** (JS/JSX/CSS under `src/`). Machine-readable detail: `component-inventory.json`.

## Source files and responsibilities

| File | Lines | Exports | Responsibility | Proposed destination |
|---|---|---|---|---|
| `src/App.jsx` | 57 | default | Section composition, hash scroll | stays (`src/App.jsx`) |
| `src/main.jsx` | 11 | — | React root + CSS import | stays |
| `src/styles.js` | 17 | styles | Shared heading/eyebrow classes | stays |
| `src/index.css` | 603 | — | Tokens, keyframes, responsive card CSS | stays |
| `src/components/index.js` | 28 | Hero, … | Component barrel | keep, update imports |
| `src/components/Navbar.jsx` | 117 | default | Nav + mobile menu | `components/layout/Navbar.jsx` |
| `src/components/Footer.jsx` | 73 | default | Social links + copyright | `components/layout/Footer.jsx` |
| `src/components/Hero.jsx` | 71 | default | Hero text, typewriter, computer | `components/sections/Hero.jsx` |
| `src/components/About.jsx` | 289 | default | About intro + ServiceCard + Education data/card/section + completion badge | split into `sections/About.jsx`, `sections/Education.jsx`, `cards/ServiceCard.jsx`, `cards/EducationCard.jsx`, `constants/education.js` |
| `src/components/Experience.jsx` | 92 | default | Timeline + ExperienceCard | `sections/Experience.jsx`, `cards/ExperienceCard.jsx` |
| `src/components/Tech.jsx` | 42 | default | Tech Stack heading + 13 balls | `sections/TechStack.jsx` (rename) |
| `src/components/Works.jsx` | 114 | default | Projects heading + ProjectCard | `sections/Projects.jsx` (rename), `cards/ProjectCard.jsx` |
| `src/components/Certificates.jsx` | 116 | default | Certifications heading + CertificateCard | `sections/Certifications.jsx` (rename), `cards/CertificateCard.jsx` |
| `src/components/CodingProfiles.jsx` | 116 | default | Profiles heading + ProfileCard + inline profile data | `sections/CodingProfiles.jsx`, `cards/ProfileCard.jsx`, `constants/codingProfiles.jsx` |
| `src/components/Contact.jsx` | 181 | default | Career block + Contact form + Earth/comet | `sections/Contact.jsx`, `hooks/useContactForm.js` |
| `src/components/Feedbacks.jsx` | 73 | default | Testimonials (inactive/unmounted) | `sections/Feedbacks.jsx`, `cards/FeedbackCard.jsx` — keep inactive |
| `src/components/Tilt.jsx` | 45 | Tilt | Pointer tilt UI wrapper | `components/ui/Tilt.jsx` |
| `src/components/Loader.jsx` | 37 | default | R3F canvas loader (Html portal) | `components/canvas/Loader.jsx` |
| `src/components/canvas/Computers.jsx` | 100 | default | 3D computer (desktop only) | `components/canvas/Computers.jsx` |
| `src/components/canvas/Earth.jsx` | 67 | default | Rotating Earth, viewport-aware | stays |
| `src/components/canvas/Ball.jsx` | 109 | default | Technology ball, decal rasterization | stays |
| `src/components/canvas/Stars.jsx` | 69 | default | Starfield | stays |
| `src/components/canvas/Comet.jsx` | 98 | default | Experimental comet (stable scheduler) | stays |
| `src/components/canvas/Comet.css` | 156 | — | Comet keyframes | stays |
| `src/components/canvas/index.js` | 7 | EarthCanvas, … | Canvas barrel | keep, update Loader import paths |
| `src/hoc/SectionWrapper.jsx` | 26 | default | max-w-7xl section wrapper + hash span | stays |
| `src/hoc/index.js` | 4 | SectionWrapper | HOC barrel | stays |
| `src/constants/index.js` | 450 | navLinks, services, … | All data records | keep exports; extract education/codingProfiles |
| `src/assets/index.js` | 81 | logo, … | Asset re-exports | stays |
| `src/utils/motion.js` | 88 | 5 variants | Framer variants | stays |
| `src/utils/contactValidation.js` | 29 | validateContactInput | Form validation | stays (hook uses it) |
| `src/utils/stars.js` | 10 | createStarPositions | Star geometry | stays |
| `src/utils/useNearViewport.js` | 65 | useNearViewport | Viewport-aware prep | stays |
| `src/utils/usePrefersReducedMotion.js` | 24 | usePrefersReducedMotion | Live reduced-motion | stays |
| `src/utils/webglRecovery.js` | 47 | useWebGLRecovery | Context loss/restore | stays |

## State / effects / animation ownership

- Stateful components: `About.jsx` (EducationCard hover), `Contact.jsx` (form/loading/notice/inFlight), `Comet.jsx` (active + refs), `Computers.jsx` (isMobile), `Tilt.jsx` (ref), hooks (`usePrefersReducedMotion`, `useNearViewport`, `useWebGLRecovery`).
- Motion: `About`, `Experience`, `Tech`, `Works`, `Certificates`, `CodingProfiles`, `Contact`, `Hero`, `SectionWrapper`, `utils/motion.js`.
- Canvas: 5 canvas components + Loader; canvas barrel; Stars mounted at App level; Earth/Ball viewport-aware.
- Reduced-motion: `About` (via Tilt misuse — see ISSUE_REGISTER), `Hero`, `Ball`, `Earth`, `Stars`, `Experience`, `Works`, `Certificates`, `usePrefersReducedMotion`.
- Assets: `constants/index.js`, `Navbar`, `Works`, all canvas components (GLTF/textures), `assets/index.js`.
