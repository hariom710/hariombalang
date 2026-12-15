## Final verification summary (read first)

- **All four documents were available — in the main Git repository root**, not in the active worktree. Active directory: `C:/Users/Hp/.local/share/opencode/worktree/77bbfd/mighty-rocket` (detached HEAD `7f3a0c9`); Git root: `D:/projets/hariombalang` (branch `main`); worktree pointer: `D:/projets/hariombalang/.git/worktrees/mighty-rocket`. Exact paths read in full: `D:/projets/hariombalang/docs/01_...md` (927 lines), `02_...md` (2,314), `03_...md` (940), `04_...md` (1,521). In the worktree all four are absent; in the Git root `docs/` is **untracked** (`?? docs/`). This corrects Round 4's "missing" report — the workflow problem is worktree visibility, not nonexistence.
- **All 50 questions (201–250) answered.** Tools used: `Invoke-WebRequest`, `nslookup`, `openssl s_client`, `npm run build`, `npm ls`, `git`, file reads/grep, Playwright MCP (earlier rounds), Python (`ui-ux-pro-max` in earlier round). Skills: none needed for this round's non-visual scope; prior rounds used `design-taste-frontend`, `impeccable`, `ui-ux-pro-max`. Browsers: Chromium 158 only. Production URL inspected: `https://hariombalang.netlify.app/`. **No Lighthouse, axe, Jest, Vitest, Cypress, or additional browsers available.**
- **No source, config, docs, dependency, Git, DNS, Netlify, EmailJS, or deployment changes.** No contact message submitted. No analytics introduced. Temp artifacts: `dist/` rebuild, `.playwright-mcp/` screenshots, temp logs. Working tree clean at `7f3a0c9`. **Round 6 not started.**

---

# Round 5 Report — Questions 201–250

## SECTION V — Technical SEO and Search Discoverability

### Question 201 — Complete SEO Architecture Audit

**Current implementation** (`index.html`): `lang="en"` (L2), viewport (L5), favicon `/logo.svg` (L5), title (L9) "Hariom Balang | Full Stack Developer & Software Engineer Portfolio", description (L10), keywords (L11), author (L12), robots `index, follow, max-image-preview:large...` (L13), canonical (L14) `https://github.com/hariom710/harry-portfolio.git` — a **repository URL, not the production site**, Open Graph type/title/description/site_name (L17–19), Twitter card/title/description (L24–25), JSON-LD `Person` (L28–56), Google Fonts preconnect/stylesheet (L58–60), `google-site-verification` (L61), `#root` + module script (L64–65).

**Production served HTML** (verified GET, 4,290 B): title, description, canonical and JSON-LD present; **`og:image` absent** (source also lacks it); no `og:url`. Metadata is available **before JavaScript** because it is in the static HTML. The visible H1 (`Hi, I'm Hariom`), headings, About, Experience, Projects, Certificates and Contact are **not** in raw HTML — they are JS-rendered. `robots.txt` → **404**; `sitemap.xml` → **404**. Heading hierarchy: 1 h1, 6 h2, 27 h3 (Round 3). Image alt text exists on most `<img>`; icon-only anchors lack names (Round 3). Internal links are hash anchors; external links in nav/cards/footer.

**Inconsistencies:** canonical points to a GitHub repo (likely 404 publicly) rather than `https://hariombalang.netlify.app/`; SEO headline "Full Stack Developer & Software Engineer" vs seven rotating roles; OG missing image/URL; no sitemap/robots; Google verification token present (redacted). **Verification:** Verified. **Impact:** search/social previews incomplete; canonical may misattribute. **Recommendation:** correct canonical to production origin, add `og:image`/`og:url`, add `robots.txt`/sitemap or deliberately omit with documented rationale.

---

### Question 202 — Crawlability and JavaScript Rendering

**Raw HTTP HTML** contains only metadata + empty `#root` + script. **Rendered DOM** (Chromium) contains all professional content. **With JavaScript disabled** the page is effectively empty (no `<noscript>` fallback found). **With WebGL disabled / model blocked**, prior rounds confirmed the **entire React tree unmounts** — no content at all. Important: search engines such as Google **can** render JavaScript, so client-side React is not automatically unindexable; however, rendering adds dependency on JS/asset success and delays content availability for crawlers with limited budgets. Initial HTML contains **name only in metadata**, **headline in metadata**, no About/Experience/Projects/Education/Contact body content, and no internal navigation links (nav is JS-rendered).

**Implications:** indexing possible but fragile; social scrapers (which often do not execute JS) see no body content; reliability suffers because graphics failure removes content. **Recommendation:** build-time prerendering or static-first shell with essential content in HTML (Q210). **Verification:** Verified (source + prior browser experiments). **Limitation:** no Search Console data (Q209).

---

### Question 203 — Page Title and Meta Description Strategy

**Existing title** (L9) is accurate to broad positioning but does not match the seven hero roles; description (L10) is keyword-heavy: repeats "Hariom Balang" 4×, "developer", "software engineer", "YCCE", "Python", "AI ML", "React", "Node.js", plus a hire call-to-action. It does not mention current Capgemini role or backend/.NET work, which appear in the site. No truncation guarantees can be asserted (SERP rendering varies).

**Five evidence-based alternatives (owner approval required):**
1. Software Engineer | Backend, Full-Stack & Applied ML — Hariom Balang, Capgemini Trainee Analyst; Python/Django/.NET projects.
2. Python & Django Developer | Hariom Balang — EV charging prediction, crypto portfolio tools, B.Tech Computer Technology.
3. .NET Backend Developer | Hariom Balang — C#, REST APIs, SQL Server, Docker/CI-CD at Capgemini.
4. Machine Learning Engineer Portfolio | Hariom Balang — XGBoost/Random Forest demand prediction, geodata ML training.
5. Hariom Balang — Software Engineering & Applied AI Projects — verified projects, certifications, résumé.

Avoid claiming seniority or invented metrics. **Verification:** Verified current; alternatives Heuristic/Subjective.

---

### Question 204 — Keyword and Professional Search Intent Strategy

| Intent | Supporting content | Status |
|---|---|---|
| "Hariom Balang" | title, OG, JSON-LD, hero | supported |
| Software Engineer | title, availability line | supported |
| Backend Developer | Capgemini C#/.NET/REST/T-SQL | supported |
| Full-Stack Developer | title, Django + React portfolio | partially supported |
| Python Developer | EVOptima/Crypto, Infosys | supported |
| .NET Developer | Capgemini bullets | supported |
| ML Engineer | EVOptima models, ISRO/Edunet | supported but no metrics |
| EV charging demand prediction | EVOptima card | supported (no dataset/metrics) |
| Workforce Management System | **absent** | unsupported until owner verification |
| R² 0.92, patent published | **absent** | unsupported in site; previously reported via owner resume (doc 04) |

No keyword tools available → all keyword recommendations are **qualitative**. Improve coverage naturally in headings/case studies, not meta stuffing. **Verification:** Partially Verified.

---

### Question 205 — Semantic HTML and SEO Content Structure

