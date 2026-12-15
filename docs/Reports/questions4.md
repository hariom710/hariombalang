## Final verification (read first)

- **All three required documents were unavailable.** `docs/` does not exist; repository glob found only `README.md`. I used the Round 1–3 reports in conversation as the historical record.
- **All 50 questions (151–200) are answered.** **No source, documentation, configuration, dependency, asset, branch, or Git state was modified.** No commit/push/deploy, no contact message submitted. Temporary screenshots and browser artifacts were created inside the ignored `.playwright-mcp/` folder. Working tree remains clean at `7f3a0c9`.
- **Skills inspected:** the available skill list; **loaded and used:** `design-taste-frontend`, `impeccable` (critique rubric), `ui-ux-pro-max` (design-system and domain searches). **Browsers:** Chromium 158 only. **Screenshots:** 5 captured and visually read. **No real user testing.** **Resume:** not in repository; external Google Drive PDF (`Hariom_Balang_Resume1.pdf`) required sign-in and was not retrievable — treated as unverified.

---

# Hariom Balang Portfolio — Round 4 Report (Questions 151–200)

## Section Q — Visual Identity and Design Quality

### Question 151 — Complete Visual Design Audit

**Desktop (1440×900, screenshot `.playwright-mcp/r4_desktop_hero_settled.png`).** The hero reads: small square logo + "Hariom Balang" top-left; About/Work/Contact + purple pill "Resume" top-right; giant blue-gradient `Hi, I'm Hariom` at x≈245,y≈230; a smaller green typewriter line; a 3D RGB gaming PC with code editor on monitor occupying the lower-centre/right; dark navy background with a wide violet wave-line pattern (`herobg.png`, 930 kB). Visual quality is competent and visually striking; the typed role line was captured mid-cycle as "Ethical H" and earlier as "Dja" — the professional identity is never statically displayed. The computer model is partially cut by the viewport bottom and load spinner showed "0.00%" at ~1–2 s.

**Mobile (390×844, screenshot `.playwright-mcp/r4_mobile_390.png`).** H1 wraps to two lines ("Hi, I'm / Hariom"), typewriter shows "Dj", no 3D computer (disabled ≤768), large empty middle area, scroll indicator near bottom, and a **visible horizontal scrollbar** at bottom (the measured 36 px overflow from Round 3). Navigation collapses to a hamburger icon.

**Other sections (screenshots `r4_desktop_about.png`, `r4_desktop_projects.png`).** Captured 1.5 s after scroll, headings and cards were still at near-zero opacity (mid-animation); opacity measured 1 after 2.5 s — so content is temporarily invisible during scroll, a perception issue, not a permanent defect. Project card screenshot shows a real EVOptima dashboard image, title wrapping to 3 lines, dark card with cyan gradient border on hover.

**Strengths:** distinctive 3D hero, strong typographic scale, consistent dark palette, real project imagery, clear card structure, smooth animation feel.
**Weaknesses (objective):** 36 px mobile overflow; hero identity depends on transient typewriter text; mid-scroll content invisibility; 16 WebGL contexts; 930 kB unoptimised hero background; unnamed icon controls.
**Weaknesses (subjective):** template-typical composition (template-like hero + balls + timeline + stars), violet/lavender accent, emoji-as-icons, many simultaneous gradient/glow effects.
**Classification:** objective defects listed above are Verified; taste observations are Subjective Design Recommendations. **Limitations:** screenshots are single frames, not video; no real user testing.

---

### Question 152 — First-Impression and Five-Second Assessment

**Heuristic assessment using actual rendered page; no participants involved.**
Visible within 5 s: name (`Hi, I'm Hariom` + navbar "Hariom Balang") — **yes**; Resume CTA — **yes**; Contact nav — **yes**; 3D computer — **yes after ~3–6 s** (spinner at 0.00% earlier).
Not reliably visible: professional specialization (only in typewriter, captured as "Dja"/"Ethical H" mid-cycle); experience level (no "Trainee Analyst at Capgemini" on first screen); skills (below fold); major achievements (below fold); evidence of engineering capability (the 3D model and code-editor monitor signal technical interest but not specific capability).
**Distraction:** the typewriter and 3D loader consume attention without delivering stable facts. **Recommendations:** add one static line under H1 ("Software Engineer · Python · .NET · Applied ML — Trainee Analyst at Capgemini"), pin one hard fact (e.g. "B.Tech Computer Technology, YCCE 2026"), keep Resume + Contact as two visible CTAs. **Verification:** Heuristic Assessment. **Limitations:** not user testing.

---

### Question 153 — Personal Brand Identity

Current site projects many roles: Django Developer, Ethical Hacker, Python Developer, .Net Developer, ML Engineer, Cloud & DevOps Engineer, Learner (`Hero.jsx:23`), plus services Cloud & DevOps, Python, AI/ML, Ethical Hacking (`constants/index.js:52–69`), and experience at Capgemini, Infosys Springboard, SmartBridge, ISRO, Microsoft/Edunet.
**Supported by evidence:** Python/Django (EVOptima, Crypto Manager, Infosys internship), ML (EVOptima models, ISRO geodata, Edunet AI), .NET/C# (Capgemini entry), Cloud/DevOps (Capgemini Git/Docker/CI-CD), backend/full-stack (Capgemini + projects). **Weakly supported:** "Ethical Hacker" as a *professional identity* — only an EC-Council EHE course certificate; no professional role or project evidence. "Research and innovation" — patent filing is self-reported without documentation.
**Primary/secondary candidates (owner approval required):** primary "Software Engineer — backend & applied ML"; secondary "Python / .NET / cloud-native development". Keep ethical hacking as a certified interest, not a headline role. **Verification:** Partially Verified; positioning is a Subjective Design Recommendation. **Limitation:** cannot confirm owner's intended career direction.

---

### Question 154 — Originality and Template-Like Appearance

The repository README explicitly states the site is built from the well-known React + Three.js developer-portfolio template pattern ("A colorful, animated personal portfolio..." with hero computer, floating skill balls, vertical timeline, stars, Earth contact) — the structure matches that template closely: `Computers.jsx`, `Ball.jsx`, `Stars.jsx`, `Earth.jsx`, `SectionWrapper`, `styles.js` class strings. These file names and compositions are characteristic of a widely reused open-source portfolio template. No explicit attribution to a specific template author appears in the repository, so I make **no plagiarism or licensing accusation**.
**Template-like signals:** giant "Hi, I'm X" hero; 3D computer with code monitor; floating icosahedron tech balls; vertical timeline; purple `#915eff`; stars background; Earth in contact; scroll-reveal sections. The identity (`logo.svg`, custom content, wave background, Google-coloured gradients in education/coding cards) adds some differentiation.
**Originality improvements without losing function:** replace the hero with a project-led or editorial composition; replace 13 balls with categorized skill evidence; use the owner's real project screenshots as primary visuals; adopt a non-default accent and typography; keep at most one signature 3D moment. **Verification:** Verified structure; originality judgment is Subjective Design Recommendation.

