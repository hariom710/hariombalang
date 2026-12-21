# Animation → Component Map — Phase 12E-A Baseline

Source inventory: 31 families (A01–A31) per `ANIMATION_PRESERVATION_REGISTER.md`. Comet tracked separately (experimental, not one of the original 31). Extraction impact is planned, not executed.

| Family | Current source | Extraction impact (12E-B/C/D) | Preserve |
|---|---|---|---|
| A01 Typewriter | Hero.jsx | `sections/Hero.jsx` path only | 7 roles, type 90 / delete 50 / delay 1500, loop, green |
| A02 Scroll dot | Hero.jsx | path only | y [0,24,0], 1.5 s repeat |
| A03 Section reveal | hoc/SectionWrapper.jsx + utils/motion.js | unchanged | once, amount .05, stagger |
| A04–A07 Variants | utils/motion.js | unchanged | textVariant/fadeIn/zoomIn/slideIn parameters |
| A08 Education entrance | About.jsx → cards/EducationCard.jsx | **12E-B** | spring .75, delay .15·i, x±60 |
| A09 Connector line | About.jsx → EducationCard | 12E-B | 1 s, delay .5+.3·i, height calc |
| A10 Node hover rotate | About.jsx → EducationCard | 12E-B | spring 200, scale 1.2, rotate 360, glow |
| A11 Pulse ring | About.jsx → EducationCard | 12E-B | 2 s easeInOut repeat |
| A12 Card hover lift | About.jsx → EducationCard | 12E-B | spring 300/20, scale 1.02, y −5 |
| A13 Gradient border | About.jsx → EducationCard (CSS index.css) | 12E-B | continuous, gradient opacity |
| A14 Floating particles | About.jsx → EducationCard | 12E-B | 6 particles, 2+i·.5 s, delay i·.3 |
| A15 Score badge glow | About.jsx → EducationCard | 12E-B | 2 s boxShadow repeat |
| A16 Highlight pop-in | About.jsx → EducationCard | 12E-B | staggered spring, scale 0→1 |
| A17 Bottom shimmer | About.jsx → EducationCard | 12E-B | 3 s linear, x −100→100% |
| A18 Completion badge | About.jsx → sections/About.jsx | 12E-B | 3 s sweep + spring scale |
| A19 Education CSS keyframes | index.css (About classes) | CSS unchanged | 5 keyframes, 3/6/3/3/3 s |
| A20 Timeline snake/border | index.css + Experience.jsx | path only (Experience→sections) | 4 s / 3 s, translateX |
| A21 Gradient border spin | index.css + CodingProfiles/Contact/Works/Certs | path only | 3 s linear conic, hover opacity |
| A22 Canvas loader spinner | index.css + Loader.jsx → canvas/Loader.jsx | 12E-D path only | 1.1 s infinite ease, stable portal |
| A23 Tilt effects | About/Experience/Works/Certs + Tilt.jsx → ui/Tilt.jsx | 12E-B defect fix + 12E-D path | max45, scale1, speed450, perspective 1000 |
| A24 Project/cert reveal | Works.jsx → Projects.jsx, Certificates → Certifications | 12E-C path only | spring, delay (i%3)·.5, .75 s, y up |
| A25 3D computer | canvas/Computers.jsx | stays | demand frameloop, desktop only (OD-05/19) |
| A26 13 technology balls | canvas/Ball.jsx + Tech.jsx → TechStack.jsx | 12E-C path only | Float 1.75/1/2, 13 balls, decals |
| A27 Earth | canvas/Earth.jsx + Contact.jsx | stays | autoRotate, OrbitControls, viewport prep, `xl:h-[620px]` |
| A28 Stars | canvas/Stars.jsx + utils/stars.js | stays | ~1666 points, rotation δ/10, δ/15 |
| A29 Social hover | Footer.jsx → layout/Footer.jsx | 12E-D path only | 300 ms, scale 1.25 (restored 12A) |
| A30 Nav hover | Navbar.jsx → layout/Navbar.jsx | 12E-D path only | color/background transitions |
| A31 Smooth scroll | index.css | unchanged | native scroll-behavior smooth |
| Comet (separate) | canvas/Comet.jsx + Comet.css | stays | single stable scheduler, 8–15 s, 1.5–2.5 s, tail 220–400, pending approval |

**Coverage note:** 20 animation browser tests exist; they do not provide independent runtime coverage for all 31 families (A04–A07, A13–A17, A19–A22 are assertion/source-level or partial). Retain documented PARTIAL statuses; do not claim full independent runtime coverage.
