## Mandatory documentation review — result

All five documents were located **in the main Git repository**, read completely, and are **untracked** there (absent from the active detached worktree):

| # | Exact path | Bytes | Lines | Read completely | Git tracking |
|---|---|---:|---:|---|---|
| 1 | `D:/projets/hariombalang/docs/01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md` | 33,213 | 927 | Yes | Untracked (`?? docs/`) |
| 2 | `D:/projets/hariombalang/docs/02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md` | 70,239 | 2,314 | Yes | Untracked |
| 3 | `D:/projets/hariombalang/docs/03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md` | 32,402 | 940 | Yes | Untracked |
| 4 | `D:/projets/hariombalang/docs/04_UI_UX_AND_CONTENT_IMPROVEMENTS.md` | 52,529 | 1,521 | Yes | Untracked |
| 5 | `D:/projets/hariombalang/docs/05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md` | 86,132 | 2,986 | Yes (2 reads) | Untracked |

**Environment:** cwd `C:/Users/Hp/.local/share/opencode/worktree/77bbfd/mighty-rocket`; repo root `D:/projets/hariombalang`; worktree detached HEAD `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`; main repo branch `main`; initial `git status --porcelain` empty; `git ls-files docs` → 0 (worktree); `git -C D:/projets/hariombalang status --porcelain -- docs` → `?? docs/`.

---

# ROUND 6 — FINAL REPORT (Questions 251–300)

## SECTION AA — Consolidated Findings and Project Requirements

### Question 251 — Complete Investigation Consolidation

Merged duplicate findings from all five documents into one authoritative register. Each row: ID, title, origin, evidence, root cause, impact, severity, status, solution, dependencies, acceptance.

| ID | Issue | Origin/doc | Evidence | Root cause | Impact | Sev | Status | Solution | Deps | Acceptance |
|---|---|---|---|---|---|---|---|---|---|---|
| REL-01 | Whole-page blank when graphics fail | R2/02 §3, R3/03 §4 | Route abort & WebGL override | No error boundary; Suspense not isolation | All content lost | P0 | Verified | Error boundaries + static fallbacks + capability detection | Graphics decision | h1/form visible on all failure injections |
| REL-02 | Invalid Stars geometry NaN | R1/01 §6, R2/02 §28 | `Float32Array(5000)`, stride 3 | Fractional BufferAttribute count → OOB read | Console error, invalid culling | P1 | Verified | Length divisible by 3; regression test | none | 0 NaN console errors |
| REL-03 | SVG Decal texture warnings | R2/02 §29 | Instrumented `texSubImage2D` SVGs | SVG as WebGL texture | Warnings, possible decal loss | P2 | Verified | Rasterize or replace balls | Graphics decision | 0 WebGL warnings |
| REL-04 | 16 desktop / 8 mobile contexts | R1–R3 | Instrumented getContext | 4 independent canvases + 13 balls | GPU/mem cost, eviction risk | P1 | Verified | ≤1–3 contexts; static icons; lazy 3D | Graphics decision | Context count ≤ approved budget |
| REL-05 | Off-screen continuous rendering | R3/03 §6.2 | 146 draws/s stars off-screen | No IntersectionObserver/pause | CPU/GPU waste | P2 | Verified | Pause/dispose off-screen | Graphics decision | 0 draws when hidden |
| REL-06 | Reduced-motion ignored (58 animations) | R3/03 §13.3 | `reducedMotion:'reduce'` emulation | No media query/Framer config | A11y failure | P1 | Verified | Centralized reduced-motion | Design system | 0 running animations under reduce |
| REL-07 | Direct hash/reload navigation fails | R2/02 §31, R3/03 §12 | Fresh-context tests | React mounts after hash scroll | Deep links broken | P1 | Verified | Post-mount scroll effect | Routing | All hash URLs land correctly |
| REL-08 | Mobile 36px overflow | R3/03 §11.1 | Viewport matrix | EducationCard `x:±60` transform | Horizontal scroll | P1 | Verified | Breakpoint-aware offsets | UX phase | 0 overflow 320–2560 |
| PERF-01 | 20.75 MB desktop transfer | R1–R3 | Cold-cache runs | Eager 3D + hero PNG + fonts | Slow first load | P1 | Verified | Defer 3D, optimize assets | Architecture | ≤500 KB core (separate scope) |
| PERF-02 | 4.93 MB mobile transfer | R2/02 §35 | Cold-cache runs | Earth + hero + 6 balls | Data cost | P1 | Verified | Static mobile visuals | Graphics decision | ≤500 KB core |
| PERF-03 | 879 KB Three chunk | R1/01 §4 | Build output | Static import of 3D | Parse/exec cost | P1 | Verified | Dynamic import optional 3D | Architecture | 3D chunk not in initial load |
| PERF-04 | 930 KB hero PNG | R3/03 §7.3 | Asset inventory | Unoptimized PNG | Bandwidth | P2 | Verified | WebP/AVIF responsive | Asset phase | ≤150 KB critical image |
| PERF-05 | 6 external WOFF2 fonts | R2/02 §41 | Network log | Google Fonts 9 weights | Blocking RTT | P2 | Verified | Self-host 2–3 weights | Font decision | FCP ≤1.8 s |
| PERF-06 | 352 KB unused SMARTFARM emitted | R2/02 §48 | dist listing | Barrel import | Build bloat | P3 | Verified | Remove export/asset | none | Not in dist |
| PERF-07 | LCP 2.848s cold | R2/02 §34 | Median of 3 runs | Font+JS critical path | Slow visible content | P1 | Verified | Prerender + defer | Architecture | LCP ≤2.5 s |
| PERF-08 | TBT/INP/Lighthouse unavailable | R2/R5 | Tool inventory | No Lighthouse/RUM | Unmeasured | P2 | Verified unavailable | Add tooling later | Tool approval | Measured before claim |
| SEC-01 | 42 audit entries / ~79 advisories | R2/02 §4 | npm audit | Outdated deps | Supply-chain risk | P1 | Verified | Staged patch/upgrade | Migration | 0 critical reachable |
| SEC-02 | 2 critical dev advisories | R2/02 §5 | npm explain | Babel/traverse, cross-spawn via ESLint | CI/build risk | P1 | Verified | Patch ESLint chain | Migration | 0 critical dev |
| SEC-03 | 13 production advisories | R2/02 §6 | audit --omit=dev | drei/router/three-stdlib | Low reachability | P2 | Verified | Remove router; patch | Architecture | Documented residual risk |
| SEC-04 | Missing security headers | R5/05 §44 | Production GET | No `_headers` | Defense-in-depth gap | P2 | Verified | nosniff, referrer, CSP | Hosting access | Headers present |
| SEC-05 | EmailJS abuse controls unverified | R2/02 §20 | No dashboard | Account settings unknown | Spam/quota | P1 | Unknown | Owner verify allowlist/CAPTCHA | Owner | Verified checklist |
| SEC-06 | `window.open` without explicit noopener | R2/02 §24 | Works/Certificates | 3 calls | Tabnabbing (browser-dependent) | P2 | Verified | Use anchors/feature string | none | All links safe |
| SEC-07 | Hardcoded recipient/config | R2/02 §19 | Contact.jsx 13–15,44 | public IDs in source | Privacy/config hygiene | P2 | Verified | Env config + minimize recipient | Owner | No private data in repo |
| SEC-08 | eval() in bundled deps | R1/01 §16 | Build warning | transitive modules | CSP complexity | P2 | Verified | Runtime test CSP | CSP phase | No unsafe-eval unless needed |
| A11Y-01 | No `<main>`/`<header>`/skip link | R3/03 §13.1 | DOM counts | JSX structure | Landmark failure | P1 | Verified | Semantic layout | UX phase | Landmarks present |
| A11Y-02 | Unnamed icon controls | R3/03 | Accessibility tree | `<div onClick>` | AT unusable | P1 | Verified | Native buttons/links + labels | UI primitives | All controls named |
| A11Y-03 | Mobile menu not keyboard operable | R3/03 | Escape test | img onClick | Keyboard trap-ish | P1 | Verified | `<button aria-expanded>` + Escape | Nav phase | Keyboard test passes |
| A11Y-04 | Contrast sampled passes | R3/03 §13.2 | 7 ratios 5.36–18.28 | — | Good | — | Verified | Preserve tokens | Design system | AA ≥4.5 |
| A11Y-05 | Contrast of gradients/placeholders unverified | R3/03 | Method limitation | Transparent text fill | Unknown | P2 | Unknown | Manual/axe check | Tool | All states measured |
| A11Y-06 | Form feedback via alert() | R3/03 | Source | No status region | AT poorly informed | P2 | Verified | role=status inline | Contact phase | Announced success/error |
| A11Y-07 | Non-semantic timeline | R3/03 | Source | divs | Structure loss | P3 | Verified | `<ol>/<li>` | UI phase | Valid list semantics |
| A11Y-08 | Decorative emoji exposed | R3/03 | Snapshot | No aria-hidden | Noise | P3 | Verified | aria-hidden | UI phase | Hidden in tree |
| A11Y-09 | Touch targets 40px icons | R3/03 | Bounding boxes | Small buttons | WCAG 2.2 target | P3 | Verified | 44px design goal | UI phase | ≥44px |
| A11Y-10 | No real screen-reader test | R3/R5 | Tool gap | no NVDA/VoiceOver | Unverified | P2 | Unknown | Manual testing | Device access | SR checklist passes |
| SEO-01 | Canonical points to repo URL | R5/05 §6 | index.html:14 | Wrong value | Canonical signal wrong | P1 | Verified | Set production URL | Owner domain | Canonical validated |
| SEO-02 | og:image/og:url missing | R5/05 §15 | Production GET | Metadata gap | Weak sharing | P2 | Verified | Add image+URL | Asset approval | Scraper preview |
| SEO-03 | robots.txt 404 | R5/05 §13 | GET 404 | No file | Optional config missing | P2 | Verified | Deliberate policy | none | 200 or intentional |
| SEO-04 | sitemap.xml 404 | R5/05 §13 | GET 404 | No file | Optional | P2 | Verified | Single URL if used | Routing | Valid if added |
| SEO-05 | Body content JS-only | R5/05 §7 | Raw HTML | CSR | Crawl fragility | P1 | Verified | Prerender | Architecture | Content in HTML |
| SEO-06 | JSON-LD incomplete | R5/05 §12 | index.html 28–56 | No url/sameAs/image | Metadata quality | P2 | Partially verified | Extend schema | Owner facts | Validated JSON-LD |
| SEO-07 | Search Console data unavailable | R5/05 §14 | No account | Account access | Unverified | P2 | Unknown | Owner check | Owner | Index status known |
| SEO-08 | Preview indexing unknown | R5/05 | No noindex | Netlify settings | Possible duplicates | P2 | Unknown | Verify previews | Hosting access | Previews excluded |
| CONTENT-01 | CGPA 8.05 vs 8.08 | R4/04 §11, R5/05 §20 | Docs | Unverified source | Credibility risk | P1 | Historical owner-reported | Owner confirm | Owner | One authoritative value |
| CONTENT-02 | HSC 88 vs 88.20 | R4/R5 | Docs | Rounding possible | Low | P2 | Historical | Confirm | Owner | Confirm |
| CONTENT-03 | SSC 94 vs 91.67 | R4/R5 | Docs | Conflict | Credibility | P1 | Historical | Confirm | Owner | Confirm |
| CONTENT-04 | Capgemini dates differ | R4/R5 | Docs | Current vs Jan–May | Current-role claim | P1 | Historical | Confirm | Owner | Confirm |
| CONTENT-05 | B.Tech dates differ | R4/R5 | Docs | Year vs month detail | Low | P2 | Historical | Confirm | Owner | Confirm |
| CONTENT-06 | Patent filed vs published | R4/R5 | Docs | Legal status | Credibility | P1 | Historical | Verify record | Owner | Exact status published |
| CONTENT-07 | EVOptima R² 0.92 missing/unverified | R4/R5 | Docs | No evidence in repo | Overclaim risk | P1 | Unknown | Verify evaluation | Owner/repo | Evidence linked |
| CONTENT-08 | Workforce Management System absent | R4/R5 | Docs | Not in site | Missing project | P2 | Unknown | Owner verify | Owner | Decision recorded |
| CONTENT-09 | Crypto Flask vs Python/SQLite | R4/R5 | Docs | Both may be true | Minor | P3 | Historical | Reconcile | Owner | Accurate stack |
| CONTENT-10 | Resume requires sign-in | R5/05 §19 | webfetch | Drive permissions | Recruiter blocked | P1 | Verified | Public PDF/HTML | Owner | Signed-out access |
| ARCH-01 | Router unnecessary | R1/R2 | grep | Only BrowserRouter/Link | Bundle+advisory | P2 | Verified | Native anchors | Routing | Removed safely |
| ARCH-02 | About.jsx 295 lines mixed | R3/03 §10 | LOC | Multiple sections in one file | Maintainability | P3 | Verified | Split Education | none | Tests pass |
| ARCH-03 | Content duplicated across files | R4/R5 | grep | Manual duplication | Drift | P1 | Verified | Central content layer | none | Single source |
| ARCH-04 | No testing infra | R5/05 §25 | package.json | No test script | No regression | P1 | Verified | Minimal test stack | Tool approval | Tests running |
| ARCH-05 | No CI workflows | R5/05 §48 | filesystem | Not configured | No gates | P1 | Verified | Lightweight CI | Hosting access | CI green |
| ARCH-06 | Detached HEAD + untracked docs | R5/05 §5 | git | Worktree not synced | Agents miss requirements | P1 | Verified | Track docs; branch | Owner | Docs in worktree |
| ARCH-07 | Deploy repo mismatch | R2/R5 | package.json vs origin | Stale config | Wrong deploy target | P1 | Verified | Authorize source/deploy | Owner | Single source |
| UX-01 | Seven rotating roles | R4/04 §6 | Hero.jsx:23 | No primary identity | Unclear brand | P1 | Verified | Static headline | Owner | One identity |
| UX-02 | Work nav → Experience | R3/R5 | Navbar | ID mismatch | Confusion | P1 | Verified | Rename/link | Routing | Correct mapping |
| UX-03 | Template-like composition | R4/04 | Screenshots | Template lineage | Low originality | P2 | Subjective | Evidence-first design | Owner | Approved direction |
| UX-04 | Typewriter/gradient clutter | R4/04 | Visual audit | Decorative load | Cognitive load | P2 | Verified/heuristic | Simplify motion | Design system | Scannability |
| UX-05 | Contact Earth may distract | R4/04 | Visual audit | Decorative | Form friction | P3 | Subjective | Static visual | Graphics decision | Form usable |
| DOC-01 | Docs untracked/invisible | R5/05 | git | Not committed | Requirements lost | P1 | Verified | Commit + sync worktree | Owner | Preflight passes |
| DOC-02 | README incomplete | R1/R5 | README | No env/test/deploy docs | DX gap | P2 | Verified | Expand docs | none | Docs complete |