---

### Question 155 — Professional Design Direction Alternatives

Five directions (all compatible with prior engineering constraints):

1. **Premium minimalist engineering portfolio** — near-white/ink or deep navy, one accent, Archivo/Space Grotesk or Inter, grid-based, type-led hero, project screenshots large, no 3D or one small interactive object. Low JS, excellent A11y, low complexity.
2. **Modern editorial portfolio** — magazine grid, serif display + sans body, asymmetric but aligned columns, case-study-first, restrained motion. Medium complexity, strong storytelling.
3. **Technical/engineering-focused** — dark slate, mono labels, diagram cards (architecture pipelines), code-fragment visuals, categorized skills, one optional lightweight canvas. High credibility for engineering interviewers.
4. **Refined interactive 3D** — keeps one hero object, ≤4 WebGL contexts, failure-isolated static fallback, reduced-motion static state, optimized KTX2/Draco assets. Highest visual impact, highest maintenance.
5. **Research & innovation** — paper-like structure, problem/approach/results, equations/diagrams, patent and ML evaluation focus, minimal decoration. Best for ML/research roles.

**Decision matrix (criteria: recruiter fit, performance, A11y, complexity, originality):** 1 = high/high/high/low/medium; 2 = medium/high/high/medium/high; 3 = very high/high/high/medium/medium; 4 = medium/low (until optimized)/medium/high/high; 5 = high for ML/high/high/low/medium. **No final selection without owner approval.** **Verification:** Subjective Design Recommendation; grounded in `ui-ux-pro-max` design-system result (Minimalism & Swiss Style, navy + blue CTA, Archivo/Space Grotesk, contrast/focus/reduced-motion requirements).

---

### Question 156 — Color System Audit

**Inventory (from `tailwind.config.js:7–14`, `index.css:20–121`, inline styles):** backgrounds `#050816` primary, `#151030` tertiary, `#100d25` black-100, `#090325` black-200; text `#aaa6c3` secondary, `#f3f3f3` white-100; accent `#915eff` purple, cyan `#0e7490` submit button, `#00cea8`/`#bf61ff` green-pink gradient, Google four colours `#4285F4/#EA4335/#FBBC05/#34A853` in education/timeline/coding borders, star pink `#f271c8`, tech brand colours from logo SVGs, many hardcoded hex values in JSX (`bg-[#915eff]`, `text-[#915eff]`, `border-cyan-600`).
**Inconsistencies:** accent defined both as Tailwind-free literal hex and repeated in many components; gradient definitions duplicated in CSS and inline `conic-gradient`; no semantic tokens for focus/error/success; hover states use ad-hoc colours (`#7a4ad4`, `hover:text-white`).
**Palette assessment:** purple + dark navy is visually cohesive but template-associated; measured contrast passes AA for sampled text (Round 3 Q145); CTA white-on-cyan 5.36:1 passes.
**Proposed semantic system (not final):** `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-on-accent`, `--color-focus`, `--color-success`, `--color-border`; one accent only; reference tokens in CSS/Tailwind instead of literals. **Verification:** Verified inventory; palette choice Subjective Design Recommendation.

---

### Question 157 — Typography System Audit

**Inventory:** single family Poppins (`index.css:9`, `index.html:60`) loaded at weights 100–900 (6 WOFF2). Headings `styles.js:6–14`: hero 40→80 px, section 30→50 px, subtext 15→18 px; body `text-[17px] leading-[21px]` in About, `text-[14px]` in bullets/tags, `text-[20px]` card titles, `text-[24px]` project/cert titles, `text-xs` badges. Line heights vary (21/26/30/98 px). Letter spacing only `tracking-wider` on subtext.
**Issues:** 9 weights loaded but only ~3 used; body line-height 21 px for 17 px text (~1.24) is tight; `text-[14px]` bullets are small; emoji used as visual icons in education; no mono/label style for technical tags; hero gradient text has transparent fill (hard to measure contrast).
**Poppins suitability:** neutral geometric sans, acceptable but widely used; `ui-ux-pro-max` result suggests Archivo/Space Grotesk for portfolio/creative minimalism; system fonts (Inter-like stacks) would remove third-party RTT. **Proposed scale:** display 48–72/1.05, h1 36–56/1.1, h2 28–40/1.15, h3 20–24/1.25, body 16–18/1.6, caption 14/1.4; weights 400/600/700 only; `clamp()` for responsive sizing. **Verification:** Verified inventory; recommendation Subjective Design Recommendation. **Limitations:** font licensing check required before self-hosting.

---

### Question 158 — Spacing, Grid and Layout System

**Inventory:** `styles.js:1–4` padding `sm:px-16 px-6`, `sm:py-16 py-10`; `max-w-7xl mx-auto` (1280 px); gaps `gap-10` (services/tech), `gap-7` (projects/certs/profiles), `gap-5` (cards), `gap-2` (tags); card padding `p-5`, service `py-5 px-12`; section margins `mt-20`, `mt-28`, `mt-12`; fixed image heights `h-[230px]`, Earth `h-[350px]/md:h-[550px]`.
**Issues:** no formal spacing scale (values 2/4/5/6/7/8/10/12/16/20/28 ad hoc); fixed heights risk clipping enlarged text; ultrawide 2560 px showed Earth canvas extending to x=2931 (Round 3) because `xl:flex-1` without max width; mobile 36 px overflow from animation offsets. Sections feel connected through consistent max-width and padding but fragmented by inconsistent vertical rhythm and many animated borders.
**Proposed scale:** 4/8/12/16/24/32/48/64/96 px tokens; content max-width 1120–1200 px; single 12-column grid collapsing to 1 column ≤768; avoid fixed heights, use `aspect-ratio`; clamp section padding. **Verification:** Verified inventory; recommendations Subjective Design Recommendation + objective overflow defect.

---

### Question 159 — Surface, Border, Shadow and Depth System

**Inventory:** `bg-tertiary` cards, `green-pink-gradient` 1 px border wrappers, `black-gradient`, `violet-gradient`, `.gradient-border-hover` conic-gradient with `-webkit-mask-composite: exclude`, rotating `conic-gradient` borders in Contact/CodingProfiles, `shadow-card` (`0px 35px 120px -15px #211e35`), rounded `[20px]/[40px]/2xl/3xl`, `.edu-*` glow/shimmer/blur effects, `edu-timeline-node::after` blur(12px).
**Assessment:** effects create hierarchy in the hero and education nodes but add clutter across 8 certificate cards and 4 coding cards with rotating borders; blur/glow and 16 simultaneous canvases have measurable rendering cost (Round 3 draw calls). No `backdrop-filter` found.
**Proposed system:** two surface levels (base `#0B1020`, raised `#141B2E`), 1 px subtle border, one radius scale (8/12/16/24), one shadow token, accent reserved for primary action and active state, no continuously rotating borders, glows only on focus/hover. **Verification:** Verified inventory; assessment partly Subjective Design Recommendation, performance impact Evidence-Based.