Measured DOM: `header=0`, `nav=1`, `main=0`, `footer=1`, `section=10`, h1=1, h2=6, h3=27, skip link=0. H1→h2→h3 order is mostly logical; `<section>` elements lack accessible names; timeline is non-semantic divs; project/certificate cards are generic divs; icon-only controls are `<div onClick>`; hero scroll link has no text. For crawlers, absence of `<main>` and semantic article/list structures weakens content understanding; for assistive tech these are confirmed defects. **Proposed evidence-first structure:** `<header>` (logo+nav+resume), `<main id="main">` with `<section aria-labelledby>` per area, `<article>` for each project/experience, `<ol>` for timeline, `<figure>/<figcaption>` only where captions add meaning, `<footer>`. **Distinction:** missing landmarks = accessibility defect + SEO recommendation; heading hierarchy mostly acceptable. **Verification:** Verified.

---

### Question 206 — Structured Data and Schema Markup

`index.html:28–56` JSON-LD `@type: Person` with `name`, `jobTitle` "Full Stack Developer & Software Engineer", `description`, `alumniOf` (YCCE Computer Technology; Jawahar Navodaya Vidyalaya), `knowsAbout` array, `hasCredential` (B.Tech, recognizedBy YCCE). Syntax appears valid (parsed as script block in HTML; not independently validated with a schema validator — unavailable). Missing/weak: no `url`, no `sameAs` (GitHub/LinkedIn/Instagram/X), no `image`, no `worksFor` (Capgemini), no contact info, no `alumniOf` for school with dates; job title conflicts with hero roles; "hasCredential" duplicates education. Appropriate types for portfolio: `Person` (identity), `ProfilePage` (page), `WebSite` (site), `CreativeWork`/`SoftwareApplication` only for real projects with evidence. Do not claim rich-result eligibility. **Verification:** Partially Verified; validator unavailable.

---

### Question 207 — Robots.txt, Sitemap and Indexing Directives

**Production:** `robots.txt` → 404, `sitemap.xml` → 404 (verified). `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">` at `index.html:13` — permits indexing. No `X-Robots-Tag` observed in production headers. Canonical tag exists but points to GitHub repo (Q208). No `netlify.toml`/`_headers`/`_redirects` in repo, so preview deployments may be publicly reachable and crawlable (no noindex mechanism found). GitHub Pages URLs returned 404 in Round 2. **Single-page sitemap strategy:** one URL with optional hash fragments (hashes are not separately indexed); a future multi-page case-study site would need a real XML sitemap listing each page. **Verification:** Verified. **Do not create sitemap now.**

---

### Question 208 — Canonical URLs, Redirects and Duplicate Content

Intended production URL from GitHub profile blog and verified 200 response: `https://hariombalang.netlify.app/`. Canonical currently `https://github.com/hariombalang.git`-style repo URL (`index.html:14` — actually `hariom710/harry-portfolio.git`), which is a **different destination** and likely 404 (Round 2 API). No custom domain evidence (DNS resolves `*.netlify.app`, cert CN `*.netlify.app`). HTTP→HTTPS behavior not directly tested (only HTTPS requested); DNS has 2 IPv4 + 2 IPv6 addresses. Trailing slash: root `/` served; internal hashes do not change path. Query parameters: none used. Alternate deployments: GitHub Pages candidates 404; Netlify preview URLs unknown/possible. **Canonical should be `https://hariombalang.netlify.app/` unless owner confirms a custom domain.** Duplicate content risk low but canonical misconfiguration can dilute signals. **Verification:** Partially Verified (no HTTP redirect test, no dashboard).

---

### Question 209 — Search Indexing and Search Console Readiness

Available public evidence: verification meta `E0c***` (redacted) at `index.html:61` and `public/googlec99cac2a095c58d9.html`; robots meta permits indexing; no sitemap; canonical wrong. **Not verifiable:** whether Search Console property exists, index coverage, URL inspection, crawl errors, mobile usability, Core Web Vitals field data, impressions/queries/CTR, Bing Webmaster configuration — all require account access. A public site: query was not treated as evidence (per instruction). **How to verify later:** owner signs into Search Console → Coverage, URL Inspection, Core Web Vitals, Search Results; Bing Webmaster Tools similarly; periodically check `site:` results cautiously. **Verification:** Partially Verified; no fabricated data.

---

### Question 210 — SEO Architecture Alternatives

| | A: improved SPA | B: SPA + build-time prerender | C: static-first + interactive islands |
|---|---|---|---|
| Initial HTML completeness | metadata only | full professional content | full content |
| Crawlability | JS-dependent | strong | strongest |
| Performance | current 2.85 s FCP | ~static shell, faster | best |
| A11y | unchanged until fixed | same | can design fresh |
| Hosting | Netlify static | Netlify static | Netlify static |
| Build complexity | low | medium | medium–high |
| Routing | hash | hash or generated routes | real project pages |
| Social sharing | poor (no body) | good | best |
| Migration risk | none | low–medium | medium |

**Recommendation:** B as the smallest change that resolves JS-dependent crawlability and social previews while retaining React/Vite; C if dedicated case-study pages become a priority. No prototype measured. **Verification:** Estimated/Subjective Recommendation.

---

## SECTION W — Social Sharing, Content Integrity and Link Reliability

### Question 211 — Open Graph and Social Sharing Audit

Present: `og:type=website`, `og:title`, `og:description`, `og:site_name` (`index.html:17–19`). **Missing:** `og:image`, `og:image:width/height/alt`, `og:url`, `og:locale`. Production GET confirmed `og:image` absent. Dimensions/absolute URLs therefore not applicable. LinkedIn/WhatsApp/Facebook previews will likely show title/description and no image; this is a metadata-based prediction, **not actual platform testing**. **Proposed strategy:** one 1200×630 PNG/WebP of the owner's real work or a clean typographic card, absolute `https://hariombalang.netlify.app/...` URL, `og:url` = canonical, alt text. Do not generate assets now. **Verification:** Verified metadata; platform behavior Unverified.

---

### Question 212 — Twitter/X Cards, Favicons and Browser Identity

Present: `twitter:card=summary_large_image`, `twitter:title`, `twitter:description` (L24–25) — but with no image, `summary_large_image` may fall back. Favicon `/logo.svg` (L5) exists in `public/logo.svg`; `src/assets/logo.svg` (118 kB) is the large in-app logo. No Apple touch icon, no web manifest, no `theme-color` meta found. SVG favicon support is good in modern browsers but older browsers may need PNG fallback. **Minimum professional identity:** favicon (SVG + PNG fallback), title, description, theme-color, OG image, consistent logo. A PWA/manifest provides no genuine value for a portfolio with no offline/app use — do not add solely for completeness. **Verification:** Verified.

---

### Question 213 — Complete Internal Link Audit