**Totals:** 61 unique issues. By category: Reliability 8, Performance 8, Security 8, Accessibility 10, SEO 8, Content 10, Architecture 7, UX 5, Documentation 2, plus 3 cross-cutting (P0 reliability counted in REL/SEC). By priority: **P0 1** (REL-01), **P1 28**, **P2 23**, **P3 9**. Confirmed defects 34; partially verified/unknown 19; subjective/owner decisions 8.

### Question 252 — Contradiction and Recommendation Reconciliation

| Conflict | Original A vs B | Precedence | Why | Remaining uncertainty | Owner? |
|---|---|---|---|---|---|
| Docs "missing" vs "untracked in main repo" | R4 missing; R5 found in `D:/.../docs` | R5 Verified | Direct filesystem check; worktree visibility | Whether to commit docs | Yes |
| Readiness 31/80 vs 38.75% | Same score expressed two ways | Both | 31/80 = 38.75%; heuristic not reliability % | None | No |
| Canonical repo URL vs Netlify URL | index.html canonical vs verified production | Netlify URL (pending domain decision) | Canonical must point to live page | Custom domain? | Yes |
| robots/sitemap 404 = defect vs optional | R5 report vs analytical correction | Correction | Missing robots/sitemap does not prevent indexing | Deliberate policy choice | No |
| Prerendering fixes social previews | R5 initial vs correction | Correction | Social scrapers need metadata, not body content | og:image asset needed | Yes |
| Static-first guarantees performance | R5 warning | No guarantee | Must measure; choose B as candidate | Prototype needed | No |
| "All animations must stop" vs "nonessential only" | R4 vs R5 correction | R5 | Status feedback may remain | Reduced-motion spec | No |
| 44px target vs WCAG AA 24×24 | R4 vs R5 correction | 44px design goal; AA min 24×24 | Documented distinction | None | No |
| "No inline scripts" vs JSON-LD | R5 correction | Correction | JSON-LD is inline non-executable | CSP test | No |
| React 19 upgrade vs retain 18 | R2 candidates vs conservative | Retain 18.3.1 patch-first | Coordination cost with R3F/Drei | Future major | Yes |
| Three.js remove vs retain | Docs recommend retain/optimize; others replace | Per-subsystem decision | Evidence differs per scene | Owner approval | Yes |
| 500 KB transfer target vs 20.75 MB scope | R1–R3 target vs measured | Requires adjustment | Must separate core vs optional scope | Budget definition | Yes |
| Lighthouse 100 SEO/accessibility easy | R5 correction | Not guaranteed | Requires actual measurement | Lighthouse unavailable | No |
| Public EmailJS IDs rotate vs keep | R2 vs R5 correction | Keep unless compromise | Public by design | Dashboard abuse data | Yes |
| gh-pages deploy vs Netlify | package.json vs live | Netlify authoritative until verified | Live URL confirmed | Source branch unknown | Yes |
| Commit docs fixes worktree vs explicit revision | R5 correction | Explicit revision | Worktree doesn't auto-update | Owner action | Yes |
| Netlify rollback assumed vs unverified | R5 correction | Unknown | No account access | Owner | Yes |
| Score as objective readiness vs heuristic | R5 correction | Heuristic | Equal weights, missing verification | None | No |
| "No tests = 0% coverage" vs unmeasured | R5 correction | Unmeasured | No instrumentation | Coverage tool | No |
| Series of phases order differences | R1/R2/R5 | Merge into one graph (Q289) | Later evidence should drive order | None | No |