---

### Question 160 — Design System Architecture

**Proposed lightweight system (no new dependencies):** CSS custom properties in `:root` for colour/typography/spacing/radius/shadow/motion/focus; map them into `tailwind.config.js` `theme.extend` so utilities remain; keep `styles.js` as thin class-string constants or eliminate in favour of tokens. Token groups: `color.{bg,surface,text,muted,accent,on-accent,focus,border,success,error}`, `font.{display,body,mono}`, `space.{1..12}`, `radius.{sm,md,lg}`, `shadow.{card}`, `motion.{duration,easing}`, `layout.{maxWidth,gutter}`.
**Primitives justified:** `SectionHeading`, `Surface/Card`, `Button` (primary/secondary/text/icon variants), `Link` (internal/external with enforced `rel`), `Badge`, `Icon` wrapper with decorative/meaningful semantics, `FocusRing`.
**Alternatives:** tokens in CSS only (simplest, no Tailwind config coupling) vs Tailwind theme only (loses runtime theming) vs both (chosen). **Requirements:** WCAG AA contrast, visible focus, reduced-motion token that collapses durations, target size ≥44 px. **Complexity:** medium. **Acceptance:** no raw hex in components; token diff review. **Verification:** Subjective Design Recommendation with architecture grounded in inspected skills.

---

## Section R — Recruiter Experience and Information Architecture

### Question 161 — Target Audience Analysis

| Audience | Need | Depth | Credibility signal | Friction |
|---|---|---|---|---|
| Technical recruiter | role match, location, availability, keywords | low–medium | job title/date, skills | typewriter hides specialization |
| HR recruiter | name, education, contact, resume | low | degree, resume CTA | resume external Drive |
| Hiring manager | evidence of engineering practice | medium | projects, Capgemini stack | project details shallow |
| Software interviewer | architecture, testing, APIs | high | EVOptima/Crypto details, code | no case studies |
| ML interviewer | models, evaluation, data | high | XGBoost/RF/patent claim | no metrics/dataset |
| Founder | broad capability, initiative | medium | multiple internships | scattered roles |
| Research collaborator | publication/patent, methods | high | ISRO geodata, patent | no documents |
| Client | reliability, contact | low | projects, form | form not primary CTA |
| Network contact | profiles, location | low | social links | footer-only |

**Overall:** serves surface-level review; fails deeper evidence needs. **Verification:** Heuristic Assessment; no user research.

---

### Question 162 — Recruiter Journey Mapping

**Current path:** hero (name + unstable role text) → About (long intro + services + 3 education cards) → Experience (5 timeline items) → Tech (13 balls) → Works (3 cards) → Certificates (8 cards) → Coding profiles → Contact form + Earth → Footer. Resume available in navbar.
**Unnecessary steps:** long About before Experience; 13 animation-heavy skill balls before projects; 8 certificates before coding profiles/contact; multiple gradient borders competing.
**Improved journey:** Hero (name + one static specialization + "Capgemini · B.Tech 2026") with dual CTA (Resume / View projects) → Evidence strip (3 metrics-free facts) → Featured projects (2 deep cards) → Experience (3 relevant first) → Skills categorized → Education → Certificates/coding profiles compact → Contact. Progressive disclosure: certificates and detailed education behind "More" while remaining in DOM for A11y/SEO. **Verification:** Heuristic Assessment.

---

### Question 163 — Information Architecture Audit

Current order: Navbar → Hero → About(+Education) → Experience → Tech → Works → Certificates → CodingProfiles → Contact(+Footer).
**Too prominent:** Education inside About before Experience; Tech balls; 8 certificates. **Insufficiently prominent:** Projects (behind nav "Work" mismatch), resume, contact email. **Duplicated:** role list (hero vs services), skills (services vs tech), social links (profiles + footer). **Overly long:** About (295 lines).
**Three alternatives:** (A) Evidence-first: Hero → Featured projects → Experience → Skills → Education → Certificates → Contact; (B) Chronological: Hero → About → Experience → Education → Projects → Skills → Achievements → Contact; (C) Role-based: Hero → "Backend/AI" evidence → Projects → Experience → Skills → Education → Contact. A favours recruiters; B is familiar; C favours positioning. **Verification:** Heuristic Assessment.

---

### Question 164 — Navigation and Discoverability

Labels: About → `#about`, Work → `#work` (Experience), Contact → `#contact`, plus Resume. "About" actually contains intro + education; "Work" lands on Experience, not Works (`#works`) — objective mismatch. No nav entries for Certificates/Coding profiles/Projects; no active-state on scroll; direct hash/reload failures (Round 3 Q139). Mobile menu lacks ARIA/Escape (Round 3 Q134).
**Proposed labels:** "Overview", "Experience", "Projects", "Skills", "Education", "Contact" with Resume as CTA (not a nav item). Keep ≤5 top-level items (working-memory rule). **Verification:** Verified defects; label proposal Subjective Design Recommendation.

---

### Question 165 — Content Prioritization and Progressive Disclosure

**Essential (above fold):** name, one specialization line, current role/education fact, Resume + Projects CTAs. **Important early:** 2 featured projects, 3 key experiences, categorized core skills. **Supporting:** remaining projects, education, certifications, coding profiles. **Optional/detailed:** full certificate descriptions, timeline bullet depth, extended education. **Decorative:** stars, Earth, rotating borders, typewriter. **Redundant:** role list repeated in hero/services; social links duplicated.
**Progressive disclosure:** use `<details>` for certificate lists and extended bullets — keeps content in DOM (A11y/SEO) while reducing scan load. Do not hide key skills or achievements. **Verification:** Heuristic Assessment grounded in content inventory.

---

### Question 166 — Call-to-Action Strategy

**Inventory:** Resume (navbar, purple pill, top-right, external Drive) — most visible; Contact nav link; GitHub icons on 3 project cards; globe icons on 2 projects; "View Credential →" ×8; coding profile links ×4; footer socials ×5; contact form Send button.
**Issues:** no primary CTA in hero beyond Resume; project repository links are tiny 40 px icons without visible labels; no "View projects" jump; no direct email address; globe/link buttons are unnamed `<div>`s.
**Proposed:** Primary = "View projects" (in-page) for engineering roles, "Download résumé" as equal primary; secondary = "Contact" + GitHub. For ML roles, primary = "View EVOptima case study". Use labelled buttons with icons, not icon-only divs; preserve `noopener noreferrer`. **Verification:** Verified inventory; strategy Subjective Design Recommendation.

---

### Question 167 — Trust and Professional Credibility