Inventory (from `Navbar.jsx`, `Hero.jsx`, `constants/index.js`, component sources; verified in Round 3 browser):
- Navbar logo `<Link to="/">` → scroll top; works.
- Desktop/mobile nav `#about` (scrollY 836), `#work` → **Experience** (2815), `#contact` (10149). Hero scroll dot `#about`.
- Section IDs from `SectionWrapper`: hero, about, work, tech, works, certificates, profiles, contact, footer.
- `#tech`, `#works`, `#certificates`, `#profiles`, `#footer` exist but have **no nav entries** (orphans from nav perspective).
- In-page hash changes work when the app is mounted; **direct `/#about`, `/#contact`, `/#works` in fresh contexts → scrollY 0**; reload with hash → scrollY 0; browser back/forward works.
- Footer social links are external; coding profile links external.
- Fixed header offset via `.hash-span` margin-top -100px works for in-page navigation.
**Proposed corrected map:** Home → top, Projects → `#works`, Experience → `#work`, Skills → `#tech`, Contact → `#contact`, Résumé → external; plus post-mount hash scroll effect. **Verification:** Verified.

---

### Question 214 — Complete External Link Audit

Inventory (from source; only low-volume checks performed where permitted):
- Resume: Google Drive `Hariom_Balang_Resume1.pdf` — webfetch returned title + "Sign in" → authentication/permission required; **not publicly readable**.
- Project repos: EVOptima, GloriousSafari.com, Crypto_Manager (GitHub URLs in `constants/index.js`) — **not probed individually in this round**; availability Unknown.
- Demos: Drive folder for GloriousSafari and Crypto; Oracle badge URL; certificate Drive folder (generic).
- Profiles: GitHub, LeetCode, CodeChef, Codeforces (`CodingProfiles.jsx`), LinkedIn/Instagram/X (`Footer.jsx`).
- All 19 external anchors have `rel="noopener noreferrer"` and `target="_blank"` (verified Round 3). Three `window.open(...,"_blank")` calls (`Works.jsx:35,39`, `Certificates.jsx:33`) lack explicit `noopener` feature.
- GitHub API for `hariom710/hariombalang` and `hariom710/harry-portfolio` → 404 (Round 2); profile blog resolved.
**No link classified broken solely on one response.** **Verification:** Partially Verified.

---

### Question 215 — Resume Accessibility and Version Management

Current: `Navbar.jsx:48,89` → Google Drive PDF; `target="_blank"`, `rel="noopener noreferrer"`; same URL desktop/mobile. Non-intrusive fetch: page title `Hariom_Balang_Resume1.pdf - Google Drive` with "Sign in" → **not publicly accessible without authentication**. Document type inferred from title only; content **cannot be verified**. Link opens Drive viewer (not a direct download), so a label "Download résumé" would be misleading. No version metadata. Mobile link works as an anchor but document access still requires sign-in. Comparison: Drive (current, external dependency, auth friction) vs public PDF (reliable, needs owner privacy approval) vs HTML résumé (accessible/searchable, more maintenance) vs PDF+HTML (best convenience, highest effort). **Verification:** Verified link; content Unknown.

---

### Question 216 — Project Repository and Demonstration Verification

Displayed projects: EVOptima, GloriousSafari, Crypto Manager with GitHub + demo links in `constants/index.js`. No repository cloning or code execution performed (forbidden). Public README/technologies/architecture/testing/license evidence **not inspected** — Unverified. Portfolio claims vs repository evidence cannot be compared yet. Doc 04 reports previously shared resume evidence: EVOptima R² 0.92, Crypto Flask, Workforce Management System — none present on site; these require owner confirmation. No invented metrics added. **Verification:** Unknown (repositories not probed). **Future:** low-volume GET of public READMEs after owner confirms repository visibility.

---

### Question 217 — Professional Content Integrity and Freshness

Discrepancy register (site values verified in source; "previously shared resume" values come from doc 04, owner-provided but not independently re-verified):

| Field | Website | Previously shared resume | Status |
|---|---|---|---|
| B.Tech CGPA | 8.05 (`About.jsx:15`) | 8.08 | Conflict — confirm |
| HSC | 88% (`About.jsx:27`) | 88.20% | Conflict — confirm |
| SSC | 94% (`About.jsx:40`) | 91.67% | Conflict — confirm |
| Capgemini dates | Jan 2026–Present (`constants:132`) | Jan–May 2026 | Conflict — confirm |
| B.Tech dates | 2022–2026 | Nov 2022–Jun 2026 | Conflict — confirm |
| Patent | "Filed" (`constants:259`) | "Published" | Conflict — confirm legal status |
| EVOptima R² | not specified | 0.92 | Missing evidence on site |
| Workforce Management System | absent | included | Missing from site |
| Crypto framework | Python/SQLite | Flask also mentioned | Potential inconsistency |
| Copyright year | dynamic `new Date()` (`Footer.jsx:67`) | — | fine |
| Availability | Software/ML roles (`Contact.jsx:80`) | — | can become stale |

**No value changed.** **Verification:** Verified site values; resume values Historical/Owner-reported.

---

### Question 218 — Credential and Achievement Verification Architecture

Current: 8 certificates in `constants/index.js:331–448`; most `credential_link` point to one generic Google Drive folder; Oracle has a specific badge URL; images are certificate screenshots. Issuer names present; **no credential IDs, issue dates beyond display date, or verification URLs per item**. Classifications mixed: HackerRank Python (earned cert), Oracle OCI AI Foundations (earned cert), EC-Council EHE (course), ISRO/Edunet/SmartBridge/Udemy/Infosys (training/course), Kho-Kho (participation). Patent status only "filed" without number. **Proposed data model:** `{ id, title, issuer, type: certification|course|training|participation, issueDate, credentialId?, verificationUrl, evidenceUrl, status, notes }` with `evidenceStatus: verified|self-reported|pending`. Do not publish private IDs without approval. **Verification:** Verified current; model Subjective Recommendation.

---

### Question 219 — Content Governance and Automated Validation

Current: data in `constants/index.js` + `About.jsx` + `CodingProfiles.jsx` + `index.html` JSON-LD + README — duplicated name/roles, no validation. **Proposed lightweight validation (no new deps):** a small Node script run in CI that checks: required keys present; ISO date format; unique IDs; URL syntax via `new URL()`; no duplicate links; image paths exist; alt text present; project required fields; title consistency between profile/meta/JSON-LD; stale availability flag (`reviewBy` date). Compare: plain JS assertions (zero deps, sufficient here), TypeScript types (compile-time, migration cost), JSON Schema (robust, extra dep), existing ESLint (not content-aware). **Workflow:** content change → validate → build → preview → owner review → deployment. **Verification:** Verified problem; proposal Estimated.

---

### Question 220 — Consolidated SEO and Content Reliability Assessment

**Confirmed defects:** canonical points to repo URL; `og:image`/`og:url` missing; robots.txt and sitemap.xml 404; no `<main>`/skip link; body content absent from initial HTML; Work→Experience mismatch; direct-hash failure; resume requires sign-in; content discrepancies with previously shared resume; generic credential links. **Strengths:** title/description/robots meta/JSON-LD present; HTTPS + HSTS; real project content; 19 external links with `noopener noreferrer`. **Recommendations:** prerender/static-first (B), correct canonical + social metadata, centralized content, verified résumé, evidence-linked credentials. **Owner decisions:** canonical/domain, professional identity, patent status, resume publishing, credential IDs. **Acceptance:** valid structured data, indexable HTML content, 0 broken essential links, consistent metadata. **Verification:** Verified defects; recommendations proposed.

