# Extraction / Refactor Plan — Phase 12E-A (for 12E-B … 12E-E)

Approved target (OD-21). No extraction is performed in 12E-A.

## About / Education extraction (12E-B)

Current: `About.jsx` (289 L) holds About intro, `ServiceCard`, education data, `EducationCard`, Education section, completion badge. All under one `SectionWrapper(About,"about")` producing one `<section>` with `#about` hash span.

**Behavior-preserving strategy:** keep `Education` as a child of `About` rendered at the exact same JSX position — do NOT add a second `SectionWrapper` and do NOT move Education into `App.jsx` (would change padding, animation context, spacing, anchors). A separate source file does not require a separate top-level DOM section.

- `constants/education.js`: the 3 records verbatim (B.Tech 2022–2026 CGPA 8.05; HSC 2020–2021 88%; SSC 2018–2019 94.00%). No content/scores/dates changed.
- `cards/EducationCard.jsx`: props `{edu,index}`, `useState` hover, A08–A17 animations (entrance x±60 0.75 s delay .15·i, connector height, node rotate 360 + glow, pulse ring 2 s, hover lift, gradient border, 6 particles, score glow, highlight pop-in, shimmer). Preserve `edu-timeline-node`, `edu-card`, `edu-gradient-border`, `edu-score-badge` CSS classes and `overflow-x-clip` container.
- `cards/ServiceCard.jsx`: props `{index,title,icon}`. **Separate defect commit (12E-B):** current malformed `<Tilt className="xs:w-[260px] w-full options={{...}}">` (options inside className string; `reduceMotion` undefined in scope) → correct to `usePrefersReducedMotion()` + `options={{max: reduceMotion ? 0 : 45, scale:1, speed:450}}` prop, className `xs:w-[260px] w-full`. Normal-motion Tilt behavior preserved; reduced-motion disables it explicitly.
- `sections/About.jsx` retains the `#about` wrapper, intro, services row (`gap-6 sm:gap-8`, max capacity), completion badge (A18), and renders `<Education/>` inline.

## Seven dedicated cards (12E-C)

| Card | Source | Props | Hooks | Animation | Key/class notes |
|---|---|---|---|---|---|
| ServiceCard | About | index,title,icon | usePrefersReducedMotion | fadeIn right, hover lift | rotating border; `xs:w-[260px]` |
| EducationCard | About | edu,index | useState | A08–A17 | `edu-*` CSS; connector |
| ExperienceCard | Experience | experience | — | timeline CSS A20 | VerticalTimelineElement; icon img |
| ProjectCard | Works | index,name,description,tags,image,source_code_link,live_demo_link | usePrefersReducedMotion | A24 fadeIn up + Tilt | direct flex child = `motion.div.responsive-portfolio-card`; Tilt `w-full h-full min-w-0` |
| CertificateCard | Certificates | index,name,issuer,date,description,tags,image,credential_link | usePrefersReducedMotion | A24 + Tilt | same wrapper contract; link rel noopener |
| ProfileCard | CodingProfiles | index,name,username,url,color,icon | — | fadeIn up + rotating border | direct flex child = `motion.a.coding-profile-card` (`min(100%,250px)`); 4/row desktop |
| FeedbackCard | Feedbacks | index,testimonial,name,designation,company,image | — | fadeIn spring | **keep inactive**; no content changes |

No BaseCard; no new wrapper elements; preserve motion.div/Tilt/anchor hierarchy; preserve keys.

## Section renames (12E-C/D)

- `Works.jsx` → `sections/Projects.jsx` (default export `Projects`).
- `Certificates.jsx` → `sections/Certifications.jsx` (default export `Certifications`).
- `Tech.jsx` → `sections/TechStack.jsx` (default export `TechStack`).
- `SectionWrapper(...,"works"|"certificates"|"tech")` anchors UNCHANGED; navLinks and all tests keep working. Update `App.jsx` and `components/index.js` imports. No compatibility wrappers needed if all references updated.

## Contact logic (12E-C)

- `hooks/useContactForm.js`: interface based on current implementation — state `{form,loading,notice,inFlight}`; `handleChange`, `handleSubmit`; uses `validateContactInput`, deferred `import('@emailjs/browser')`, env IDs, payload fields (from_name/to_name/from_email/to_email/message), duplicate guard, reset on success, error notice. Preserve all form fields, aria-busy, role=alert/status. No provider/context, no credential change, no real sends.
- Keep OD-20 career block in `Contact.jsx` unchanged. Keep Earth `xl:h-[620px]` and comet unchanged.

## Data separation (12E-C)

- `constants/education.js` (above); `constants/codingProfiles.jsx` (4 profiles with inline SVG icons + URLs verbatim). Keep `constants/index.js` existing exports and asset imports (re-export for compatibility if needed, no duplicate implementations). Static imports only; no runtime fetch.

## Canvas / UI relocation (12E-D)

- `Loader.jsx` → `components/canvas/Loader.jsx` (R3F/drei dependency). Update Ball/Computers/Earth imports from `../Loader` to `./Loader`.
- `Tilt.jsx` → `components/ui/Tilt.jsx`. Update About/Experience/Works/Certificates imports.
- Preserve Tilt perspective/max45/scale1/speed450/pointer handler; Loader stable Html portal.
- Update barrels (`components/index.js`, `canvas/index.js`), `App.jsx`, test imports, encoding-regression source paths. Verify 0 cycles after.

## Verification gates (12E-E)

Compare against Phase 12E-A cumulative baseline: build manifest (JS bytes/gzip, chunk count, requests), cold/warm/throttled loading medians, runtime DOM/canvas/animation, visual geometry, all 31 animation families, 112 protected assets, full functional/responsive/graphics/animation/live-responsive suites. No reproducible material regression; correct or revert responsible change.