**Strong signals:** real employer (Capgemini) with dates; 4 internships/training programs; 3 projects with repository links; GitHub/LeetCode/CodeChef/Codeforces profiles; HackerRank/Oracle certifications; Google-verified site.
**Unsupported/needs evidence:** "Patent filed" (no number/document); model performance metrics absent (no R²); "Ethical Hacker" professional framing; "Trainee Analyst" responsibilities stated but no link; testimonial-like data exists only in unused `Feedbacks.jsx` with obviously placeholder names ("Harry Potter") — correctly not rendered.
**Recommendation:** link each certificate to its credential (mostly Drive folder links — generic), add patent application number if available, add repository READMEs, avoid placeholder testimonials. **Verification:** Partially Verified; claims from source only. **Limitation:** cannot verify employer or patent externally.

---

### Question 168 — Recruiter Scannability and Cognitive Load

Applying `impeccable` cognitive-load rubric: 8 checks — single focus fails (multiple gradient borders + typewriter), chunking passes partially, grouping passes, visual hierarchy partially (hero dominates), one thing at a time fails (many simultaneous animations), minimal choices passes (≤5 nav items), working memory fails across 7 roles + 13 skills + 8 certs, progressive disclosure absent. **4+ failures → high cognitive load.**
**Dense areas:** About intro paragraph ~90 words; project descriptions ~70 words each; experience bullets 4–6 each; 8 certificate cards. **Recommendation:** a 3-line summary layer at top of each section; 2–4 items per group; progressive disclosure for certificates; keep engineering depth in expandable case studies. **Verification:** Heuristic Assessment.

---

### Question 169 — Professional Tone and Content Consistency

**Objective copy defects (exact strings):** `Hero.jsx:18` `Hi ,I'm` (space before comma); `Contact.jsx:81` `Get in  touch` (double space); `Contact.jsx:110` placeholder `What is your email` (no question mark); `Contact.jsx:122` `write a message` (lowercase); `About.jsx:229` "I am Hariom Balang, I am dedicated..." (repetitive first-person); `Works.jsx:87–89` first-person singular then "I focus... My goal..." consistent but generic; `constants/index.js:228` project title "EVOptima – Smart EV Charging Demand Prediction System" (long); `CodingProfiles.jsx:94` "My competitive coding" (awkward).
**Consistency:** roles use mixed casing ("git", "figma" lowercase in `technologies`, line 113/117); dates mix `Jan 2026 - Present`, `Aug 2025 - Oct 2025`, `Mar 2025`, `FEB 2025`, `OCT 2025` — inconsistent format; company naming "Microsoft (Edunet Foundation & AICTE)" vs "ISRO (IIRS Dehradun)" vs "SmartBridge".
**Suggested corrections (no source edits):** "Hi, I'm"; "Get in touch"; "What is your email?"; "Write a message"; "I'm Hariom Balang, a software engineer focused on backend systems and applied ML."; normalize dates to "Mar 2025", "Aug–Oct 2025". **Verification:** Verified text; corrections are Subjective Design Recommendations. **Limitations:** must preserve facts.

---

### Question 170 — Recruiter Experience Scorecard

**Rubric defined:** each criterion 0–4 (0 absent, 1 poor, 2 partial, 3 good, 4 excellent), heuristic only, no recruiter participants.

| Criterion | Score | Evidence |
|---|---:|---|
| First impression | 3 | strong hero, delayed stable identity |
| Professional identity | 2 | 7 rotating roles, no static specialty |
| Content clarity | 2 | good data, inconsistent dates/copy |
| Navigation | 2 | Work→Experience mismatch, direct-hash failure |
| Project discoverability | 2 | 3 projects, nav points elsewhere |
| Experience presentation | 3 | 5 dated roles with bullets |
| Skill credibility | 2 | icons only, no evidence mapping |
| Resume accessibility | 3 | visible navbar CTA, external Drive |
| Contact accessibility | 2 | form + alert feedback, no email |
| Mobile usability | 2 | 36 px overflow, menu defects |
| Visual consistency | 3 | coherent palette, many gradients |
| Accessibility | 2 | landmarks/names/reduced-motion gaps |
| Performance perception | 2 | 0.00% loader, 20.75 MB cold |
| Originality | 2 | template-typical |
| Trustworthiness | 2 | patent/metrics unsupported |
| **Total** | **34/60 (57 %)** | heuristic |

**Ten highest-impact improvements:** stable hero identity; fix Work nav; error boundary; mobile overflow; reduced motion; landmarks/ARIA; lazy 3D; self-host fonts; case studies; evidence links. **Verification:** Heuristic Assessment.

---

## Section S — Professional Content and Career Positioning

### Question 171 — Complete Content Inventory

| Item | Source | Rendered | Duplicates | Update requirement | Status |
|---|---|---|---|---|---|
| Name "Hariom Balang" | Hero/Navbar/Footer/index.html/JSON-LD | multiple | 5+ | change in 6 places | Verified |
| Headline "Full Stack Developer & Software Engineer" | `index.html:9–25` | SEO only | 3 meta tags | per tag | Verified |
| Typewriter roles ×7 | `Hero.jsx:23` | hero | services array | one array | Verified |
| About paragraph | `About.jsx:229` | About | none | one place | Verified |
| Services ×4 | `constants/index.js:52–69` | About cards | hero roles partial | one place | Verified |
| Education ×3 | `About.jsx:9–43` | About | none | one place | Verified |
| Experiences ×5 | `constants/index.js:126–198` | Experience | none | one place | Verified |
| Technologies ×13 | `constants/index.js:71–124` | Tech | skills in services | one place | Verified |
| Projects ×3 | `constants/index.js:227–329` | Works | README duplicates | one place | Verified |
| Certificates ×8 | `constants/index.js:331–448` | Certificates | none | one place | Verified |
| Coding profiles ×4 | `CodingProfiles.jsx:6–51` | Profiles | footer socials partial | two places | Verified |
| Contact/availability | `Contact.jsx:80` | Contact | none | one place | Verified |
| Resume link | `Navbar.jsx:48,89` | desktop+mobile | 2 | both | Verified |
| Social links ×5 | `Footer.jsx` | footer | profiles | two places | Verified |
| Testimonials ×3 | `constants/index.js:200–225` | **not rendered** | Feedbacks.jsx | — | Dead |

**Inconsistencies:** 7 roles vs 4 services; role list vs headline; date formats; "git"/"figma" lowercase. **Verification:** Verified.

---

### Question 172 — Resume and Portfolio Consistency

**Resume availability:** not in repository; `Navbar.jsx:48` external Google Drive link. Non-intrusive fetch returned page title `Hariom_Balang_Resume1.pdf - Google Drive` with "Sign in" — **content not retrievable**. Therefore **no resume-to-site comparison is verified**.
**Discrepancy register (intra-site and README vs site only):**
- README says B.Tech 2026, CGPA 8.05 — matches `About.jsx:15`.
- README "Trainee Analyst at Capgemini" — matches `constants/index.js:128`.
- README "Crypto Manager ... Python" — website adds SQLite/regression/parallel processing/Q405.
- README project links `EVOptima.git`, `GloriousSafari.com.git`, `Crypto_Manager.git` — match constants.
- Hero roles include "Learner" and "Ethical Hacker" not present as experience entries.
- Contact availability "Software Engineer / ML Engineer roles" vs hero ".Net Developer".
**Requires owner confirmation:** every resume field — name formatting, degree, institution, dates, CGPA, school percentages, job titles/dates, certifications, patent status, contact email, and whether Drive resume is current. **Verification:** Unknown (resume inaccessible).