---

## SECTION X — Testing, Quality Assurance and Regression Prevention

### Question 221 — Existing Testing Infrastructure Audit

**Existing:** `package.json` scripts only `dev`, `build`, `preview`, `lint`, `deploy` — **no test script**. `npm ls --depth=0` shows no Jest/Vitest/Cypress/Playwright/axe packages; only ESLint tooling. No test directories or config files found. `.eslintrc.cjs` is the only quality config. Playwright MCP exists as an external tool (used in investigations) but is **not a project dev dependency**. **Executed checks:** `npm run build` (success, 22.10 s Vite, 29.48 s wall, 104 files, 23,306,952 B) and `npm run lint` in Round 1 (136 problems). No automated tests exist to run. **Verification:** Verified.

---

### Question 222 — Unit Testing Strategy

Suitable pure logic: contact validation (`trim`, email format, length, control chars); `navLinks`/section-ID mapping; `fadeIn`/`slideIn`/`staggerContainer` variant factories; `useIsMobile` breakpoint predicate; asset selection (mobile ball count 6); reduced-motion preference detection; WebGL capability detection; error-boundary fallback selection; date formatting; credential model validation; URL safety (scheme allowlist). **Minimal approach:** Node's built-in `node:test` + `assert` (zero new dependencies) for pure modules; no DOM needed. Alternative: Vitest (better DX, new dependency) or Jest (heavier). **Prioritized tests:** P1 contact validation + nav mapping + graphics fallback; P2 date/credential validation; P3 motion helpers. **Verification:** Verified inventory; plan Estimated.

---

### Question 223 — Component and Integration Testing Strategy

Components requiring tests: Navbar (desktop/mobile toggle, active link, Escape — currently fails), Hero (static identity under no-JS/reduced-motion), ProjectCard (labelled links, image fallback), Contact form (validation/loading/success/error with mocked EmailJS), ErrorBoundary (model failure → static fallback), Skill category component, SectionWrapper (anchor + reduced-motion), Footer (icon/link correctness). **Mock:** `emailjs.send` (never real network), `useGLTF`/canvas contexts, `matchMedia`, `IntersectionObserver`. **Contact testing:** intercept with a fake resolved/rejected promise; assert form reset only on success, error status visible, no duplicate submit. **Complexity:** medium; needs a DOM test environment (dependency decision). **Verification:** Verified current gaps; plan Subjective Recommendation.

---

### Question 224 — End-to-End User Journey Testing

Define 20 scenarios as specified; **currently none automated**. Safe diagnostics already performed in prior rounds cover: first visit, direct hash (fail), refresh (fail), back/forward (pass), keyboard tab order, mobile menu (Escape fail), graphics-disabled (blank page), blocked model (blank page), throttled load. Not yet run: mocked contact submit success/failure, missing image, unknown URL, case-study expansion (does not exist), slow-network full completion. **Mocked contact testing must intercept `api.emailjs.com` and never send.** **Acceptance:** each journey passes desktop + mobile; critical failures block release. **Verification:** Partially Verified (some journeys exercised diagnostically).

---

### Question 225 — Browser Compatibility Testing

Installed: Playwright chromium-1254/1255 + headless shells only; `chrome`, `msedge`, `firefox`, `webkit` not on PATH. **Tested:** Chromium 158.0.0.0 (ANGLE/AMD Radeon, D3D11). **Not tested:** Google Chrome stable, Edge, Firefox, Safari, iOS Safari, Android Chrome. WebKit automation ≠ Safari. Known risks from source: `matchMedia.addEventListener` (Safari <14), SVG WebGL textures, CSS `mask-composite`, WebGL context limits, WebP support. **Matrix:** layout/CSS/nav/forms/animations — Chromium verified; all others pending; WebGL disabled — tested, fails. **Verification:** Verified environment; compatibility Unverified.

---

### Question 226 — Responsive and Physical Device Testing

Prior Round 3 matrix (Chromium emulation): 320×568, 360×800, 390×844, 414×896 all +36 px overflow, 8 canvases; 768×1024 no overflow, 8 canvases; 1024×768, 1280×720, 1440×900, 1920×1080, 2560×1440 no overflow, 16 canvases; 844×390 landscape no overflow, 16 canvases. Root cause: `About.jsx:50` EducationCard `x: ±60` transform. **All results are browser emulation, not physical devices.** DPR 2 emulation and DPR 4 probe done; real zoom/text enlargement not executed. **Physical-device checklist:** iPhone SE/14 Safari, Android Chrome low-end, tablet portrait/landscape, 200%/400% zoom, enlarged text, reduced-motion OS setting, touch target measurement, GPU context loss. **Verification:** Verified emulation; physical Unknown.

---

### Question 227 — Automated Accessibility Testing

No axe/Lighthouse installed; no automated a11y tool executed. Diagnostics from Round 3: accessible names missing on 5 footer links + hero scroll link + icon controls; no `<main>`/`<header>`/skip link; duplicate IDs not found; ARIA attributes absent; form labels via wrapping labels (placeholders also used); measured contrast 16.11/8.50/15.31/8.50/5.36/8.50/18.28 — all pass AA; 58 running animations under reduced-motion; focus outline `auto` visible; 36 px overflow at 320–414. **Automated tools cannot verify:** screen-reader announcement quality, focus restoration meaning, cognitive load, real gesture usability. A perfect Lighthouse a11y score ≠ WCAG compliance. **Verification:** Partially Verified (manual diagnostics only).

---

### Question 228 — Manual Accessibility and Assistive Technology Testing

No real screen reader available. Performed: accessibility-tree snapshot (Playwright), keyboard Tab walkthrough (12 presses), direct hash/reload tests, reduced-motion emulation, contrast computation, viewport matrix. **Findings:** logical heading order; unnamed hero link; icon-only `<div>` controls not focusable; mobile menu `<img onClick>` not keyboard operable and Escape fails; focus visible (`outline:auto`); no focus trap/management; form feedback via `alert()` (blocking, no status region); decorative emoji exposed; canvases unnamed. **Not performed:** NVDA/VoiceOver, landmark navigation, heading jump, screen-reader form errors, real zoom. **Future checklist:** screen reader (NVDA+Firefox, VoiceOver+Safari), keyboard-only full journey, 200% zoom/reflow, reduced motion, graphics-disabled content, focus restoration. **Verification:** Partially Verified.

---

### Question 229 — Visual Regression Testing Strategy