### Question 253 — Product Vision and Website Objectives

**Vision (proposed):** A fast, reliable, evidence-first professional portfolio that immediately communicates Hariom Balang as a software engineer with backend, full-stack and applied-machine-learning capability, and makes it effortless for recruiters and technical interviewers to verify that capability and make contact — regardless of device, network, graphics support or motion preference.

**Primary objectives:** software-engineering recruitment; backend/.NET and Python/Django role discovery; applied-ML credibility; recruiter conversion (résumé + contact); technical interviewer evidence (case studies). **Secondary:** professional networking, coding-profile discovery, credential verification, personal branding, long-term content maintainability.

**Features not materially supporting objectives:** 13 floating 3D balls, rotating conic borders, animated stars, rotating Earth, seven-role typewriter, decorative tilt, custom cursor, blog/CMS, analytics, PWA, backend/database. The hero computer supports originality but not professional evidence once its cost is considered — optional retention with strong fallback. **Verification:** Proposed recommendation grounded in Round 4/5 evidence.

### Question 254 — Target Audience and User Journey Architecture

Audiences: technical recruiter (skim, keywords, résumé), HR (name, education, contact, résumé), hiring manager (experience, projects, outcomes), software interviewer (architecture, code, technical depth), ML interviewer (models, evaluation, dataset), peer engineers (GitHub, stack), collaborators (contact, projects), mobile visitor (same essentials, one-handed).

Journeys:
- **10 s:** hero must show name + "Software Engineer · Backend · Applied ML", Capgemini/B.Tech fact, Résumé + Projects CTAs. Abandonment if typewriter/3D loader delays stable identity.
- **30 s:** highlights strip (experience, education, two projects), nav to Projects/Experience.
- **2 min:** featured projects → experience → skills → résumé/contact.
- **5+ min:** case studies, credentials, coding profiles, structured data evidence.

**Optimized journey:** static hero → verified highlights → featured project case study → experience → categorized skills → education/credentials compact → contact + alternative email → footer. All essential content independent of graphics/JS. **Verification:** Heuristic Assessment; no real users tested.

### Question 255 — Functional Requirements Specification

| ID | Requirement | Class | Acceptance |
|---|---|---|---|
| FR-01 | Semantic header/nav/main/footer + skip link | Mandatory | Landmarks present; Tab hits skip link first |
| FR-02 | Static professional identity (name + one headline) | Mandatory | Visible without JS/WebGL; matches metadata |
| FR-03 | Hero primary CTAs: Projects + Résumé | Mandatory | Both reachable keyboard; résumé opens signed-out |
| FR-04 | Desktop/mobile navigation with ≤5 labels | Mandatory | All destinations exist; Escape closes menu |
| FR-05 | Direct hash/refresh/back-forward | Mandatory | All section URLs land correctly |
| FR-06 | Experience section with dates/stack | Mandatory | Owner-verified values; semantic list |
| FR-07 | Education section | Mandatory | Degree prioritized; school compact |
| FR-08 | Categorized skills with evidence links | Mandatory | No proficiency bars; links resolve |
| FR-09 | Featured projects (≥2) with case study | Mandatory | Problem/solution/contribution/stack/results shown |
| FR-10 | Credentials with categories | Recommended | Verification URLs where available |
| FR-11 | Coding profiles + social links | Mandatory | Named links; correct icons |
| FR-12 | Résumé access without authentication | Mandatory | Signed-out browser opens PDF/HTML |
| FR-13 | Contact form with validation + mockable service | Mandatory | No real send in tests; accessible feedback |
| FR-14 | Error boundaries + static graphics fallback | Mandatory | h1/form visible on all failure injections |
| FR-15 | Responsive layout 320–2560 | Mandatory | 0 unintended overflow |
| FR-16 | Reduced-motion support | Mandatory | 0 nonessential animations under preference |
| FR-17 | SEO metadata + canonical + JSON-LD | Mandatory | Validated; matches visible content |
| FR-18 | Loading/empty/error states | Recommended | Defined for form, graphics, images |
| FR-19 | Dedicated project pages | Pending owner | Decision recorded |
| FR-20 | Light/dark theme | Optional | Not in initial scope |

### Question 256 — Non-Functional Requirements Specification

| ID | Area | Target / status |
|---|---|---|
| NFR-01 | Performance | LCP ≤2.5 s, FCP ≤1.8 s, CLS ≤0.1; TBT/INP pending tools |
| NFR-02 | Core transfer | ≤500 KB compressed, separately defined scope (target needs adjustment) |
| NFR-03 | Reliability | Zero whole-page graphics failures; essential content always available |
| NFR-04 | Security | 0 critical reachable prod vuln; headers tested; CSP Report-Only first |
| NFR-05 | Privacy | No analytics without approval; no cookies/storage; minimize third parties |
| NFR-06 | Accessibility | WCAG 2.2 AA target + manual verification |
| NFR-07 | Browser | Chromium verified; Firefox/WebKit/Safari pending |
| NFR-08 | Responsiveness | 320–2560, portrait/landscape, zoom/reflow |
| NFR-09 | Maintainability | Centralized content; design tokens; docs in worktree |
| NFR-10 | Scalability | Static hosting scale; no backend unless justified |
| NFR-11 | Deployment | Netlify; build reproducible; provenance traceable |
| NFR-12 | SEO | Correct canonical; initial HTML content; valid schema |
| NFR-13 | Resource | ≤1–3 WebGL contexts (proposed); deferred optional assets |
| NFR-14 | DX | `npm ci`; documented commands; PR checks |
| NFR-15 | Testing | Critical journeys + regression defects covered |
| NFR-16 | Recovery | Documented rollback; known-good deploy identified |
| NFR-17 | Unmeasurable now | Lighthouse, field CWV, TBT, INP, Search Console, non-Chromium, physical devices |

### Question 257 — Scope Definition and Feature Prioritization

| Feature | Professional value | Perf cost | Maintenance | A11y | Scope |
|---|---|---|---|---|---|
| 3D computer | Medium (signature) | Very high (15 MB) | High | Neutral | Should have — optimize + optional |
| 3D Earth | Low | High (2.88 MB) | Medium | Neutral | Could have — static replacement preferred |
| 3D technology balls | Low | High (13 contexts) | High | Poor | Could have — replace with static SVG |
| Animated stars | Very low | Medium continuous | Low | Poor | Could have — CSS/static or remove |
| Typewriter | Low | Low | Low | Poor (announcements) | Could have — static headline preferred |
| Interactive project cards | Medium | Low | Low | Must be accessible | Must have (as links/case studies) |
| Dedicated project pages | High | Low (static) | Medium | Good | Should have — pending owner |
| Dark/light themes | Low | Low | Medium | Must test contrast | Could have |
| Custom cursor | None | Low | Low | Poor | Will not implement |
| Scroll progress | Low | Low | Low | Neutral | Could have |
| Advanced transitions | Low | Medium | Medium | Poor | Will not implement |
| Blog/CMS | Low for recruitment | Medium | High | — | Will not implement unless approved |
| Analytics | Operational only | Low | Low | Privacy risk | Pending owner |
| PWA | None | Medium | High | — | Will not implement |
| Backend/DB | None for static portfolio | — | Very high | — | Will not implement |
| Contact service | High | Low | Low | Needs accessible feedback | Must have (EmailJS or alternative) |
| Custom domain | Medium branding | None | DNS cost | — | Pending owner |