---

### Question 173 — Professional Headline and Role Positioning

Current 7 roles dilute identity. **Five evidence-based alternatives:**
1. "Software Engineer — Backend Systems & Applied Machine Learning" (Capgemini C#/.NET + EVOptima ML; targets SDE/backend).
2. "Python & Django Engineer | ML-Driven Applications" (EVOptima, Crypto Manager, Infosys; targets Python roles).
3. ".NET Backend Developer at Capgemini" (current employment; targets enterprise/backend).
4. "Software Engineer with Applied AI/ML Experience" (ISRO geodata, Edunet AI, EVOptima; broad SDE/ML).
5. "Full-Stack Developer — Python, Django & React" (projects + template; targets startup roles).
**Avoid:** "Ethical Hacker" as primary (only course evidence), "Learner", seniority claims. **Verification:** Verified evidence mapping; headlines are Subjective Design Recommendations requiring owner approval.

---

### Question 174 — About Section Content Strategy

**Current:** ~90-word generic intro with phrases "innovative and efficient software solutions", "proven track record", "passionate", "keen problem solver" — no specific facts; then 4 service cards; then education.
**Proposed concise summary (uses only supported facts):** "I'm Hariom Balang, a Trainee Analyst at Capgemini working with C#, .NET, REST APIs and SQL Server. I build Python/Django ML applications — including an EV charging demand prediction system — and hold a B.Tech in Computer Technology from YCCE (2026)." **Medium:** add internships and cloud/DevOps tooling. **Extended:** optional `<details>` with full narrative. Mark missing details (preferred role, location, availability) as requiring owner confirmation. **Verification:** Verified current text; rewrite Subjective Design Recommendation.

---

### Question 175 — Education Presentation

Current cards: B.Tech Computer Technology, YCCE Nagpur, 2022–2026, CGPA 8.05/10; HSC PCM+CS, JNV Washim, 2019–2021, 88%; SSC General Studies, JNV Washim, 2019, 94%. Rich animation but school-level education given equal prominence to degree.
**Recommendation:** B.Tech as one concise row (degree · institution · dates · CGPA). Group HSC/SSC into a single "Earlier education" line with percentages. No coursework/rankings invented. **Conflicting values:** none found internally; resume comparison unavailable. **Verification:** Verified source; recommendation Subjective Design Recommendation.

---

### Question 176 — Professional Experience Presentation

Five entries: Capgemini Trainee Analyst (Jan 2026–Present), Infosys Springboard Python Developer Intern (Aug–Oct 2025), SmartBridge Salesforce Developer Intern (Jun–Jul 2025), ISRO IIRS geodata ML (Mar 2025), Microsoft Edunet AI Intern (Apr–May 2025).
**Issues:** ISRO and Edunet are training programs, not clearly distinguished from employment; current-vs-completed wording mixed ("Developing..." vs "Developed..."); bullet counts vary 3–6; no outcomes.
**Recommendation:** group under "Experience" (Capgemini) and "Internships & Training" (four others); consistent past/present tense; action-oriented bullets using existing facts (e.g. "Built crypto portfolio management system in Python using regression models" — checked against source); do not fabricate metrics. **Verification:** Verified; recommendation Subjective Design Recommendation.

---

### Question 177 — Capgemini Experience Case Study

**Documented (`constants/index.js:128–140`):** title Trainee Analyst, company Capgemini, Jan 2026–Present; C#, .NET, REST APIs; T-SQL; Git, Docker, CI/CD, Agile/Scrum; cross-functional collaboration; "backend components with focus on performance and reliability".
**Not documented:** ASP.NET Core specifically, SQL Server product name, Entity Framework, a specific frontend framework, Azure DevOps, application architecture details, authentication/authorization, testing, client names, metrics.
**Proposed entry (facts only):** "Trainee Analyst, Capgemini — Jan 2026–Present. Develop enterprise backend components with C#/.NET and REST APIs, write T-SQL queries, and work with Git, Docker and CI/CD in Agile teams." Optional case study must avoid client/internal details. **Verification:** Verified documented subset; remaining items Unknown/require owner confirmation.

---

### Question 178 — Internship and Training Content

**Classification:** Infosys Springboard (Python Developer Intern, Aug–Oct 2025) — internship; SmartBridge (Salesforce Developer Intern, Jun–Jul 2025) — internship; ISRO IIRS Dehradun (Geodata Processing using ML, Mar 2025) — training/course (source says "Learned"); Microsoft Edunet Foundation & AICTE (4-week AI internship, Apr–May 2025) — structured training program. Organisation names in source are reasonable but should be confirmed ("Microsoft (Edunet Foundation & AICTE)"). Deliverables: crypto portfolio system (Infosys), Smart Farm-to-Market system (SmartBridge), geodata analysis (ISRO), AI project (Edunet). **Do not inflate:** label ISRO/Edunet as training where appropriate. **Verification:** Verified source; classification partially Heuristic.

---

### Question 179 — Technical Skill Taxonomy

**Inventory (13 `technologies` + services + experience text):** Languages: JavaScript, TypeScript, Python, C#, T-SQL, HTML5, CSS3; Backend: React? (frontend), Node.js, Django, .NET/ASP.NET, REST APIs; Frontend: React, Redux Toolkit, Tailwind, Figma; DB: MongoDB, SQLite, SQL Server (experience); ML: XGBoost, Random Forest, Linear Regression, ML generally; Cloud/DevOps: Docker, Git, CI/CD, Oracle OCI knowledge (cert); Other: Three.js, maath, Salesforce, Ethical hacking course.
**Issues:** "git"/"figma" lowercase; Three.js listed as technology but only used in this portfolio (still legitimate); skills like Docker/CI-CD only in experience, not in Tech array; no testing/security categories with evidence.
**Proposed taxonomy:** Languages · Backend/APIs · Frontend · Data & ML · Cloud/DevOps & Tooling · Databases · Design & Collaboration. No proficiency percentages. **Verification:** Verified inventory; taxonomy Subjective Design Recommendation.

---

### Question 180 — Evidence-Based Skill Presentation

Current: 13 floating 3D balls with SVG Decals, no grouping, no evidence mapping, 13 WebGL contexts (16 total), SVG texture warnings, inaccessible to screen readers.
**Comparison:** categorized skill groups (clear, cheap, accessible); compact tags (cheap, low visual interest); skills linked to projects (highest credibility); technology matrices (dense); selected core skills with evidence (best signal-to-noise).
**Proposed:** a grouped skills block with 4 categories and 3–5 named technologies each; each core skill annotated with one project or role (e.g. "Django — EVOptima", "C#/.NET — Capgemini"); keep 2–3 representative icons, not 13 canvases. **Verification:** Verified current; recommendation Subjective Design Recommendation + evidence-based performance/A11y improvements.

---

## Section T — Projects, Achievements and Professional Evidence

### Question 181 — Complete Project Portfolio Audit

| Project | Evidence | Presentation | Assessment |
|---|---|---|---|
| EVOptima | repo link, dashboard screenshot, Django + XGBoost/RF/LR claim, "patent filed" | featured card #1 | strongest, deserves case study |
| GloriousSafari | repo link + Drive demo link, HTML/CSS/JS | card #2 | supports frontend breadth |
| Crypto Manager | repo link + Drive demo, SQLite/regression/risk claims | card #3 | strong backend/ML signal |
| SMARTFARM (SmartBridge) | described in experience, asset unused | not a card | could be a fourth project if owner approves |
| Feedbacks/testimonials | placeholder data only | not rendered | correctly excluded |

**Missing from website:** any repository evidence for a Workforce Management System (Q185 — no evidence found). **Verification:** Verified from constants/assets/experience.

---

### Question 182 — EVOptima Project Case Study

**Documented (`constants/index.js:229–261`):** problem = EV charging demand prediction; ML models XGBoost, Random Forest, Linear Regression; historical charging data; Django backend; real-time data handling; "Patent filed for the proposed system"; repo `hariom710/EVOptima.git`. **Not documented:** dataset source/size, preprocessing steps, feature engineering, evaluation methodology, R² or any performance value, deployment, UI details beyond screenshot. **No R² value exists anywhere in the repository** — cannot verify or report one.
**Proposed case study structure:** Problem → Data (owner to supply) → Features → Models → Evaluation (owner to supply) → Django integration → Architecture diagram → Patent status (exact wording to confirm) → Limitations. **Verification:** Partially Verified; unsupported claims listed.

---

### Question 183 — Crypto Portfolio Management Project

**Documented:** Python; portfolio return/risk calculations; Risk-Parity, Sharpe, Momentum strategies; stress testing; SQLite; parallel processing; risk-checking engine with automated email alerts; Linear Regression prediction module; repo link + Drive demo.
**Not documented / inconsistent:** Flask not mentioned (README says Python only); no data source; no actual Sharpe values or returns; no UI description; "risk-checking engine" vague.
**Proposed accurate case study:** objective → data source (owner) → Python modules → risk metrics (Sharpe etc.) → allocation strategies → stress testing → SQLite schema → alerts → regression forecast → known limitations. Do not claim investment returns. **Verification:** Verified source subset; rest Unknown.

---

### Question 184 — GloriousSafari and Frontend Projects

**Documented:** HTML/CSS/JS safari tour website; curated packages, wildlife destinations, itineraries; responsive design; repo `GloriousSafari.com.git`; live demo Drive link. Screenshot visible in project card. **Value:** demonstrates frontend fundamentals and visual design, not depth. **Recommendation:** keep as supporting project, group with any other frontend work, do not remove solely for using basic technologies. **Verification:** Verified.

---

### Question 185 — Additional Project Opportunities

**Search result:** no Workforce Management System or comparable substantial project found in repository constants, README, assets, or experience entries. SmartBridge "Smart Farm-to-Market Management System" is the only additional named system (`constants/index.js:161`) but is described as internship work, not a standalone portfolio project. **Do not invent projects.** **Information needed from owner:** repository URL, architecture, backend/frontend/database, auth, API design, testing, deployment, screenshots for any additional project. **Verification:** Verified absence in available evidence; Unknown whether such project exists externally.

---

### Question 186 — Project Card Design

Current: `motion.div → Tilt → image (h-230) + title + description + tags`, 360 px wide, icon-only GitHub/globe divs, gradient hover border. Screenshot shows long titles wrapping 3 lines and dense descriptions.
**Three alternatives:** (1) compact cards — image + title + 3 tags + one repo link (best scannability, lowest depth); (2) featured editorial cards — half-width image beside structured text with "Problem / Approach / Stack" labels (best for recruiters); (3) technical summary cards — architecture diagram thumbnail + metrics-free facts (best for interviewers). **Recommendation:** 2 featured editorial cards + 1 compact card. Requirements: labelled links ≥44 px, `loading="lazy"`, fixed aspect-ratio, no tilt (a11y), static fallback. **Verification:** Verified current; recommendation Subjective Design Recommendation.

---

### Question 187 — Detailed Project Case Study Architecture

**Structure:** overview, problem, objectives, role, architecture, tech choices, implementation, challenges, testing, results (facts only), limitations, screenshots, demo, repo, lessons. **Options:** in-page `<details>` expansion (no routes, best A11y/SEO, simple); dedicated pages (best depth/SEO, needs routing and A11y care); modal (poor deep-linking/focus); static documents (low maintenance integration). **Given prior constraint (no new routes), in-page expansion is preferred**, with each case study a semantic `<article>` and `<details>`. **Verification:** Subjective Design Recommendation.

---

### Question 188 — Project Screenshots and Visual Evidence

Available: 3 project WebP screenshots used as card images (EVOPTIMA 335 kB, SAFARI 289 kB, CRYPTO 344 kB), plus unused SMARTFARM 352 kB. EVOptima screenshot shows a dense dashboard with readable labels at 1440 screenshot scale but likely unreadable at card size (~360×230). Certificates are images of certificates, not project evidence. **Issues:** no consistent aspect ratio guarantee (fixed `h-[230px]` + object-cover crops), no architecture diagrams, no captions needed but context missing. **Requirements:** 1280×720 captures, consistent 16:9, one architecture diagram per featured project, no fabricated UI. **Verification:** Verified visual evidence from screenshot.

---

### Question 189 — GitHub and Live Demonstration Integration

**Links (all in constants):** EVOptima repo; GloriousSafari repo + Drive demo; Crypto Manager repo + Drive demo; company/cert links to Drive folders and Oracle badge; Resume Drive link. GitHub API checks for `hariom710/harry-portfolio` and `hariombalang` returned 404 (Round 2); project repos were not individually probed here. **No link labels** on icon buttons; `window.open(...,"_blank")` without explicit `noopener` in `Works.jsx:35,39` and `Certificates.jsx:33`. **Fallback when source private:** present a technical summary + architecture diagram instead of broken link. **Verification:** Verified link inventory; remote availability for project repos Unknown (not probed).

---

### Question 190 — Patent, Certifications and Achievements

**Patent:** "Patent filed for the proposed system" (`constants/index.js:259`) — self-reported, no application number, no published record. **Certifications:** ISRO Geodata course; HackerRank Python certificate; EC-Council EHE (Coursera) — a course, not the CEH certification; Oracle OCI AI Foundations Associate (dated badge link); SmartBridge Salesforce AI Agent Developer Track; Udemy Python/Django course; Infosys Springboard Python Foundation; Kho-Kho participation (sports). **Distinction needed:** "filed" vs granted, "earned certificate" vs "completed course" vs "participated". **Recommendation:** hierarchy — OCI + HackerRank as earned certifications; ISRO/Edunet/SmartBridge/Udemy/Infosys as training; Kho-Kho as extracurricular (low relevance); patent with exact status after owner confirmation. **Verification:** Verified source claims; external verification not performed.

---

## Section U — Interaction Design, Visual Polish and Conversion

### Question 191 — Hero Section Redesign Alternatives

Five concepts (owner approval required):
1. **Typography-led:** `Hariom Balang` display + static "Software Engineer · Backend & Applied ML", two CTAs, no 3D. Wireframe: `[nav] / [h1 + role + CTA row] / [thin evidence strip]`.
2. **Portrait intro:** text left, professional photo right (owner must supply), no 3D.
3. **Engineering split:** left identity, right real code/dashboard fragment from EVOptima (own artifact), not generic dashboard.
4. **Featured-project-led:** project screenshot dominant, name/role overlaid, "View case study" CTA.
5. **Lightweight 3D:** keep one model, static poster fallback, ≤4 contexts, reduced-motion final state.
Each retains name + static specialization + Resume/Projects CTAs and mobile single-column stacking. **Verification:** Subjective Design Recommendations; based on inspected skills (one section per screen, hero entrance, no captions, real artefacts).

---

### Question 192 — Motion and Microinteraction Design

**Audit:** Typewriter (continuous 1.5 s hold), section reveals (`whileInView`), Tilt on 19 cards, CSS infinite keyframes ×11 (58 running under reduced-motion), Stars/Earth/Float (continuous), rotating conic borders (3 s), scroll indicator bounce (1.5 s), loader spinner, hover colour transitions.
**Improve comprehension:** section reveals (if fast), button hover feedback, loading spinner. **Distract:** typewriter, rotating borders, always-on glows. **Costly:** 16 contexts + continuous CSS animations. **Accessibility:** reduced-motion ignored (verified).
**Proposed system:** enter once on load (hero ≤400 ms), hover 150–250 ms ease-out, press 80 ms, no scroll-linked reveals for cards, one continuous loop max with pause control, `prefers-reduced-motion` → static final state for everything, durations tokenized. **Verification:** Verified current; system Subjective Design Recommendation + evidence-based A11y/performance improvements.

---

### Question 193 — Button, Link and Interaction State System

**Current:** Resume pill (hover darkens), Send button (hover unspecified, loading label "sending..."), icon `<div>` buttons (cursor pointer, hover background), nav links (hover white, active colour only on click), certificate text link (hover white), no `:focus-visible` custom styles (browser default auto measured), no disabled/error states.
**Proposed variants:** primary (filled accent), secondary (outlined), text link (underline draw), icon link (44×44, `aria-label`), external (with `rel` and optional icon), states default/hover/focus-visible/active/disabled/loading/success/error. Focus ring 2 px + 2 px offset, ≥3:1 contrast. **Verification:** Verified current; system Subjective Design Recommendation with objective A11y requirements.

---

### Question 194 — Contact Experience and Conversion

**Current:** heading "Get in touch", availability line, 3 fields (name/email/message), cyan submit, `alert()` feedback, rotating Google-gradient border, Earth canvas beside form (below on mobile), no email address shown. **Friction:** no alternative contact method visible, no inline validation, no status region, Earth renders continuously when visible, external form dependency (EmailJS) with abuse controls unknown.
**Proposed:** show a direct email link as secondary channel; inline field errors + `role="status"` success; disable duplicate submit with cooldown; static poster for Earth on mobile/reduced-motion; keep 3 fields. **Do not send test messages.** **Verification:** Verified source; recommendation Subjective Design Recommendation + prior security constraints.

---

### Question 195 — Resume Experience

**Current:** navbar Resume pill (desktop + mobile) → Google Drive PDF `Hariom_Balang_Resume1.pdf`, `target="_blank" rel="noopener noreferrer"`. Content not retrievable (sign-in). **Options:** direct PDF (simple, external dependency, version drift risk); browser view (same); dedicated resume page (best A11y/analytics, needs HTML rewrite and owner content); locally hosted PDF (removes Drive dependency, adds repo size); externally hosted (current). **Recommendation:** keep Drive for now but add a "Download PDF" labelled CTA and verify link monthly; a local copy only with owner approval (privacy). **Verification:** Verified link; document content Unknown.

---

### Question 196 — Coding Profiles and Professional Social Presence

`CodingProfiles.jsx:6–51` defines GitHub (`hariom710`), LeetCode (`hariom71`), CodeChef (`hariom710`), Codeforces (`hariom017`) with inline SVG icons and rotating gradient borders; all anchors have `rel="noopener noreferrer"`. Footer has Instagram, GitHub, X, LinkedIn; **the Facebook `FaFacebook` icon links to Instagram** (`Footer.jsx:12–20`) — objective icon mismatch. No live statistics (good for privacy/performance). **Recommendation:** correct footer icon to Instagram or link to Facebook if available; add LinkedIn to coding/social summary; keep static profile links; add `aria-label` to icon links. **Verification:** Verified mismatch; recommendation Subjective Design Recommendation.

---

### Question 197 — Responsive Visual Design Strategy

Mobile-first rules: single column ≤768, essential identity/role/CTAs first, animations offset disabled ≤768 (fix 36 px overflow), computer disabled ≤768 (already), balls reduced to 6 + static icons (already), Earth static poster ≤480, h1 32–40 px, section padding 24 px, cards full width with `aspect-ratio`, nav full-screen menu with ARIA/Escape, touch targets 44 px, no hidden skills/achievements. Tablet 768–1024: 2-column cards, one optional canvas. Desktop ≥1280: current composition with max content width; ultrawide: cap canvas widths (fix x=2931 overflow). **Verification:** Verified problems from Round 3; strategy Subjective Design Recommendation.

---

### Question 198 — Full-Page Redesign Concepts

Three concepts:
**A. Evidence-First Engineering:** `[nav] / [hero: name+specialty+2 CTA] / [3 fact strip] / [featured project 1 + 2] / [experience: Capgemini + 4 internships] / [skills grouped] / [education] / [certs+coding compact] / [contact] / [footer]`. Dark navy, single blue accent, no 3D except optional static poster.
**B. Editorial Career Story:** `[nav] / [type-led hero] / [About narrative] / [timeline experience] / [project case studies editorial] / [skills+education two-column] / [achievements] / [contact]`. Serif display + sans, light/dark option.
**C. Refined Interactive:** same IA as A but one hero 3D object with static fallback, ≤4 contexts, hover-only micro-interactions, reduced-motion static state.
Compare with same criteria: A best performance/A11y/recruiter fit; B best storytelling/originality; C best visual impact but highest maintenance. **No combination of incompatible patterns.** **Verification:** Subjective Design Recommendations.

---

### Question 199 — Design Implementation and Quality Requirements

**Specification (not implemented):** tokens (colour/type/space/radius/shadow/motion/focus); component variants (button ×4, card ×3, link ×3, badge, icon); responsive rules (320/390/768/1024/1280/ultrawide); type scale (§157); spacing scale (§158); images WebP/AVIF + `srcset` + width/height; real brand SVG icons, no emoji; motion timings + reduced-motion; A11y (landmarks, skip link, names, focus, 44 px targets, contrast 4.5:1); content structure from §171; loading/empty/error/focus states; graphics fallback (error boundary + static poster); budgets: core initial transfer ≤500 KB (proposed target from prior report), ≤4 WebGL contexts, CLS <0.1, FCP/LCP ≤1.5 s on 4G proxy; visual regression screenshots at 1440/768/390/320.
**Acceptance criteria measurable:** no raw hex in components, all controls named, `prefers-reduced-motion` → 0 running animations, no horizontal overflow at 320, Lighthouse a11y ≥95 (not proof of WCAG), transfer budget met, 3D failure keeps `h1` visible.
**Owner approval:** visual identity, brand colours, fonts, 3D retention, resume hosting. **Verification:** Subjective Design Recommendation + measurable criteria.

---

### Question 200 — Consolidated Round 4 Assessment

**Confirmed UI/UX defects (evidence-based):** 36 px mobile overflow; hero identity only in transient typewriter; Work nav → Experience mismatch; direct hash/reload scroll failure; mobile menu not keyboard accessible/ARIA; unnamed icon controls; no landmarks/skip link; reduced-motion ignored (58 animations); 16 WebGL contexts; 20.75 MB cold transfer; mid-scroll content temporarily near-invisible.
**Subjective visual weaknesses:** template-typical composition; violet accent; emoji-as-icons; multiple rotating gradients; fixed heights; dense About.
**Unsupported claims:** patent filing (no record); R²/performance values (none exist); "Ethical Hacker" professional framing; resume-content consistency (document inaccessible).
**Conflicting info requiring confirmation:** 7 hero roles vs 4 services vs SEO headline; date formats; ISRO/Edunet classification; resume vs site fields.
**Highest-impact improvements:** stable hero specialization; fix navigation; failure isolation; mobile overflow; reduced motion; landmarks/ARIA; lazy/limited 3D; self-host fonts; two case studies; evidence links.
**Recommended direction:** Evidence-First Engineering (Concept A), with owner approval; alternatives B/C documented.
**Priorities:** P1 = whole-page graphics failure, mobile overflow/navigation, A11y landmarks/controls, reduced motion. P2 = identity clarity, 3D cost, fonts, case studies, copyright consistency. P3 = template originality, emoji icons, footer icon mismatch, unused assets.
**Round 5 topics:** real user testing with recruiters, non-Chromium browsers, resume content verification, owner brand workshop, post-change benchmark repeat, annotation of patent/certificate evidence.
**Verification:** Verified defects; recommendations classified as Heuristic Assessment or Subjective Design Recommendation.

---

# Required appendices (1–75)

1. Executive summary — Q200.
2. Previous documentation review — all 3 files missing; glob found only README.md.
3. Installed design skills inventory — `design-taste-frontend`, `impeccable`, `ui-ux-pro-max`, `frontend-design`, `web-design-guidelines` (available); `browser` skill also listed.
4. Design skills actually used — first three; `impeccable` critique rubric + cognitive-load/persona framework; `ui-ux-pro-max` design-system + icons + landing searches; `design-taste-frontend` house rules/checklist (evaluated, not built).
5. Desktop visual audit — Q151 + screenshots.
6. Mobile visual audit — Q151 + screenshot.
7. Screenshot evidence register — `.playwright-mcp/r4_desktop_1440.png`, `r4_mobile_390.png`, `r4_desktop_hero_settled.png`, `r4_desktop_about.png`, `r4_desktop_projects.png`.
8. First-impression assessment — Q152.
9–11. Brand, originality, direction comparison — Q153–155.
12–13. Color inventory + proposed semantic system — Q156.
14–15. Typography inventory + proposed scale — Q157.
16–17. Spacing inventory + responsive grid — Q158/Q197.
18–19. Surface/elevation + design system architecture — Q159/Q160.
20. Reusable component inventory — Q160.
21–22. Audience analysis + recruiter journey — Q161/Q162.
23–24. IA current + alternatives — Q163/Q198.
25. Content prioritization matrix — Q165.
26. CTA assessment — Q166.
27–30. Credibility, scannability, grammar audit, scorecard — Q167–170.
31–32. Content inventory + resume discrepancy register — Q171/Q172.
33–37. Headlines, About, Education, Experience, Internships — Q173–178.
38–39. Skill taxonomy + evidence presentation — Q179/Q180.
40–41. Project inventory + featured selection — Q181/Q186.
42–43. EVOptima + Crypto case studies — Q182/Q183.
44. Additional project evidence register — Q185.
45–47. Card alternatives, case-study architecture, screenshot requirements — Q186–188.
48. External link register — Q189 (project repos not probed).
49–50. Patent/achievements + certification strategy — Q190.
51–53. Hero alternatives, motion system, interaction states — Q191–193.
54–56. Contact, resume, coding profiles — Q194–196.
57. Responsive visual strategy — Q197.
58–59. Three redesign concepts + comparison — Q198.
60–63. Implementation spec, acceptance criteria, performance-conscious requirements, A11y requirements — Q199.
64–68. Risk register, verification requirements, owner confirmations, owner decisions, complexity/sequencing — Q200.
69. Corrections to previous rounds — docs missing; direct-hash result valid only in fresh contexts; mid-scroll opacity transient (measured 1 after 2.5 s); no new professional facts invented.
70. Exact commands/tools — file reads/glob, `python scripts/search.py` (3 searches), `npm view` (prior rounds), Playwright resize/navigate/screenshot/run_code_unsafe, `webfetch` resume URL, PowerShell asset counts.
71. Unavailable tools/blocked — 3 docs, resume contents, real users, non-Chromium browsers, screen reader, physical devices, private repos, patent record.
72. Remaining uncertainties — listed Q200.
73. Round 5 topics — listed Q200.
74. Initial and final Git status — both clean, detached HEAD `7f3a0c9`; only ignored `.playwright-mcp/` screenshots added.
75. Confirmations — all 50 answered; skills inspected/used; Chromium only; screenshots captured; no real user testing; resume unavailable; claims verified/unverified separated; no modifications of any kind.

---

**What I skipped / risk to know:** the three required `docs/` files were absent, so this round relies on the prior conversation record; the Google-Drive resume could not be read (sign-in), so all resume-consistency findings are unverified; design-direction recommendations are explicitly subjective and require owner approval, while defects (overflow, navigation, accessibility, motion, performance) are evidence-based. No redesign was implemented and Round 5 was not started.