No baseline screenshots committed. Strategy: Playwright screenshot baselines at 1440×900, 1024×768, 768×1024, 390×844, 320×568 for hero, About, experience, projects, contact, footer; component-level screenshots for cards/mobile menu; reduced-motion static state; loading/error fallbacks. **Nondeterminism handling:** freeze Typewriter to first word via test hook or mock; disable CSS animations (`animation-play-state: paused`) or emulate reduced-motion; inject fixed date; mock fonts (or wait for `document.fonts.ready`); disable WebGL or use deterministic static fallback; wait for `networkidle`. Tolerances: ~0.2% pixel difference or SSIM >0.99, with manual review — not every pixel diff is a defect. Naming: `<section>-<viewport>-<state>.png`; retention 30 days in CI artifacts. **Verification:** Subjective Recommendation; no baselines created.

---

### Question 230 — Performance Regression Testing

Methodology from Round 2: fresh contexts, `Network.setCacheDisabled` for cold, explicit CDP latency/throughput/CPU rate, PerformanceObserver registered pre-navigation, ≥3 runs, median + range. **Existing baselines:** desktop cold median FCP/LCP 2,848 ms, transfer 20.75 MB, 57 3D requests, 16 contexts; mobile cold 2,564 ms, 4.93 MB, 8 contexts; throttled desktop 4,172 ms, mobile 4,184 ms; warm 604→408→336 ms; frame median 6.90 ms, p95 7.00 ms, 4/180 frames >33 ms; long tasks 61/71/75 ms. **Unavailable:** TBT, INP, Speed Index, Lighthouse scores, production field CWV. Proposed gate: cold desktop FCP ≤1.8 s (currently fails), LCP ≤2.5 s (currently fails), CLS ≤0.1 (pass), core transfer ≤500 KB (currently fails). **Verification:** Verified baselines; gate proposed.

---

## SECTION Y — Reliability, Security, Hosting and Network Infrastructure

### Question 231 — Failure Injection and Resilience Testing

Safe local interceptions performed in Round 2/3: block `scene.gltf`/`scene.bin`/textures → whole page blank; WebGL `getContext` → null → blank page with `THREE.WebGLRenderer: Error creating WebGL context.` ×6; background tab → draw calls fell from 434 to 50 per 3 s (browser throttling, not app logic). **Not yet tested:** optional JS chunk failure, font failure, project image failure, contact service timeout/offline (would require mocking, safe but not executed). Observed console error: `computeBoundingSphere` NaN; WebGL texture warnings. Essential content did **not** remain accessible in tested failures. **Acceptance target:** zero whole-page failures. **Verification:** Verified for tested cases; others Unknown.

---

### Question 232 — Security Regression Testing Strategy

Revalidated: `npm audit` (Round 2) 42 entries / ~79 advisories; production-only 13 (0 critical, 10 high, 3 moderate); criticals dev-only (`@babel/traverse`, `cross-spawn`). No production exploit demonstrated. Strategy: (1) `npm audit --omit=dev` on every PR with documented exceptions; (2) full audit scheduled; (3) secret scanning of diffs (EmailJS IDs intentionally public but recipient should be minimized); (4) CSP Report-Only before enforcement; (5) external-link `rel`/scheme lint; (6) input-validation unit tests; (7) `dangerouslySetInnerHTML` grep gate; (8) lockfile integrity check (`npm ci`). Distinguish advisory entries from reachable vulnerabilities. No exploitation attempts. **Verification:** Verified baseline; strategy proposed.

---

### Question 233 — Build Quality and Production Artifact Validation

`npm run build` re-executed: wall 29.48 s, Vite reported 22.10 s, 1548 modules (prior), 104 files, 23,306,952 B (~22.23 MB). Chunks: `index-e35aece5.js` 74.90 kB (25.92 gzip), `motion-a024de37.js` 96.47 kB (32.59), `vendor-7b49dea0.js` 152.62 kB (49.50), `three-974bdb8c.js` 879.01 kB (240.87), CSS 33.06 kB (7.14). Warnings: >500 kB chunk, outdated `caniuse-lite`, `eval()` in `@chevrotain/utils` and `@mediapipe/tasks-vision`. Unused emitted asset `SMARTFARM-cf9a2a24.webp` 352.39 kB. No source maps by default. No secrets found in artifacts beyond intentional public EmailJS identifiers (redacted). Hashes match Round 2 except entry (production `848b4e4c`). **Verification:** Verified.

---

### Question 234 — Test Coverage and Quality Gate Strategy

**Current coverage:** zero automated statement/branch/function/line coverage; critical journeys manually probed; failure scenarios partially probed; accessibility manually diagnosed; browser coverage Chromium only. **Proposed meaningful targets (not arbitrary 100%):** 100% branch coverage on validation/navigation-mapping/credential-model modules; 0 uncovered critical user journeys; 100% of confirmed regression defects have a test; failure-injection tests for each graphics subsystem; accessibility checks on all interactive primitives; Chromium + Firefox + WebKit smoke. **Gate matrix:** local dev — lint + build; PR — unit + component + a11y + audit + performance budget; release candidate — E2E + visual regression + manual a11y + owner approval; scheduled — security audit + link check. **Verification:** Verified current gap; targets Estimated.

---

### Question 235 — Complete Hosting Architecture Audit

Repository evidence: `package.json:7` deploy script = `vite build && gh-pages -b main -d dist --repo=https://github.com/hariom710/harry-portfolio.git`; `vite.config.js` `base:''`; no `netlify.toml`, `_headers`, `_redirects`, `.github/workflows`, `robots.txt`, `sitemap.xml`. Git origin `hariom710/hariombalang.git`; active worktree detached at `7f3a0c9`; main repo branch `main`. Production (verified): `https://hariombalang.netlify.app/`, Netlify Edge, HSTS, `Cache-Control: public,max-age=0,must-revalidate`, ETag, Brotli on JS. **No repository file documents Netlify build command, publish dir, Node version, preview deployments, or environment config** — those exist only in Netlify account settings (no access). GitHub Pages config appears stale. **Verification:** Partially Verified.

---

### Question 236 — Deployment Provenance and Environment Consistency

Local HEAD `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`; local build entry `index-e35aece5.js`; production entry `index-848b4e4c.js`; shared vendor/three/motion/CSS hashes match. Production HTML 4,290 B. **Cannot map live deployment to a specific commit** without Netlify build logs/deploy metadata. Alternative explanations: different source commit, environment variables, build tool version, stale deployment, different local file state at build time. **Proposed provenance:** expose `window.__BUILD_SHA__` from `git rev-parse --short HEAD` at build time via Vite `define`, add an HTML comment with commit/date, store deploy ID in a documented release log; verify post-deploy by fetching the marker. **Verification:** Verified mismatch; cause Unknown.

---

### Question 237 — DNS, Domain and TLS Audit

`nslookup hariombalang.netlify.app`: A records `52.74.6.109`, `13.215.239.219`; AAAA `2406:da18:b3d:e201::258`, `::259` (AWS/Netlify edge addresses; geographic location not claimed). No custom domain CNAME found in repo. TLS (`openssl s_client`, non-intrusive): certificate CN `*.netlify.app`, issuer `DigiCert Global G2 TLS RSA SHA256 2020 CA1`, `Verify return code: 0 (ok)`, protocol **TLSv1.3**, cipher `TLS_AES_128_GCM_SHA256`. HSTS `max-age=31536000; includeSubDomains; preload` present. HTTP→HTTPS redirect not tested. **Custom domain tradeoffs:** professionalism/memory vs DNS/TLS management and renewal responsibility; not required. **Verification:** Verified (DNS/TLS observed); no aggressive scanning.