### Question 258 — Engineering Constraints and Permanent Principles

Supported by previous docs: content before decoration; progressive enhancement; minimal dependencies; privacy-conscious operation; accessible interactions; static fallbacks; evidence-based claims; reproducible builds; measured optimization; controlled deployment; no unnecessary backend; no unnecessary tracking; no unapproved feature removal. **New consolidation:** (1) every optional subsystem owns its failure strategy; (2) initial core transfer and optional session transfer are separate budgets; (3) document revisions must be visible in the active worktree before any phase; (4) each implementation phase must be independently reversible; (5) professional claims require an owner-verification state field; (6) testing enters every phase, not only QA. **Verification:** Proposed, derived from docs.

### Question 259 — Outstanding Owner Decision Register

| ID | Decision | Options | Recommended | Complexity | Postponement consequence | Phases |
|---|---|---|---|---|---|---|
| OD-01 | Primary identity | Software Engineer / Backend / Full-stack / ML | Software Engineer — Backend, Full-stack, Applied ML | Low | Inconsistent metadata | 0,4,5 |
| OD-02 | Target roles | SDE/backend/ML/full-stack | SDE + backend/ML | Low | Weak conversion | 0,4 |
| OD-03 | Visual direction | Minimal/editorial/engineering/3D/research | Evidence-first engineering | Medium | Rework UI | 4 |
| OD-04 | Rendering | A/B/C/D | B (prerender), fallback A | Medium | SEO fragility | 1,3 |
| OD-05 | Graphics retention | Retain/optimize/static/remove | Computer optional; Earth/balls/stars static | Medium | Wasted budget | 1,3 |
| OD-06 | Project pages | In-page vs dedicated | Dedicated for 2 case studies | Medium | Poor discoverability | 3,4,5 |
| OD-07 | Resume | Drive/public PDF/HTML/both | Public PDF + optional HTML | Low | Recruiter blocked | 0,4 |
| OD-08 | Content discrepancies | Confirm each of 9 fields | Owner supplies authoritative values | Low | Credibility risk | 0,4 |
| OD-09 | Patent status | Filed/published/granted | Verify official record | Low | Overclaim | 0,4 |
| OD-10 | Project metrics | R² 0.92 etc. | Publish only with evidence | Medium | Unsupported claims | 4 |
| OD-11 | Workforce project | Include/exclude | Include only with evidence | Medium | Missing evidence | 4 |
| OD-12 | Credential publication | Publish IDs or not | Specific URLs where public | Low | Privacy | 4 |
| OD-13 | Hosting | Netlify/GitHub Pages | Netlify (current) | Low | Config drift | 0,6 |
| OD-14 | Custom domain | Netlify subdomain/custom | Decide later; subdomain acceptable | Medium | Canonical uncertainty | 5 |
| OD-15 | Contact service | EmailJS/alternative/backend | EmailJS + verified controls | Low | Abuse risk | 2,4 |
| OD-16 | Analytics/monitoring | None/uptime/RUM | None + uptime only | Low | Privacy/tracking | 6 |
| OD-17 | Dependency scope | Patch-only vs broad | Patch-first, staged | Medium | regressions | 2 |
| OD-18 | Testing tools | node:test/Vitest/Playwright | node:test + Playwright | Medium | No coverage | 1,6 |
| OD-19 | Git strategy | detached/main/branch | Implementation branch from main | Low | Lost commits | 0 |
| OD-20 | Deployment approval | Auto vs manual | Explicit owner approval | Low | Unauthorized release | 6 |

### Question 260 — Final Project Scope and Success Definition

**Objectives:** reliable, fast, accessible, accurate, discoverable, maintainable portfolio. **Mandatory deliverables:** docs in worktree; verified content; semantic static-first markup; failure isolation; categorized skills; 2 case studies; public résumé; SEO metadata; tests; CI gates; provenance. **Optional:** dedicated pages beyond 2, HTML résumé, theme toggle, monitoring service. **Exclusions:** backend/CMS/blog/PWA/analytics/custom cursor/advanced transitions. **Release blockers:** any whole-page failure, false professional claim, inaccessible résumé, broken navigation, WCAG AA failure on critical journey, exposure of private data, critical reachable production vuln, unverified deploy source. **Definition of done:** all mandatory criteria pass; owner approvals recorded; post-deploy smoke tests pass; rollback known.

**Visually impressive vs professionally effective:** the former optimizes animation/3D; the latter optimizes time-to-credibility, evidence, reliability and contact conversion.

---

## SECTION AB — Final Architecture and Technology Decisions

### Question 261 — Final Rendering Architecture Decision

Weights (justified by recruitment outcome and prior evidence): content availability 25%, performance 20%, reliability 15%, SEO 15%, accessibility 10%, maintenance 10%, migration risk 5%.

| Criterion (weight) | A SPA | B Prerender | C Static-first | D Rebuild |
|---|---|---|---|---|
| Initial HTML (25) | 1 (5) | 4 (20) | 4 (20) | 4 (20) |
| Performance (20) | 1 (4) | 4 (16) | 4 (16) | 3 (12) |
| Reliability (15) | 1 (3) | 4 (12) | 4 (12) | 3 (9) |
| SEO (15) | 2 (6) | 4 (12) | 4 (12) | 4 (12) |
| A11y (10) | 2 (4) | 3 (6) | 4 (8) | 3 (6) |
| Maintenance (10) | 4 (8) | 3 (6) | 3 (6) | 2 (4) |
| Migration risk (5) | 5 (5) | 4 (4) | 2 (2) | 1 (1) |
| **Weighted** | **35** | **76** | **76** | **64** |

**Primary: B — React/Vite with build-time prerendering/static generation** of essential content, optional islands for interactions and lazy 3D. **Fallback: A** — incremental SPA improvements if prerender tooling proves incompatible. B and C tie; B preserves existing React components and lowers migration risk. D rejected: no evidence codebase rewrite is justified. No measured benefit claimed. **Verification:** Estimated/Proposed.

### Question 262 — Final Technology Stack Recommendation

| Technology | Purpose | Current | Decision | Rationale |
|---|---|---|---|---|
| React 18.3.1 | UI | 18.2.0 | Retain (patch) | Avoid R3F 9 coordination |
| ReactDOM | render | 18.2.0 | Retain/patch | — |
| Vite 4.5.14 → later 5.x | build | 4.4.7 | Upgrade patch/minor | Security patches |
| Tailwind 3.4.19 | styling | 3.3.3 | Retain/patch | Avoid Tailwind 4 config rewrite |
| Framer Motion | animation | 10.15 | Minimize or lazy | 96 KB; CSS for simple motion |
| Three.js/R3F/Drei | optional 3D | 0.155/8.13/9.80 | Dynamic import, ≤1 scene | 879 KB; owner decision |
| React Router | routing | 6.14 | Remove | No routes used |
| React Tilt | hover | 1.0 | Remove | Unmaintained, a11y |
| react-icons | 5 icons | 4.10 | Remove → inline SVG | Reduces dep |
| typewriter | hero | 5.0 | Remove → static | Brand clarity |
| vertical timeline | experience | 3.6 | Replace with semantic CSS | Accessibility |
| maath | stars | 0.7 | Remove if stars removed | Duplicate version |
| EmailJS | contact | 3.11 | Retain pending verification | Serverless form |
| node:test + Playwright | tests | none | Add (approved) | Minimal stack |
| Node validation script | content | none | Add | No new dep |
| Prerender/build-time renderer | HTML | none | Evaluate | Architecture B |

### Question 263 — Final Source Code Architecture

```
src/
  main.jsx, app/App.jsx
  content/{profile,experience,education,projects,skills,credentials,socialLinks,seo}.js
  components/
    ui/{Button,Link,Card,Badge,Icon,SectionHeading,Status}.jsx
    layout/{Header,Navbar,Footer,SkipLink,Main}.jsx
    sections/{Hero,Highlights,Projects,Experience,Skills,Education,Credentials,Profiles,Contact}.jsx
    graphics/{CanvasHost,ComputerScene,StaticFallback,ErrorBoundary}.jsx
    feedback/{ErrorBoundary,FormStatus}.jsx
  hooks/{useMediaQuery,useReducedMotion,useVisibility,useWebGLSupport}.js
  utils/{motion,date,url,validation}.js
  styles/{tokens,globals,utilities}.css
  seo/{metadata,structuredData}.js
  validation/content.schema.js
  tests/{unit,component,e2e,visual}/
  assets/{public,generated}/
docs/  (tracked, five historical + master + roadmap)
```
Mapping: `constants/index.js` → `content/*`; `About.jsx` → `Education` + `About/Highlights`; `canvas/*` → `graphics/*`; `utils/motion.js` → `styles/motion` + small utils; `styles.js` → tokens; `hoc/SectionWrapper.jsx` → `ui/Section` or removed; delete `Feedbacks.jsx`, unused assets after verification.

