# Dependency and Import Map — Phase 12E-A Baseline

Machine-readable local-import edges: `dependency-map.json`. Circular dependencies: **0** (`cycles.json`).

## Top-level flow

- `main.jsx` → `App.jsx`, `index.css`.
- `App.jsx` → `usePrefersReducedMotion`; sections: `Navbar`, `Hero`, `About`, `Experience`, `Tech`, `Works`, `Certificates`, `CodingProfiles`, `Contact`, `canvas/Stars`, `Footer`.
- `components/index.js` barrel exports Hero/Navbar/About/Tech/Experience/Works/Certificates/CodingProfiles/Contact/Footer + canvas barrel. (Barrel is defined; App imports files directly — no consumer risk found.)
- `canvas/index.js` barrel exports EarthCanvas/BallCanvas/ComputersCanvas/StarsCanvas from Earth/Ball/Computers/Stars.

## Section → dependency edges

| Section | Tilt | Canvas | Constants | Styles | Motion utils | hoc | Other |
|---|---|---|---|---|---|---|---|
| Hero | — | canvas (Computers) | — | styles | — | SectionWrapper | usePrefersReducedMotion, Typewriter |
| About | Tilt | — | services | styles | fadeIn, textVariant | SectionWrapper | useState, education data inline |
| Experience | Tilt | — | experiences | styles | textVariant | SectionWrapper | usePrefersReducedMotion, VerticalTimeline |
| Tech | — | canvas (Ball) | technologies | styles | fadeIn | SectionWrapper | — |
| Works | Tilt | — | projects | styles | fadeIn, textVariant | SectionWrapper | usePrefersReducedMotion, github asset |
| Certificates | Tilt | — | certificates | styles | fadeIn | SectionWrapper | usePrefersReducedMotion |
| CodingProfiles | — | — | inline profiles | styles | fadeIn, textVariant | SectionWrapper | — |
| Contact | — | canvas (Earth) + Comet | — | styles | slideIn | SectionWrapper | contactValidation, dynamic EmailJS |
| Navbar | — | — | navLinks | styles | — | — | assets |
| Footer | — | — | — | — | — | SectionWrapper | react-icons/fa |

## Card → Tilt / motion

- `ServiceCard` (in About), `ExperienceCard` (inline in Experience), `ProjectCard` (Works), `CertificateCard` (Certificates) use local `Tilt`.
- `ProfileCard` (CodingProfiles) is a `motion.a` with a rotating conic-gradient border (no Tilt).
- `FeedbackCard` (inactive Feedbacks) uses `motion.div` only.

## Canvas → Loader / utils

- `Ball`, `Computers`, `Earth` import `../Loader` (to be `./Loader` after relocation).
- `Ball`, `Earth`, `Stars` use `usePrefersReducedMotion`, `useWebGLRecovery`, `useNearViewport` (Ball & Earth).
- `Stars` uses `utils/stars`.
- `Comet` imports only `./Comet.css`.

## Dynamic imports / lazy loading

- `@emailjs/browser` is dynamically imported only on valid Contact submit (preserve).
- No `React.lazy`, no Suspense-per-section, no runtime module fetching.

## Side-effect imports

- `Experience.jsx` imports `react-vertical-timeline-component/style.min.css` (side-effect CSS — preserve import order).
- `Comet.jsx` imports `Comet.css` (side-effect).
- `main.jsx` imports `index.css`.

## Test references to source paths (update in 12E-D)

- `tests/component/Navbar.test.jsx` → `../../src/components/Navbar`
- `tests/component/Contact.test.jsx` → `../../src/components/Contact`
- `tests/e2e/encoding-regression.spec.js` → `src/components/About.jsx`, `src/components/Certificates.jsx`, `src/components/Works.jsx`
- All other tests target behavior/DOM, not filenames.

## Configuration compatibility

- `tailwind.config.js` content glob `./src/**/*.{js,jsx}` covers all proposed nested directories — no change needed.
- ESLint `files: ['**/*.js','**/*.jsx']` covers nested dirs; Node globals for tests/config — no change needed.
- Vitest/Playwright test discovery uses `tests/**` — relocation of `src` files does not affect discovery.
- No hardcoded `src/components/<name>` paths in `vite.config.js`, `postcss.config.js`, or Playwright configs.