---

### Question 238 — CDN and Edge Delivery Analysis

Production headers: `Server: Netlify`, `Cache-Status: "Netlify Edge"; fwd=miss; fwd-status=200; stored` on first HTML GET; JS GET with `Accept-Encoding: gzip, deflate, br` returned `Cache-Status: "Netlify Edge"; hit; ttl=31535039`, `Age: 961`, `Content-Encoding: br`, `Content-Length: 229,387` (Brotli wire) for `three-974bdb8c.js` (raw 879,010 B). `Vary: Accept-Encoding`, `ETag`, `Accept-Ranges: bytes`. Compression on HTML: `Vary: Accept-Encoding` but no explicit Content-Encoding observed with default client; JS confirmed Brotli. No geographic edge location or global latency measured. **Verification:** Verified for sampled assets; no fabricated CDN claims.

---

### Question 239 — Caching Strategy Audit

Observed `Cache-Control: public,max-age=0,must-revalidate` on HTML and fingerprinted JS/CSS (Q233/238) — revalidation on every request, despite content hashes. Edge cache still stored assets with ~1-year TTL internally (`Cache-Status` hit). ETag present. `robots.txt`/sitemap absent (nothing to cache). No fonts hosted locally (Google Fonts `max-age=86400` observed Round 2). 3D assets in `public/` are **unversioned** (`/desktop_pc/scene.gltf`), so immutable caching would be unsafe without versioning. **Proposed:** HTML `no-cache`/short max-age with revalidation; hashed assets `public,max-age=31536000,immutable`; unversioned models/images moderate TTL + ETag; version model paths if immutable caching desired. **Verification:** Verified headers; policy proposed.

---

### Question 240 — Production Network Latency and Compression

Timing from Windows 11 host, 2026-12-14 ~04:00 UTC, PowerShell `Invoke-WebRequest`, warm DNS/TLS, default client: HTML 3 runs **558 ms / 127 ms / 130 ms** total (first includes edge miss; `Age` 6,197/6,198); JS `three-974bdb8c.js` **1,415 ms** with Brotli (229,387 B wire) on edge hit. DNS lookup and TLS handshake were **not separately timed** (nslookup/openssl used only for records/cert); TTFB alone not extracted from these runs. Local preview TTFB 5–8 ms is **not comparable**. `Content-Encoding: br` confirmed only when explicit Accept-Encoding sent. **Limitations:** single geographic/network context, small sample, no cold DNS/TLS timing, no HTTP/2 evidence (HTTP/1.1 reported by .NET client). **Verification:** Verified measurements; no invented values.

---

## SECTION Z — CI/CD, Monitoring, Maintenance and Production Readiness

### Question 241 — Production Security Headers and CSP Readiness