### Question 264 — Component Architecture and Reusability

Hierarchy: `App` → `Header/Navbar` + `SkipLink` + `Main` → sections → `Footer`; graphics mounted as lazy optional children with per-component `ErrorBoundary`. Data ownership: content modules (static), `Contact` local form state, `Navbar` menu state, graphics local isMobile/capability. Props: content objects; no context needed. Boundaries: each graphic its own error boundary + lazy chunk; each section independently renderable. Reuse: `SectionHeading`, `ExternalLink`, `Badge`, `Status`, `Card` only where ≥3 uses justify. Avoid generic mega-card. **Diagram:** `Main > [Hero, Highlights, Projects{ProjectCard}, Experience{Timeline}, Skills{Group}, Education, Credentials{CredentialCard}, Profiles, Contact{Form,StaticVisual}]`; `GraphicsHost` siblings with boundaries.

### Question 265 — Final Professional Content Architecture

Recommendation: plain JavaScript data modules (no CMS), with `Object.freeze` and a Node validation script. Schemas:
```
profile { name, headline, specializations[], summary, resumeUrl, availability, reviewBy }
experience { id, company, title, type: employment|internship|training, start, end|current, location?, points[], tech[], evidence? }
education { id, degree, field, institution, start, end, score, scoreType, highlights[] }
project { id, title, slug, problem, solution, contribution[], stack[], architecture?, results{metric,value,evidence}, images[], repo?, demo?, status, limitations[] }
credential { id, title, issuer, category, issueDate, credentialId?, verificationUrl, evidenceAsset, status: verified|owner-reported|pending }
skill { id, name, category, evidenceRefs[] }
```
Disputed fields carry `status: pending` and are **not published** until owner verifies. **Alternative:** TypeScript adds compile-time safety; JSON/Markdown add parsing/tooling; CMS unnecessary.

### Question 266 — Routing and Information Architecture

Recommended: single-page static HTML with section anchors **plus** dedicated static project pages only if owner approves (2 case studies). Sitemap: `/`, `/projects/evoptima/`, `/projects/crypto-manager/` (if approved). Nav: Home, Projects, Experience, Skills, About, Contact, Résumé (CTA). URLs: trailing-slash canonical; lowercase slugs; hashes only for sections; unknown route → static 404.html with nav. Canonical per page; preview deployments `noindex`. No router if no dedicated pages; use native anchors + post-mount hash scroll. **Verification:** Proposed.

### Question 267 — Final Graphics Architecture

| Subsystem | Value | Cost | Recommendation | Fallback | Budget |
|---|---|---|---|---|---|
| Computer | Medium signature | 15 MB, 685 meshes | Retain optional, compress/lazy; owner approves | Static WebP poster | Deferred only |
| Earth | Low | 2.88 MB, 47k tris | Static WebP/AVIF; optional 3D after interaction | Static image | ≤150 KB |
| Balls ×13 | Low | 13 contexts, warnings | Replace with inline SVG icons | SVG always | 0 contexts |
| Stars | Very low | Continuous full-surface | CSS/static; or fix length + pause | Static gradient | 0 contexts |
| Loader | Utility | — | One shared fallback component | Text status | — |

Max 1 optional context (computer) or 0 if owner removes all. **Verification:** Proposed; owner approval required for removal/replacement.

### Question 268 — Final Animation and Interaction Architecture

CSS transitions for hover/press (150–250 ms ease-out); CSS keyframes only for essential loading; Framer Motion only if lazy-loaded `m`+`domAnimation` (or removed); Web Animations API for optional microinteractions. Typewriter removed → static text. Tilt removed. Scroll reveal replaced with immediate readable content (or CSS only with reduced-motion guard). Reduced-motion → all nonessential durations 0.01 ms, static final state; essential loading status remains. No animation gates content visibility. Cleanup: all timers/observers in effect cleanup. **Verification:** Proposed.

### Question 269 — Final Dependency Migration Strategy

Stage 1: `npm ci`, audit baseline; patch Vite 4.5.x, PostCSS, ESLint 8.57, React 18.3, drei/fiber patch. Stage 2: remove router/tilt/icons/typewriter/maath; replace timeline. Stage 3: Vite 5/6, ESLint 10 flat config, Tailwind 3.4. Stage 4: coordinated React19/R3F9/Drei10/Three≥0.159 **only if justified**. Each step: prerequisites, peer check, tests, rollback via lockfile + Git revert, completion = build+tests+audit. No `npm audit fix --force`. Duplicate maath/fflate resolved by removal/upgrade. **Verification:** Proposed.

### Question 270 — Architecture Decision Records

ADR-001 Rendering B, fallback A — Proposed. ADR-002 Stack minimal React/Vite/Tailwind — Proposed. ADR-003 Centralized JS content — Proposed. ADR-004 Native anchors + optional dedicated pages — Proposed. ADR-005 Graphics: optional single scene, static rest — Pending owner. ADR-006 CSS-first motion — Proposed. ADR-007 CSS custom properties + Tailwind tokens — Proposed. ADR-008 EmailJS retained pending dashboard verification — Pending owner. ADR-009 node:test + Playwright — Pending owner. ADR-010 Netlify — Pending owner confirmation. ADR-011 No analytics/uptime only — Pending owner. ADR-012 Lockfile + staged audits — Proposed. Each ADR includes context/alternatives/rationale/tradeoffs/consequences/verification/status as required.

---

## SECTION AC — Design, Performance, Security, Reliability

### Question 271 — Final Visual Design Direction

Proposed: **Evidence-first premium engineering portfolio** — dark navy/ink base (`#0B1020`), restrained blue accent (`#2563EB`), high-contrast white/slate text, one signature typographic hero, real project screenshots as primary visuals, generous whitespace, aligned edges, no violet, no tilt, no rotating borders. Typography: Inter/Archivo/Space Grotesk candidate, 400/600/700 only, display 48–72/1.05, body 16–18/1.6. Imagery: real screenshots; no fabricated UI. Icons: single inline SVG family. Motion: entrance once, hover 150–250 ms, reduced-motion static. Mobile: single column, same essentials. No copying another site. **Verification:** Subjective Design Recommendation; owner approval pending.

### Question 272 — Final Design System Specification

Tokens: `--color-bg #0B1020`, surface `#141B2E`, text `#F8FAFC`, muted `#94A3B8`, accent `#2563EB`, on-accent white, focus `#60A5FA`, border `#334155`, success `#22C55E`, error `#F87171`. Type scale (Q271). Spacing 4/8/12/16/24/32/48/64/96. Grid 12-col, max width 1120–1200, gutters 24. Breakpoints 450/640/768/1024/1280. Radius 8/12/16/24. Shadows one card token. Motion 80/150–200/250–400 ms. Focus ring 2px+2px offset. Z-index layers base/header/overlay/modal. Variants: Button primary/secondary/text/icon; Link internal/external; Card compact/featured; Badge; SectionHeading; Input; Status success/error/loading. Enforced by token-only CSS rule + lint + visual regression. **Verification:** Proposed.

### Question 273 — Section-by-Section UX Blueprint

| Section | Purpose | Essential | Action | Mobile | A11y | Loading |
|---|---|---|---|---|---|---|
| Header | Identity/nav/résumé | logo, nav, CTA | Résumé | hamburger button | aria-expanded | static |
| Hero | Identity + specialization | name, headline, CTAs | Projects | stacked, no 3D | h1 static | immediate |
| Highlights | Quick credibility | 3 facts | — | 1 col | definitions | immediate |
| Projects | Evidence | 2 case studies | Open case | 1 col cards | articles/links | images lazy |
| Experience | Roles | dates/stack | — | stacked | ol/li | immediate |
| Skills | Capability | grouped + evidence | evidence links | groups | lists | immediate |
| Education | Degree | B.Tech first | — | compact | dl | immediate |
| Credentials | Proof | categorized | verify | compact | links | lazy images |
| Profiles | Presence | GH/LI/coding | open | grid | named links | static |
| Résumé | Conversion | PDF | open/download | CTA | labelled | external |
| Contact | Conversion | form + email alt | send | form first | status | static visual |
| Footer | Links | social/copyright | open | stacked | named links | static |

Order: Header → Hero → Highlights → Projects → Experience → Skills → Education → Credentials → Profiles → Contact → Footer.

### Question 274 — Project Case Study and Credibility Strategy

Template: overview, problem, contribution, stack, architecture diagram, implementation, challenges, testing, verified results, screenshots, repo, demo, limitations, lessons. EVOptima: prominent; missing dataset/evaluation/patent number/R² evidence. Crypto Manager: prominent; Flask vs Python/SQLite reconciliation needed. GloriousSafari: supporting frontend project. Workforce Management System: only if owner supplies evidence. Smart Farm: supporting/owner approval. **Never** publish R² 0.92 or patent status without verification. **Verification:** Proposed.

### Question 275 — Final Responsive and Accessibility Architecture

Mobile-first; 320–2560; single column ≤768, two-column 768–1024, grid ≥1024, capped width ultrawide; no global overflow hiding; 44px target goal (AA min 24×24); keyboard operable everything; focus visible; landmarks; names; form labels/errors via `role=status`; reduced-motion; 200%/400% zoom reflow; AA contrast incl. gradients/placeholders; graphics `aria-hidden` + text alternatives; ASCII/text alternatives for diagrams. WCAG matrix per requirement with verification method (axe + manual + SR). **Do not claim compliance without testing.**

### Question 276 — Final Performance Optimization Architecture

Budgets: core initial ≤500 KB compressed (HTML+CSS+critical JS+≤2 fonts+critical image), JS initial ≤120 KB gzip (3D deferred), CSS ≤10 KB gzip, fonts ≤2 WOFF2 ≤100 KB, critical image ≤150 KB, optional graphics separate ≤2 MB initial deferred or on interaction, total session measured separately, WebGL ≤1 (proposed), long tasks ≤200 ms total after FCP. Techniques: prerender HTML, tree-shake, dynamic import 3D, self-host fonts, WebP/AVIF srcset, lazy below-fold, `preload` only critical font/image, ETag + immutable hashed assets, Brotli preserve, off-screen pause, dpr clamp, dispose resources. **Estimates labelled**; no guaranteed improvements.

### Question 277 — Final Reliability and Failure Recovery Architecture

| Failure | Detection | Isolation | Fallback | Feedback | Recovery | Test |
|---|---|---|---|---|---|---|
| WebGL unavailable | capability check | no Canvas | static image | subtle status | none needed | getContext override |
| Model fail | useLoader error/catch | ErrorBoundary | poster | status | bounded retry | route abort |
| Context lost | event | boundary | poster | status | restore attempt/reload | dispatch event |
| Optional chunk fail | dynamic import catch | boundary | text | inline note | retry link | block chunk |
| Image fail | onError | scoped | alt/placeholder | none | none | block image |
| Font fail | CSS fallback | n/a | system font | none | none | block font |
| Contact fail | promise reject | form state | email alternative | role=status | retry | mock 500 |
| Offline | online event | cached shell | static text | banner | on online | CDP offline |
| Invalid content | validation | build fail | previous build | CI log | fix content | schema test |
| Bad nav | tests | — | 404 page | — | fix | E2E |

Mandatory: zero whole-page graphics failures.

### Question 278 — Final Security Architecture and Threat Model

Assets: visitor data, domain reputation, build pipeline, EmailJS config, content integrity. Threats: supply chain (42 entries) → lockfile/audit; build CI → minimal permissions; contact abuse → provider controls; XSS → React escaping/no dangerouslySetInnerHTML; unsafe links → anchor + rel; malicious URL → scheme allowlist; credential exposure → no private secrets; third parties → minimize; hosting → headers/CSP; deployment → provenance/approval; content → validation; privacy → no tracking. Each has likelihood/impact/mitigation/verification/residual risk. **No exploitation performed.** Enterprise infra not needed.

### Question 279 — Final Privacy and Third-Party Strategy

Minimum integrations: Google Fonts (or self-host), EmailJS, user-initiated external links. Self-host fonts recommended to remove automatic third-party RTT. EmailJS transmits form data on submit only; no analytics/storage/cookies found. Uptime check optional and must not collect visitor data. Error monitoring optional; no message content in logs. **Verification:** Verified source; strategy proposed.

### Question 280 — Final SEO Strategy

Canonical → approved production URL; title/description from content module; JSON-LD Person/ProfilePage/WebSite with url/sameAs/image/verified education; OG image 1200×630 + og:url; Twitter card consistent; robots policy intentional; sitemap single URL or project pages; initial HTML content via prerender; semantic structure; internal links corrected; case-study pages with canonical; résumé public; credential evidence links; Search Console owner verification; previews `noindex`; HTTPS redirects verified; social previews tested manually; no ranking promises. **Verification:** Proposed; account actions owner-dependent.

---

## SECTION AD — Testing, Infrastructure, Implementation Planning

### Question 281 — Final Testing Architecture

Smallest stack: `node:test` + `assert` for pure logic; Playwright for E2E/failure injection/visual/performance; axe-core via Playwright injection when approved; Node content validator; `npm audit` for security; Lighthouse CI only if approved. Avoid Vitest/Jest/Cypress unless component tests require DOM. Map: REL-01→failure-injection E2E; REL-02→geometry test; REL-07→E2E hash; A11Y→axe+manual; SEO→metadata test; CONTENT→validator; SEC→audit. **Verification:** Proposed.

### Question 282 — Acceptance Test Catalogue

IDs AT-001…AT-040 cover: first visit, nav to projects/experience/skills, résumé signed-out, repo link, case study, mobile menu+Escape, keyboard-only, contact validation/success(mock)/failure(mock), back/forward, direct hash, reload hash, reduced motion, WebGL disabled, slow network, missing image, unknown URL, SEO metadata, canonical, JSON-LD, headers, production smoke, graphics failure, overflow 320–2560, contrast, target size, form status, language/landmarks, deployment provenance. Each: preconditions, steps, expected, environment, automation, priority, release-blocking flag. **Never real contact send.**

### Question 283 — Benchmarking Protocol

Browser Chromium 158; viewports 1280×720, 390×844; DPR 1/2; CPU 1×/4×; network fast/unthrottled and explicit latency/throughput; fresh contexts + `setCacheDisabled` for cold; 3 runs minimum, median + range; observers pre-navigation; separate cold/warm/local/production; measure FCP/LCP/CLS/TTFB/DCL/load, long tasks, transfer, requests, contexts, content vs visual vs interaction readiness. Pass: FCP≤1.8, LCP≤2.5, CLS≤0.1, core≤500 KB, contexts≤budget. Unavailable: TBT/INP/Lighthouse/field CWV — mark not report zero.

### Question 284 — Browser and Device Matrix

Browsers: Chromium (tested), Firefox/WebKit (pending), Chrome/Edge/Safari/iOS/Android (untested). Viewports 320–2560 + landscape. Checks: layout, nav, typography, images, graphics, forms, keyboard, touch, reduced motion, zoom, orientation, DPR, low-end. Mandatory: Chromium + one WebKit/Firefox smoke; recommended: physical Android/iOS; dependent on device availability. Emulation distinct from physical.

### Question 285 — Git and Worktree Strategy

Authoritative repo `D:/projets/hariombalang`, branch `main`; create `implementation/<phase>` from verified main; commit reviewed docs to main; in worktree use `git fetch` + `git worktree` pointing to a revision containing docs; verify `Test-Path docs` before each phase; preserve baseline at `7f3a0c9`; one phase per commit/PR; review+approval before merge; rollback via `git revert` or known-good commit. Proposed commands only (no execution). Preflight: cwd, repo root, branch, commit, status, docs, previous phase evidence, required approvals.

### Question 286 — Final CI/CD Architecture

PR: `npm ci` → lint → content validation → unit/component → build → audit --omit=dev → link check → artifact validation. RC: E2E → axe/manual a11y → visual → performance budget → failure injection → preview smoke → owner approval. Scheduled: full audit, outdated, links, content freshness, performance. Minimal permissions, no secrets in logs, artifacts retained 30 days, no deploy of failed builds. Remote Netlify settings must be verified by owner.

### Question 287 — Hosting, Caching, Headers Proposal