Observed production headers: `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` ✅; `Vary: Accept-Encoding`, `ETag`, `Cache-Control`, `Server`, `Cache-Status`, `X-Nf-Request-Id`. **Absent:** CSP, CSP-Report-Only, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors`, COOP/COEP/CORP. Relevance: nosniff and Referrer-Policy are low-risk additions; CSP requires allowing `fonts.googleapis.com`/`fonts.gstatic.com`, `api.emailjs.com`, `'self'`, and handling 15 inline styles (likely `'unsafe-inline'` for style) plus ~79 kB inline script? (no inline script found — script-src `'self'` should work; bundled `eval()` presence must be runtime-tested, not assumed to require `unsafe-eval`). `frame-ancestors 'none'` needs header, not meta. Do not add COOP/COEP without need (would risk font/EmailJS compatibility). **Staged rollout:** inventory → Report-Only → fix violations → enforce. **Verification:** Verified headers; CSP compatibility untested.

---

### Question 242 — Third-Party Services and Privacy Audit

| Service | Trigger | Data | Privacy | Failure |
|---|---|---|---|---|
| Google Fonts | automatic | IP/UA/referer, CSS + 6 WOFF2 | third-party metadata | fallback sans-serif |
| EmailJS | form submit | name/email/message, recipient, public IDs | intentional transmission | `alert()` error |
| Google Drive | click | click-through | external | viewer may require sign-in |
| GitHub/social/coding profiles | click | click-through | external | link may 404 |
| Oracle badge | click | click-through | external | — |
| Analytics | none | none | good | — |
| Cookies/storage | none found | none | good | — |

No tracking introduced. Self-hosting fonts would remove automatic third-party requests (license check needed). **Verification:** Verified source + network logs.

---

### Question 243 — Continuous Integration Architecture

**Current:** no CI workflows/config; no automated install/build/lint/test/audit/link/performance checks. Proposed lightweight CI: on PR/push — `npm ci` (lockfile integrity) → `npm run lint` (currently failing → must be fixed first) → `npm run build` → `node` content validation → `npm audit --omit=dev` with exception log → link check → optional Lighthouse CI on preview. Scheduled weekly: full audit + outdated check + link check. Release candidates: E2E + visual regression + manual a11y + owner approval. **Estimated complexity:** low-medium; no new CI services required beyond existing Git host/Netlify build hooks. No exact cost/time invented. **Verification:** Verified absence; architecture Estimated.

---

### Question 244 — Continuous Deployment and Release Management

**Current:** repository contains only a `gh-pages` deploy script pointing to `harry-portfolio.git`; production is Netlify (source repo/branch unknown to repository); no evidence of CI gates, preview deployments, approvals, deployment history access, or rollback procedure. **Compare:** GitHub Pages (simple, tied to branch, no previews by default, public repo concerns) vs Netlify (deploy previews, branch controls, instant rollback, headers config, build env). Given production is Netlify, standardize on Netlify with documented build command/publish dir/Node version. **Proposed controlled release:** PR checks → owner approval → merge to designated branch → Netlify preview → smoke tests → promote to production → post-deploy verification (HTML marker, headers, links) → documented rollback to previous deploy ID. **Verification:** Partially Verified; remote settings Unknown.

---

### Question 245 — Dependency Maintenance and Supply-Chain Governance

Current: npm + committed lockfile v3 (432 sha512 integrity hashes, all `registry.npmjs.org`, no Git deps, 3 packages with install scripts, 25 optional, 46 peer declarations); Node 22.21.1 locally; 42 advisories; duplicate maath 0.7.0/0.6.0 and fflate 0.6.10/0.8.2. **Policy:** pin lockfile, `npm ci` in CI; weekly `npm audit` + `npm outdated` review; security patches within semver within 7 days; major upgrades staged with peer verification and rollback; dependency addition requires purpose/size/license/maintenance review; review lockfile diffs; verify lifecycle scripts; document accepted risks. Automated update tools (Dependabot/Renovate) only if their PR volume is manageable. **Verification:** Verified inventory; policy proposed.

---

### Question 246 — Error Monitoring, Logging and Observability

**Current:** no global error handler, no React error boundary, no unhandled-rejection handler, no production error reporting, no uptime monitoring, no build monitoring; contact errors only via `alert()`/`console.error`; graphics failures surface as console errors and blank page. **Options:** no monitoring (current, zero cost, blind), local console (dev only), privacy-conscious aggregate error reporting (needs owner approval), external service (Sentry-like; adds dependency/privacy), uptime checks (simple URL monitor). **Recommendation minimum:** React error boundaries + a small `window.onerror`/`unhandledrejection` logger to console in dev, plus an external uptime check on production URL; no visitor-level tracking without approval. **Verification:** Verified absence; strategy proposed.

---

### Question 247 — Analytics and Core Web Vitals Monitoring Strategy

**Current:** no analytics, no RUM, no field CWV. Distinctions: lab metrics (local Lighthouse/synthetic, reproducible but not real users), field CWV (real-user p75 for LCP/INP/CLS), Lighthouse score (lab diagnostic), traffic analytics (visits/referrers), conversion analytics (contact submissions). **Minimum suitable strategy:** Search Console (already verification meta present) for impressions/queries/indexing; optional hosting-provided aggregate bandwidth stats; no cookies/fingerprinting; periodic local synthetic benchmarks with documented conditions; field CWV only if a privacy-conscious RUM tool is explicitly approved. **Do not invent visitor counts or field metrics.** **Verification:** Verified absence; strategy proposed.

---

### Question 248 — Documentation and Developer Experience

**Current docs (all in main repo, untracked, absent from worktree):** four investigation documents (Q final verification). `README.md` in worktree has setup commands but no testing/env/deployment/architecture/content-update docs. No `.env.example` despite commented EmailJS env vars. **Proposed structure:** README (quick start), `docs/05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md` (this round), `docs/06_FINAL_IMPLEMENTATION_ROADMAP.md`, `MASTER_PROJECT_REQUIREMENTS.md` (consolidated authoritative requirements), `docs/tokens.md`, `docs/content-guide.md`, `docs/deployment.md`, `docs/incident-playbook.md`. **Preventing worktree invisibility:** keep `docs/` tracked in Git, commit them, and verify `Test-Path docs/` in the **active** worktree before agent work; add a README pointer to `MASTER_PROJECT_REQUIREMENTS.md`. **Verification:** Verified paths; no files created.

---

### Question 249 — Backup, Rollback and Disaster Recovery

**Available:** Git history (main repo `main` branch, worktree commit `7f3a0c9`), remote origin (private/404 publicly but local remote configured), `dist/` reproducible via `npm run build`, lockfile, source assets, assets in `public/`. **Not available/verified:** Netlify deploy history access, previous deploy IDs, resume source (Drive only), EmailJS configuration export, DNS zone records in repo, credential documents. **Proposed playbooks:** failed deployment → redeploy previous Netlify deploy ID; broken build → revert commit, `npm ci` rebuild; source deletion → restore from Git; incorrect content → revert commit + content-validation check; dependency regression → lockfile revert; security incident → rotate public identifiers, audit logs, pause form; hosting failure → DNS/status check, contact owner; domain error → restore DNS from documented records; external service loss → static fallback content. **Verification:** Verified available mechanisms; proposed ones untested.

---

### Question 250 — Consolidated Production Readiness Assessment

**Scorecard rubric:** each area rated 0–4 (0 absent/critical, 1 poor, 2 partial, 3 good, 4 strong) using only available evidence; heuristic where noted, "insufficient evidence" where not measurable.

| Area | Rating | Evidence |
|---|---:|---|
| SEO metadata | 2 | title/desc/JSON-LD present; canonical wrong; og:image absent |
| Crawlability | 1 | metadata-only raw HTML; body JS-rendered; no noscript |
| Indexability controls | 1 | robots meta ok; robots.txt/sitemap 404; wrong canonical |
| Social sharing | 1 | no og:image/og:url |
| Link reliability | 2 | resume auth-gated; project repos unverified; nav mismatch |
| Content accuracy | 1 | 9 discrepancies with previously shared resume |
| Resume accessibility | 1 | sign-in required; content unverifiable |
| Testing infrastructure | 0 | no tests/CI |
| Browser compatibility | 1 | Chromium only |
| Accessibility | 2 | landmarks/names/motion gaps; contrast good |
| Performance | 1 | FCP 2.85 s, 20.75 MB desktop |
| Reliability | 1 | total failure on graphics failure |
| Security | 2 | HTTPS/HSTS; 42 advisories; missing headers; EmailJS unverified |
| Hosting/provenance | 2 | Netlify confirmed; deployed commit unknown |
| Network/CDN | 3 | Brotli, edge cache hit verified |
| Caching | 2 | revalidation-only; no immutable hashed assets |
| CI/CD & monitoring | 0 | none |
| Privacy | 3 | no analytics/storage; 3 external services |
| Documentation | 2 | four docs exist but untracked/invisible in worktree |
| Maintainability | 2 | data-driven but duplicated content; no validation |

**Total 31/80 (~39 %, heuristic).** Confirmed strengths: HTTPS/HSTS, Brotli/edge caching, real content, metadata foundation, no tracking. P0: whole-page graphics failure. P1: content discrepancies/resume, canonical/og/sitemap, missing tests/CI, performance budget, accessibility defects. P2: caching policy, headers, provenance, credential evidence. P3: footer icon mismatch, unused assets, naming. Round 6 **is necessary** to resolve owner decisions (identity, canonical/domain, resume publishing, patent status, 3D retention, design direction) and produce the implementation roadmap. **Verification:** Verified evidence; ratings Heuristic.

---

# Required appendices (1–75)

1. **Executive summary** — Q250.
2. **Previous documentation availability report** — all 4 available in `D:/projets/hariombalang/docs/`; absent in worktree; `docs/` untracked in main repo.
3. **SEO architecture inventory** — Q201.
4. **Raw HTML vs rendered DOM** — Q202 (metadata-only vs full JS DOM).
5. **JavaScript-disabled behavior** — Q202 (empty page).
6. **Metadata inventory** — Q201/Q211/Q212.
7. **Proposed title/description alternatives** — Q203.
8. **Search intent mapping** — Q204.
9. **Semantic HTML findings** — Q205.
10. **Structured data validation report** — Q206 (syntax visually valid; no validator).
11. **Robots and sitemap findings** — Q207 (both 404).
12. **Canonical and redirect register** — Q208 (canonical → repo URL).
13. **Search indexing verification status** — Q209 (account-only data unavailable).
14. **SEO architecture comparison** — Q210.
15. **Social sharing metadata inventory** — Q211.
16. **Favicon/browser identity inventory** — Q212.
17. **Internal link register** — Q213.
18. **External link register** — Q214.
19. **Resume accessibility report** — Q215.
20. **Project repository verification report** — Q216 (unverified).
21. **Professional content discrepancy register** — Q217 (9 fields).
22. **Credential verification register** — Q218.
23. **Proposed content validation architecture** — Q219.
24. **Testing infrastructure inventory** — Q221 (zero tests).
25. **Unit testing plan** — Q222.
26. **Component testing plan** — Q223.
27. **Integration testing plan** — Q223.
28. **E2E testing plan** — Q224.
29. **Browser compatibility matrix** — Q225.
30. **Responsive viewport matrix** — Q226.
31. **Physical-device testing limitations** — Q226.
32. **Automated accessibility findings** — Q227 (no automated tool).
33. **Manual accessibility findings** — Q228.
34. **Visual regression strategy** — Q229.
35. **Performance regression methodology** — Q230.
36. **Failure injection results** — Q231/Q242 context.
37. **Security regression strategy** — Q232.
38. **Production build artifact report** — Q233 (104 files, 23,306,952 B).
39. **Test coverage assessment** — Q234 (0% automated).
40. **Quality gate matrix** — Q234.
41. **Hosting architecture diagram** — `GitHub origin (private/404) → Netlify production hariombalang.netlify.app → Edge cache → visitor`; stale `gh-pages` script.
42. **Deployment provenance report** — Q236 (entry hash mismatch).
43. **Repository/branch discrepancy register** — Q235/Q236.
44. **DNS and TLS findings** — Q237.
45. **CDN and edge delivery findings** — Q238.
46. **Production response header inventory** — Q201/Q241.
47. **Resource caching inventory** — Q239.
48. **Proposed caching policy** — Q239.
49. **Network latency measurements** — Q240.
50. **Compression findings** — Q238/Q240 (Brotli 229,387 B wire for three chunk).
51. **Security header assessment** — Q241.
52. **Proposed CSP rollout** — Q241.
53. **Third-party service inventory** — Q242.
54. **Privacy/data-flow inventory** — Q242.
55. **Proposed CI architecture** — Q243.
56. **Controlled deployment workflow** — Q244.
57. **Dependency maintenance policy** — Q245.
58. **Supply-chain risk register** — Q245.
59. **Error monitoring strategy** — Q246.
60. **Analytics/privacy comparison** — Q247.
61. **Core Web Vitals monitoring strategy** — Q247.
62. **Developer documentation assessment** — Q248.
63. **Proposed documentation structure** — Q248.
64. **Backup/recovery assessment** — Q249.
65. **Proposed rollback procedure** — Q249.
66. **Production readiness scorecard** — Q250 (31/80 heuristic).
67. **Consolidated P0–P3 register** — Q250.
68. **Improvement dependency map** — reliability → content accuracy/resume → accessibility/navigation → performance/architecture → SEO/CI.
69. **Measurable acceptance criteria** — target table below.
70. **Corrections to previous rounds** — docs availability corrected; canonical wrong; resume discrepancies from doc 04; scorecards heuristic.
71. **Outstanding owner decisions** — identity, canonical/domain, resume, patent, 3D, design, credential publication.
72. **Unverified findings** — Q209/Q216/Q225/Q226/Q228/Q236/Q240.
73. **Round 6 topics** — final roadmap, owner decisions, consolidated requirements.
74. **Commands and tools used** — listed in final verification.
75. **Initial and final Git status** — both clean, detached HEAD `7f3a0c9`, ignored `dist/`+`.playwright-mcp/`.

---

## Proposed acceptance targets evaluation

| Target | Classification | Reasoning |
|---|---|---|
| Lighthouse Performance ≥95 | Appropriate with conditions | Lighthouse unavailable; define device/throttle/version first; current lab FCP 2.85 s suggests fail |
| Lighthouse Accessibility ≥95 | Appropriate with conditions | manual verification required; score alone insufficient |
| Lighthouse SEO 100 | Appropriate | easily achievable after canonical/robots/og fixes |
| Lighthouse Best Practices 100 | Appropriate with conditions | HTTPS ok; console errors/advisories may reduce |
| LCP ≤2.5 s | Appropriate | current cold median 2.848 s (fails) |
| INP ≤200 ms | Appropriate with conditions | no valid field/lab INP data; requires interaction measurement |
| CLS ≤0.1 | Appropriate | measured 0–0.007 (pass) |
| FCP ≤1.8 s | Appropriate with conditions | current 2.848 s cold; defined conditions needed |
| TTFB ≤800 ms | Appropriate | production HTML 127–558 ms total warm (proxy only; pure TTFB not isolated) |
| TBT ≤200 ms | Appropriate with conditions | no official TBT; long tasks 61–134 ms suggest likely pass but unverified |
| Core initial transfer ≤500 KB | Requires adjustment | current 20.75 MB incl. 3D; target must explicitly exclude deferred assets and be re-baselined |
| No graphics-caused page failure | Appropriate (P0) | currently fails |
| No unhandled errors / broken nav / hash / overflow | Appropriate | currently fails several |
| No critical exploitable production vulnerabilities | Appropriate | production audit has 0 critical; keep monitored |
| No exposed private credentials | Appropriate | public IDs intentional; recipient should be minimized |
| Security headers | Appropriate | HSTS present; others missing |
| Contact abuse prevention | Appropriate with conditions | requires EmailJS dashboard verification (owner) |
| WCAG 2.2 AA | Appropriate with conditions | needs automated + manual + real SR testing |
| Accurate metadata / structured data / sitemap / links | Appropriate | current gaps verified |
| Centralized content + docs + CI + recovery | Appropriate | currently absent |

---

## Round 5 final verification

- Four docs: **available in Git root, absent in worktree; untracked** — reported.
- All 50 questions answered: **yes**. Tools used: `Invoke-WebRequest`, `nslookup`, `openssl s_client`, PowerShell timing, `npm run build`, `npm ls`, `git`, file reads/grep; Playwright MCP based on prior rounds. Skills used this round: none (no design task); prior rounds used three design skills.
- Browsers tested: **Chromium 158 only**. Production URL inspected: `https://hariombalang.netlify.app/` (HTML, JS asset, robots.txt, sitemap.xml).
- Measurements collected: production headers, DNS records, TLS cert/protocol, 3 HTML timing runs, JS Brotli size, fresh build size/time. Existing tests executed: **none exist**; `npm run build` executed; `npm run lint` from prior round.
- Independently verified: canonical mismatch, missing OG image, 404 robots/sitemap, headers, DNS/TLS, build artifact, docs locations. Unverified: Search Console data, project repo contents, resume content, EmailJS dashboard, production deploy commit, non-Chromium behavior, field CWV.
- Real contact messages: **none**. Production settings: **unchanged**. Dependencies: **unchanged**. Source/config/docs: **unchanged**. Git state: **unchanged**. Deployment: **none**.
- Temporary artifacts: rebuilt ignored `dist/`, `.playwright-mcp/` screenshots (from prior round), temp build/audit logs. No temporary processes left running.
- **Round 6 not started.**

**What I skipped / risk to know:** Search Console/Netlify/EmailJS account data, repository contents and resume PDF remain inaccessible, so those sections are explicitly marked unverified; the readiness score is heuristic, not a measured reliability guarantee. The only workflow defect block worth flagging is that `docs/` is untracked and invisible in this worktree — until it is committed, future agents may again report the documents as missing.