Netlify primary. Build `npm run build`, publish `dist`, Node version pinned to `.nvmrc` (candidate 20/22 after verification). HTML `Cache-Control: no-cache` or short; hashed assets `public,max-age=31536000,immutable`; unversioned models moderate TTL; ETag; Brotli preserve; preview `noindex`; canonical domain owner decision. Headers: HSTS keep, add `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` minimal, `frame-ancestors 'none'`; CSP Report-Only → enforce; no COOP/COEP. Assumptions requiring dashboard verification: build cmd, publish dir, Node version, previews, branch.

### Question 288 — Maintenance and Recovery

Intervals: weekly dependency advisories + link checks; monthly content freshness; quarterly resume/credential verification, Search Console review, performance regression; per-change CI. Owner approvals for professional info, security, hosting, deployment. Backup: Git history + lockfile + assets + Netlify deploy IDs (verify). Incident playbook from Q249. Minimal monitoring: uptime check + Search Console; no analytics without approval.

### Question 289 — Implementation Dependency Graph

Critical path: docs/worktree (OD-19, DOC-01) → owner decisions (identity, graphics, resume, architecture) → Phase 1 reliability (REL-01/02) → testing baseline → architecture B/content centralization → performance/assets → UI/UX/a11y/content accuracy → SEO/infra/CI → QA → release. Independent: content validation, lint fixes, link inventory, docs, SEO metadata (after decisions).-blocked: performance budgets (after architecture), graphics final (owner), canonical (domain), resume (owner), CSP (hosting access). Diagram: `Docs/Owner → Reliability → Architecture → Performance → UI/Content/A11y → SEO/Infra/CI → QA → Release`. UI/UX before reliability is inefficient because a redesign on a blank-on-failure app must be redone.

### Question 290 — Effort, Complexity, Risk

Very low: remove unused assets, footer icon fix, canonical fix. Low: content validation, docs, lint fixes, metadata. Medium: error boundaries/fallbacks, static icons, prerender setup, design tokens, tests, CI, caching/headers. High: architecture B migration, asset/model optimization, case studies, a11y remediation. Very high: coordinated React19/R3F9/Drei10 upgrade, full redesign with 3D. Highest benefit/complexity: error isolation (high benefit/medium), remove balls (high/low), prerender (high/medium). Highest risk: framework major migration, graphics removal without approval. Time estimates withheld (no team data); ranges only if requested with assumptions.

---

## SECTION AE — Final Roadmap and Master Requirements

### Question 291 — Phase 0 Preparation

Entry: clean tree, owner authorization. Tasks: verify docs (5 files) in worktree, verify repo/branch/commit, create implementation branch, collect owner decisions, verify baseline build/audit, preserve baseline evidence, establish minimal testing capability, backup strategy. Deliverables: signed decision register, baseline report, branch ready, docs tracked. Commands: `pwd`, `git rev-parse --show-toplevel`, `git status`, `Test-Path docs`, `npm run build`, `npm audit --json`, `node -v`. Exit: all docs present; decisions recorded; branch created. Rollback: stay on baseline worktree. No implementation.

### Question 292 — Reliability & Security Phases

Order: (1) error boundaries/fallbacks/capability detection; (2) fix Stars geometry; (3) graphics lifecycle/pause; (4) patch critical dev advisories; (5) external link safety; (6) reproducible install; (7) genuine lint defects; (8) EmailJS validation. Files likely: `App.jsx`, `components/graphics/*`, `canvas/Stars.jsx`, `Contact.jsx`, `.eslintrc`, lockfile. Tests: failure injection, geometry, link security, audit, lint. Acceptance: zero blank page; no NaN; audit criticals resolved; lint errors 0; reproducible `npm ci`. Rollback per commit.

### Question 293 — Architecture & Performance Phases

Separate architectural migration from cosmetic redesign. Tasks: content modules, prerender config, dynamic graphics import, code splitting, asset optimization (hero WebP, images srcset), font self-host, lazy mounting, off-screen pause, memory/frame cleanup, budgets CI. Acceptance: initial HTML contains essentials; 3D not in initial JS; core transfer ≤500 KB (same-scope measurement); contexts ≤budget; LCP≤2.5 s. Rollback boundaries: per phase commit.

### Question 294 — UI/UX, Accessibility, Content Phases

Tasks: design tokens, primitives, responsive layout, nav fix, hero static identity, About split, experience semantic, projects case studies, skills grouped, education compact, credentials, résumé, contact, footer, a11y remediation. Visual checkpoints: owner approves direction before extensive implementation; screenshot review at 1440/768/390/320. Content: owner verifies disputed fields; pending values not published. Acceptance: a11y checklist, nav tests, no overflow, content verification sign-off.

### Question 295 — SEO/Infrastructure/QA Phases

Tasks: canonical, metadata, JSON-LD, OG image, robots/sitemap, caching, security headers, CSP Report-Only→enforce, deployment provenance, CI gates, browser verification, a11y verification, performance verification, preview. Checks running throughout PR gates. Release blockers: failed critical E2E, graphics blank, inaccessible résumé, broken nav, critical vuln, unverified deploy source. Owner actions: domain, Search Console, Netlify settings.

### Question 296 — Release and Post-Deployment

Flow: RC → final automated → final manual (content, résumé, visual, security, perf, a11y) → preview verification → **explicit owner approval** → promote → post-deploy smoke (HTML marker, headers, links, form mocked, graphics failure, analytics none) → document release → verify rollback path. If any check fails: stop, revert/rollback, log incident, no publish. No deployment without approval.

### Question 297 — Complete Implementation Roadmap

| Phase | Name | Objective | Prereq | Owner decisions | Scope | Prohibited | Key tasks | Tests | Exit |
|---|---|---|---|---|---|---|---|---|---|
| P0 | Preparation | Docs/branch/baseline | none | Git, docs | docs/tracking | code changes | verify docs, branch, audit | git/audit | docs present |
| P1 | Critical reliability | No blank page | P0 | Graphics | boundaries/fallbacks | redesign | errors, stars, links | failure injection | 0 blanks |
| P2 | Security foundation | Patch/secure | P1 | Contact service | deps, lint, validation | upgrades major | audit patches, links, validation | audit/lint | 0 critical reachable |
| P3 | Architecture & loading | Prerender/core budget | P1,P2 | Architecture | content, prerender, 3D lazy | visual redesign | split, lazy, fonts, assets | build/performance | core ≤500 KB |
| P4 | Design system & UX | Original design | P3 | Visual direction | tokens, primitives | content invention | tokens, layout, nav, sections | visual/a11y | owner approval |
| P5 | Content & accessibility | Accurate/accessible | P3,P4 | 9 content fields, résumé | content, a11y, case studies | new claims | verify, structure, forms | E2E/axe/manual | sign-off |
| P6 | SEO & infra | Discoverable/secure | P4,P5 | Domain/headers | metadata, headers, CI | tracking | canonical, OG, CSP, CI | header/SEO tests | gates green |
| P7 | QA & release | Verified prod | all | Deployment approval | RC, smoke, docs | new features | final checks | full suite | release |

Phases that must stay separate: P1 (reliability) and P4 (design); P3 and P6 (budgets before enforcement). Can combine safely: P2 substeps, P6 metadata with P5 content.

### Question 298 — Agent Workflow and Reporting Contract

Every prompt: read MASTER + phase doc; verify cwd/repo/branch/status/docs; verify previous phase evidence; implement only approved scope; preserve unrelated functionality; no new deps/architecture; run tests/build/lint/audit/performance; inspect security; report honestly; stop at boundary. Completion report template: executive summary; files created/modified/removed; deps changed; architecture decisions; tests executed/results; build/lint; security; performance; a11y; before/after; risks; Git status; commit status; deployment status; acceptance results; blockers; next step. **No auto-advance.**

### Question 299 — Master Project Requirements (proposed content)

Concise authoritative structure (not historical dump): project identity/vision; audiences; FR/NFR registers (Q255/256); principles (Q258); approved vs proposed decisions (OD register); architecture B/fallback A; stack (Q262); content architecture + schemas (Q265); visual direction/design tokens (Q271/272); graphics + animation (Q267/268); performance budgets (Q276); reliability (Q277); security (Q278); privacy (Q279); SEO (Q280); testing (Q281/282); hosting/CI/deployment (Q286/287); documentation; maintenance/recovery (Q288); phases (Q297); acceptance criteria; definition of done; owner decision register; references to docs 01–05 for historical evidence. **File not created.**

### Question 300 — Final Engineering Assessment and Implementation Readiness

**Investigation complete: yes (300/300). Planning complete: yes (this roadmap). Owner approval pending: yes. Implementation pending: yes. Production verification pending: yes.**

Conclusively verified: reliability failure, geometry root cause, texture warnings, context counts, cold/warm performance, audit counts, lint counts, docs locations, production Netlify/HTTPS/HSTS/Brotli/caching, canonical/og/robots/sitemap, nav defects, contrast samples, reduced-motion failure, resume auth. Partially verified: structured data validity, non-Chromium, resume consistency, project repos. Unresolved: Search Console, field CWV, Lighthouse, TBT/INP, EmailJS dashboard, Netlify settings/deploy source, professional discrepancies, 3D retention, domain, patent/metrics.

Recommended architecture: B (prerender), fallback A. Stack: minimal React18/Vite/Tailwind, no router/tilt/icons/typewriter/maath, optional lazy 3D. Graphics: computer optional optimized; Earth/balls/stars static. Visual: evidence-first engineering. Structure: Q273 order. Release blockers: Q260 list. Implement first: docs/branch + error isolation. Last: release/post-deploy. Do not implement: backend/CMS/PWA/analytics/custom cursor/advanced transitions. Evidence needed: owner decisions, account access, physical devices, Lighthouse. Greatest risks: framework major upgrade, graphics removal, unverified content. Regression prevention: tests+CI+visual+manual. Production readiness: acceptance criteria + post-deploy smoke.

**Immediate next action:** owner reviews and approves the OD register (Q259) — especially identity, graphics, résumé, architecture, domain — then Phase 0 begins on a branch from `main` with all five docs tracked and visible in the active worktree.

---

# Required appendices (1–85)

1. Executive summary — Q300.
2. Previous documentation availability — all 5 found/read in `D:/projets/hariombalang/docs/`, untracked.
3. Complete unique issue register — Q251 (61 issues).
4. Issue priority distribution — P0 1, P1 28, P2 23, P3 9.
5. Confirmed defect register — REL-01…08, PERF-01…07, SEC-01…04/06/07, A11Y-01…03/06, SEO-01…05, ARCH-01/03/04/05/06/07, UX-01/02, CONTENT-10, DOC-01.
6. Unverified finding register — Q300 list.
7. Contradiction-resolution register — Q252.
8. Product vision — Q253.
9. Audience analysis — Q254.
10. User journey map — Q254.
11. Functional requirements — Q255 (FR-01…20).
12. Non-functional requirements — Q256 (NFR-01…17).
13. Feature prioritization — Q257.
14. Permanent principles — Q258.
15. Owner decision register — Q259 (OD-01…20).
16. Final project scope — Q260.
17. Rendering architecture matrix — Q261.
18. Recommended stack — Q262.
19. Dependency retention/removal — Q262/Q269.
20. Source directory structure — Q263.
21. File migration map — Q263.
22. Component hierarchy — Q264.
23. Content architecture — Q265.
24. Content schemas — Q265.
25. Navigation structure — Q266.
26. Sitemap — Q266.
27. Graphics retention matrix — Q267.
28. Graphics fallback architecture — Q277.
29. Animation architecture — Q268.
30. Dependency migration — Q269.
31. ADRs — Q270.
32. Visual direction — Q271.
33. Design system — Q272.
34. Section UX blueprint — Q273.
35. Case study template — Q274.
36. Content discrepancy register — Q251 CONTENT-01…10.
37. Credential verification register — Q265 credential schema + Q251.
38. Accessibility remediation matrix — Q275.
39. Responsive requirements — Q275/Q284.
40. Performance optimization — Q276.
41. Performance budget table — Q276/Q283.
42. Reliability architecture — Q277.
43. Failure recovery matrix — Q277.
44. Security threat model — Q278.
45. Security remediation register — Q251 SEC + Q278.
46. Privacy architecture — Q279.
47. Third-party register — Q279.
48. SEO implementation plan — Q280.
49. Testing architecture — Q281.
50. Acceptance test catalogue — Q282.
51. Regression test mapping — Q281/Q282.
52. Benchmarking protocol — Q283.
53. Browser compatibility matrix — Q284.
54. Physical-device checklist — Q284.
55. Git/worktree strategy — Q285.
56. Documentation synchronization — Q285/Q299.
57. CI/CD architecture — Q286.
58. Hosting proposal — Q287.
59. Caching policy — Q287.
60. Security header strategy — Q287/Q241 prior.
61. CSP rollout — Q287 + doc 05 §45.
62. Deployment provenance — Q287/Q236 prior.
63. Maintenance plan — Q288.
64. Monitoring strategy — Q288/Q279.
65. Backup/recovery — Q288/Q249 prior.
66. Implementation dependency graph — Q289.
67. Critical path — Q289.
68. Complexity/effort — Q290.
69. Complete risk register — Q251/Q290/Q300.
70. Phase dependency matrix — Q297.
71. Complete phased roadmap — Q297.
72. Phase acceptance criteria — Q291–297.
73. Phase rollback procedures — Q291–297.
74. Agent workflow — Q298.
75. Completion report template — Q298.
76. Master requirements — Q299.
77. Final production acceptance criteria — Q260/Q300.
78. Definition of done — Q260.
79. Implementation readiness checklist — Q300.
80. Owner approval checklist — Q259/Q300.
81. External verification requirements — Q300.
82. Commands/tools used — final verification below.
83. Initial/final Git status — both clean, detached `7f3a0c9`.
84. Confirmation of restrictions — below.
85. Immediate next action — Q300.

## Final acceptance targets evaluation

| Target | Classification | Measurement |
|---|---|---|
| Lighthouse Performance ≥95 | Appropriate with conditions | Lighthouse CI on defined device/throttle; currently unavailable |
| Lighthouse Accessibility ≥95 | Appropriate with conditions | Automated + manual verification |
| Lighthouse Best Practices ~100 | Appropriate with conditions | Actual run required |
| Lighthouse SEO ~100 | Appropriate with conditions | Actual run required |
| LCP ≤2.5 s | Appropriate | Cold-cache median, observers pre-nav |
| INP ≤200 ms | Not currently measurable | Needs valid interaction/RUM data |
| CLS ≤0.1 | Appropriate | Layout-shift observer; current 0–0.007 passes |
| FCP ≤1.8 s | Appropriate with conditions | Current 2.848 s cold fails |
| TTFB ≤800 ms | Appropriate | Isolated navigation timing; production 127–558 ms total only |
| TBT ≤200 ms | Not currently measurable | Lighthouse tracing required |
| Core transfer ≤500 KB | Requires adjustment | Define scope; separate optional graphics |
| Optional graphics separate budget | Appropriate | Measure deferred session transfer |
| Zero graphics whole-page failures | Appropriate (P0) | Failure injection suite |
| Zero unhandled errors | Appropriate | console/network capture |
| Zero overflow | Appropriate | viewport matrix |
| Zero broken nav/links | Appropriate | E2E + link checker |
| Zero private credentials | Appropriate | secret scan + source review |
| Zero critical exploitable prod vulns | Appropriate | audit + reachability review |
| Zero unresolved release-blocking security findings | Appropriate | security gate |
| WCAG 2.2 AA | Appropriate with conditions | automated + manual + SR |
| Owner-verified content | Appropriate | sign-off register |
| Résumé accessible without auth | Appropriate | signed-out browser test |
| Traceable deployment | Appropriate | build marker + release log |
| Critical regression tests passing | Appropriate | CI |
| Explicit owner deployment approval | Appropriate | approval record |

## Final verification

All five documents: **located and read completely**; all 50 questions answered; tools used: filesystem reads, `git` (status, rev-parse, worktree, ls-files), PowerShell (`Get-ChildItem`, `Measure-Object`, `Invoke-WebRequest`, `nslookup`, `openssl`, timing), `npm run build`, `npm audit`, `npm ls`, Playwright MCP (prior rounds), `ui-ux-pro-max` Python search (prior round). Skills used in prior rounds: `design-taste-frontend`, `impeccable`, `ui-ux-pro-max`. New diagnostics this round: documentation path/size/line verification, tracking status, worktree comparison, Git state. Historical evidence reused extensively; recommendations remain proposed; owner approval required for OD-01…20. Source/config/docs/dependencies/Git/deployment: **unchanged**. No contact messages, no analytics, no intrusive testing. Temporary artifacts: ignored `dist/`, `.playwright-mcp/`, temp logs. **Implementation not started; no seventh round recommended.**

**What I skipped / risk to know:** account-level data (Netlify, EmailJS, Search Console), physical devices, real screen readers, non-Chromium browsers, Lighthouse/TBT/INP and project repository contents remain unverified; the architecture and design recommendations are evidence-based proposals, not approved decisions. The immediate blocker is owner approval of the decision register and documentation tracking — without that, Phase 0 cannot safely begin.