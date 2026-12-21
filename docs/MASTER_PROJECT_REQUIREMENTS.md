# Hariom Balang Portfolio — Master Project Requirements

> **Status:** PROPOSED — not approved, not effective until the owner explicitly approves it.  
> **Version:** 1.1-reviewed-draft  
> **Baseline commit:** `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`  
> **Source documents:** DOC-01…DOC-06 (historical investigation records). This document converts those findings into implementation requirements.  
> **Authority rule:** After approval, this file supersedes conflicting recommendations in DOC-01…DOC-06. Historical evidence remains preserved but is not automatically executable.
>
> **OD-21 permanent requirement (Phase 12E-A):** Component separation and folder restructuring must NOT increase loading time. Refactors must preserve or improve loading (initial/cold/warm), JS transfer, requests, CPU/GPU, memory, animation smoothness, WebGL init, React efficiency, layout stability and responsiveness. Natural variance is not a regression; reproducible material regression must be corrected/reverted, never compensated by animation/feature reduction. Owner approved architecture refactor and revised sequence (12E-A/B/C/D/E, then 12D deferred, then 13–20).
>
> **Phase 01B authority notice (OD-03):** This draft remains PROPOSED and is not executable. Conflicting historical clauses below are SUPERSEDED by `AGENTS.md` v1.4 and owner decisions OD-01…OD-11. Original historical text is preserved unchanged. OD-10 authorizes reviewed commits and normal fast-forward pushes to GitHub `main` at verified phase boundaries; OD-11 records that the former Netlify site is deleted, so no current production URL exists and future deployment requires a new owner decision. Neither decision authorizes deployment, force pushes, branches, destructive Git operations or unrelated changes.
>
> **Superseded-requirements mapping (historical clauses not executable):**
> - Static posters / static Earth / static stars replacing live 3D (§§53–54, 56, 61, 66) → preserve live 3D (`AGENTS.md` §04).
> - Replace 13 technology balls with icon grid / zero WebGL contexts (§55 and context targets) → preserve 13 animated balls (`AGENTS.md` §04; OD-06).
> - Mandatory zero/single context targets (§§53–56, 66) → no forced context count at the expense of animations (`AGENTS.md` §13).
> - Remove Typewriter / rotating roles / animation libraries for bundle size (§§64–65, 55) → preserve all animations (`AGENTS.md` §§04, 19).
> - Light/dark theme options (historical UI/UX matrix) → dark-only (`AGENTS.md` §08).
> - Delete unused assets/components (historical issue register) → asset/file preservation (`AGENTS.md` §06; OD-01, OD-07).
> - Responsive range capped at 2560 → full 320–3840 plus live resize (`AGENTS.md` §§11–12).
> - Additional implementation branches/worktrees → `main` only (`AGENTS.md` §34; OD-04).

---

## Part A — Project foundation

### 1. Project identity and purpose

- **Project:** Hariom Balang personal portfolio website.
- **Former production (historical):** `https://hariombalang.netlify.app/` (historically verified HTTP 200; intentionally deleted under OD-11). Current production: not established; no deployment authorized without a new owner decision.
- **Repository root:** `D:/projets/hariombalang` (branch `main`).
- **Active worktree:** `C:/Users/Hp/.local/share/opencode/worktree/77bbfd/mighty-rocket` (detached HEAD at baseline).
- **Purpose:** A fast, reliable, secure, accessible, original and professionally credible static portfolio that lets recruiters, hiring managers and technical interviewers verify Hariom Balang’s engineering capability and contact him. It is not an animation showcase. Essential professional information must never depend on WebGL, animations, third-party services or successful client-side rendering.

### 2. Product vision

**Vision statement (proposed):** A content-first, evidence-driven engineering portfolio that communicates one clear professional identity — Software Engineer with backend, full-stack and applied-machine-learning capability — and makes verification, résumé access and contact effortless on any device or network.

Primary objectives: software-engineering recruitment; backend/.NET and Python/Django role discovery; applied-ML credibility; recruiter conversion; technical-interviewer evidence.  
Secondary objectives: professional networking, coding-profile discovery, credential verification, personal branding, maintainability.

### 3. Target audience

| Audience | Primary need | Trust signal | Friction today |
|---|---|---|---|
| Technical recruiter | Role match, résumé, keywords | Stable headline, dates | Seven rotating roles |
| HR recruiter | Name, education, contact | Degree, résumé CTA | Auth-gated résumé |
| Hiring manager | Evidence of practice | Projects, Capgemini work | Shallow case studies |
| Software interviewer | Architecture, APIs, testing | Case studies, repo links | No deep evidence |
| ML interviewer | Models, datasets, evaluation | EVOptima methodology | No verifiable metrics |
| Peer engineer | Stack, GitHub | Profiles, code | 3D balls instead of evidence |
| Collaborator | Contact, projects | Contact alternatives | Form-only feedback |
| Mobile visitor | Same essentials, one-handed | Responsive layout | 36 px overflow, menu defects |

### 4. Professional branding objectives

- One stable primary headline; no seven-role rotation.
- Evidence-linked skills instead of proficiency bars.
- Genuine project screenshots and architecture evidence.
- Accurate, owner-verified academic/employment/patent information.
- Consistent identity across visible text, title, description, JSON-LD and résumé.

### 5. Existing technical baseline

| Metric | Baseline | Source |
|---|---:|---|
| Production build | 23,306,952 B / 104 files | DOC-05 §3; re-verified this task |
| Desktop cold transfer | ~20.75 MB | DOC-02 §34 |
| Mobile cold transfer | ~4.93 MB | DOC-02 §35 |
| Desktop cold FCP/LCP | 2.848 s median | DOC-02 §34 |
| Mobile cold FCP/LCP | 2.564 s median | DOC-02 §35 |
| WebGL contexts | 16 desktop / 8 mobile | DOC-01/02/03 |
| Three.js chunk | 879.01 kB raw / 240.87 kB gzip | DOC-05 §37 |
| Audit entries | 42 total / 13 production / 2 critical dev | DOC-02 §4–5 |
| Lint | 109 errors / 27 warnings | DOC-01 §11 |
| Automated tests | None | DOC-05 §25 |
| CI workflows | None in repo | DOC-05 §48 |
| Production readiness | 31/80 heuristic | DOC-05 §4 |

These are historical/local measurements, not production field data. No Lighthouse, TBT, INP, field CWV or Search Console data exist.

### 6. Consolidated technical health assessment

Qualitative, not a Lighthouse score: reliability **critical**, performance **major improvement required**, graphics architecture **major improvement required**, dependency security **high-priority remediation**, code architecture **refactor required**, accessibility **remediation required**, UI/UX **redesign recommended**, content **verification required**, SEO **optimization required**, hosting **functional but incomplete**, testing/CI **missing**, documentation **prepared but unsynchronized**.

### 7. Project scope

In scope: documentation authority, failure isolation, testing foundation, secure dependencies, architecture/content centralization, prerendering, loading optimization, optional graphics, design system, complete UI/UX, verified professional content, accessibility, SEO, hosting/CI/CD, controlled release.

### 8. Explicitly excluded features

Backend, database, user accounts, CMS, blog, PWA/service worker, custom cursor, advanced scroll transitions, analytics/tracking, visitor fingerprinting, unnecessary monitoring SDKs, multiple independent WebGL scenes, rotating professional titles, react-tilt, icon-only unlabelled controls. Any future inclusion requires a new owner decision.

### 9. Permanent engineering principles

| ID | Principle | Source |
|---|---|---|
| PR-01 | Essential content before decoration | DOC-01/02/03/05 |
| PR-02 | Progressive enhancement; no WebGL dependency for content | DOC-02 §8 |
| PR-03 | Minimal necessary dependencies | DOC-01 §10 |
| PR-04 | Privacy-conscious operation; no tracking without approval | DOC-02 §27 |
| PR-05 | Accessible interactions by default | DOC-03 §13 |
| PR-06 | Static fallbacks for every optional subsystem | DOC-05 §35 |
| PR-07 | Evidence-based professional claims only | DOC-04 §11 |
| PR-08 | Reproducible builds (`npm ci`, lockfile) | DOC-05 §48 |
| PR-09 | Measured optimization; no invented results | DOC-02 §33 |
| PR-10 | Controlled deployment with owner approval | DOC-05 §50 |
| PR-11 | No unnecessary backend infrastructure | DOC-05 §14 |
| PR-12 | No unapproved feature removal | DOC-03 §20 |
| PR-13 | Each optional subsystem owns its failure strategy | New consolidation |
| PR-14 | Core and optional resource budgets are separate | New consolidation |
| PR-15 | Documentation must be visible in the active worktree | New consolidation |
| PR-16 | Each phase independently reversible | New consolidation |

### 10. Documentation authority and conflict resolution

DOC-01…DOC-05 = historical findings; DOC-06 = final analysis/roadmap; this master = authoritative after approval; phase documents = exact scope; completion reports = evidence. Conflict rule: **newer verified evidence > older assumption**; approved master > historical recommendation. Do not invent approvals. Issue-count correction: DOC-06 reported “61 unique issues” while its category table listed 66. The supplied register actually contains **64 rows** (REL 8, PERF 8, SEC 8, A11Y 10, SEO 8, CONTENT 10, ARCH 7, UX 5). Two claimed DOC entries were not supplied; do not invent them. Documentation synchronization is already tracked by ARCH-06. Classification and severity are provisional; see review addendum.

---

## Part B — Requirements and issue management

### 11. Complete consolidated issue register

Evidence column refers to DOC sections and Round IDs; acceptance refs map to Part K tests.

| ID | Title | Cat | Round/Doc | Class | Sev | Status | Solution | Deps | Test |
|---|---|---|---|---|---|---|---|---|---|
| REL-01 | Whole-page blank on graphics failure | REL | R2/02 §3 | Defect | P0 | Confirmed | Error boundaries + fallbacks + capability detection | Graphics decision | AT-015–018 |
| REL-02 | Stars NaN geometry | REL | R1/01 §6, R2/02 §28 | Defect | P1 | Confirmed | Array length divisible by 3 | none | AT-019 |
| REL-03 | SVG Decal texture warnings | REL | R2/02 §29 | Defect | P2 | Confirmed | Rasterize/replace icons | Graphics decision | AT-020 |
| REL-04 | 16/8 WebGL contexts | REL | R1–R3 | Defect | P1 | Confirmed | ≤1 optional, static rest | Graphics decision | AT-021 |
| REL-05 | Off-screen continuous rendering | REL | R3/03 §6.2 | Defect | P2 | Confirmed | IntersectionObserver + pause/dispose | Graphics | AT-022 |
| REL-06 | Reduced-motion ignored | REL | R3/03 §13.3 | Defect | P1 | Confirmed | Centralized reduced-motion | Design system | AT-023 |
| REL-07 | Direct hash/reload failure | REL | R2/02 §31, R3/03 §12 | Defect | P1 | Confirmed | Post-mount hash scroll | Routing | AT-010, AT-014 |
| REL-08 | 36 px mobile overflow | REL | R3/03 §11.1 | Defect | P1 | Confirmed | Breakpoint-aware animation offsets | UX | AT-024 |
| PERF-01 | 20.75 MB desktop transfer | PERF | R1–R3 | Defect | P1 | Confirmed | Defer 3D, optimize assets | Architecture | AT-040 |
| PERF-02 | 4.93 MB mobile transfer | PERF | R2/02 §35 | Defect | P1 | Confirmed | Static mobile visuals | Graphics | AT-041 |
| PERF-03 | 879 kB Three chunk | PERF | R1/01 §4 | Defect | P1 | Confirmed | Dynamic import optional 3D | Architecture | AT-042 |
| PERF-04 | 930 kB hero PNG | PERF | R3/03 §7.3 | Defect | P2 | Confirmed | WebP/AVIF responsive | Asset phase | AT-043 |
| PERF-05 | 6 external WOFF2 fonts | PERF | R2/02 §41 | Defect | P2 | Confirmed | Self-host 2–3 weights | Font decision | AT-044 |
| PERF-06 | Unused SMARTFARM emitted | PERF | R2/02 §48 | Defect | P2 | Confirmed | Remove verified unused asset | none | AT-045 |
| PERF-07 | LCP 2.848 s cold | PERF | R2/02 §34 | Defect | P1 | Confirmed | Prerender + defer | Architecture | AT-046 |
| PERF-08 | TBT/INP/Lighthouse unavailable | PERF | R2/R5 | Verification gap | P2 | Unverified | Add approved tooling | Tool approval | AT-047 |
| SEC-01 | 42 audit entries | SEC | R2/02 §4 | Improvement | P1 | Confirmed count | Staged patch/upgrade | Phase 03 | AT-048 |
| SEC-02 | 2 critical dev advisories | SEC | R2/02 §5 | Improvement | P1 | Confirmed | Patch ESLint/Babel chain | Phase 03 | AT-049 |
| SEC-03 | 13 production advisories | SEC | R2/02 §6 | Improvement | P2 | Confirmed | Remove router/patch | Architecture | AT-050 |
| SEC-04 | Missing security headers | SEC | R5/05 §44 | Defect | P2 | Confirmed | nosniff, referrer, CSP | Netlify access | AT-051 |
| SEC-05 | EmailJS controls unverified | SEC | R2/02 §20 | Verification gap | P1 | Unknown | Owner dashboard check | Owner | AT-052 |
| SEC-06 | `window.open` noopener | SEC | R2/02 §24 | Defect | P2 | Confirmed | Anchors/feature string | none | AT-053 |
| SEC-07 | Hardcoded recipient/config | SEC | R2/02 §19 | Improvement | P2 | Confirmed | Env config + minimize | Owner | AT-054 |
| SEC-08 | eval() in bundle | SEC | R1/01 §16 | Verification gap | P2 | Confirmed warning | Runtime CSP test | CSP phase | AT-055 |
| A11Y-01 | No main/header/skip link | A11Y | R3/03 §13.1 | Defect | P1 | Confirmed | Semantic layout | Phase 09 | AT-001 |
| A11Y-02 | Unnamed icon controls | A11Y | R3/03 | Defect | P1 | Confirmed | Native buttons + names | UI primitives | AT-002 |
| A11Y-03 | Mobile menu not keyboard operable | A11Y | R3/03 | Defect | P1 | Confirmed | `<button aria-expanded>` + Escape | Nav phase | AT-003 |
| A11Y-04 | Sampled contrast passes AA | A11Y | R3/03 §13.2 | Successful check | — | Verified pass | Preserve tokens | Design system | AT-004 |
| A11Y-05 | Gradient/placeholder contrast unknown | A11Y | R3/03 | Verification gap | P2 | Unknown | Manual/axe check | Tool | AT-005 |
| A11Y-06 | Form feedback via alert() | A11Y | R3/03 | Defect | P2 | Confirmed | role=status inline | Contact | AT-006 |
| A11Y-07 | Non-semantic timeline | A11Y | R3/03 | Defect | P3 | Confirmed | `<ol>/<li>` | Phase 09 | AT-007 |
| A11Y-08 | Decorative emoji exposed | A11Y | R3/03 | Defect | P3 | Confirmed | aria-hidden | Phase 09 | AT-008 |
| A11Y-09 | 40 px icon targets | A11Y | R3/03 | Defect | P3 | Confirmed | 44 px goal | Phase 09 | AT-009 |
| A11Y-10 | No real screen-reader test | A11Y | R3/R5 | Verification gap | P2 | Unknown | Manual SR testing | Device access | AT-056 |
| SEO-01 | Canonical points to repo URL | SEO | R5/05 §6 | Defect | P1 | Confirmed | Approved production URL | Owner domain | AT-011 |
| SEO-02 | og:image/og:url missing | SEO | R5/05 §15 | Defect | P2 | Confirmed | Add image + URL | Asset approval | AT-012 |
| SEO-03 | robots.txt 404 | SEO | R5/05 §13 | Improvement | P2 | Confirmed | Deliberate policy | none | AT-013 |
| SEO-04 | sitemap.xml 404 | SEO | R5/05 §13 | Improvement | P2 | Confirmed | Single URL if adopted | Routing | AT-057 |
| SEO-05 | Body content JS-only | SEO | R5/05 §7 | Defect | P1 | Confirmed | Prerender essentials | Architecture | AT-058 |
| SEO-06 | JSON-LD incomplete | SEO | R5/05 §12 | Verification gap | P2 | Partial | Extend schema | Owner facts | AT-059 |
| SEO-07 | Search Console unavailable | SEO | R5/05 §14 | Verification gap | P2 | Unknown | Owner check | Owner | AT-060 |
| SEO-08 | Preview indexing unknown | SEO | R5/05 | Verification gap | P2 | Unknown | noindex previews | Hosting access | AT-061 |
| CONTENT-01 | CGPA 8.05 vs 8.08 | CONTENT | R4/04 §11, R5/05 §20 | Verification gap | P1 | Historical | Owner confirm | Owner | AT-025 |
| CONTENT-02 | HSC 88 vs 88.20 | CONTENT | R4/R5 | Verification gap | P2 | Historical | Confirm | Owner | AT-025 |
| CONTENT-03 | SSC 94 vs 91.67 | CONTENT | R4/R5 | Verification gap | P1 | Historical | Confirm | Owner | AT-025 |
| CONTENT-04 | Capgemini dates differ | CONTENT | R4/R5 | Verification gap | P1 | Historical | Confirm | Owner | AT-026 |
| CONTENT-05 | B.Tech dates differ | CONTENT | R4/R5 | Verification gap | P2 | Historical | Confirm | Owner | AT-025 |
| CONTENT-06 | Patent filed vs published | CONTENT | R4/R5 | Verification gap | P1 | Historical | Verify record | Owner | AT-027 |
| CONTENT-07 | EVOptima R² missing/unverified | CONTENT | R4/R5 | Verification gap | P1 | Unknown | Verify evaluation | Owner/repo | AT-028 |
| CONTENT-08 | Workforce Management absent | CONTENT | R4/R5 | Owner decision | P2 | Unknown | Decide inclusion | Owner | AT-029 |
| CONTENT-09 | Crypto Flask vs Python/SQLite | CONTENT | R4/R5 | Verification gap | P3 | Historical | Reconcile | Owner | AT-030 |
| CONTENT-10 | Résumé requires sign-in | CONTENT | R5/05 §19 | Defect | P1 | Confirmed | Public PDF/HTML | Owner | AT-031 |
| ARCH-01 | Router unnecessary | ARCH | R1/R2 | Improvement | P2 | Confirmed | Native anchors | Routing | AT-032 |
| ARCH-02 | About.jsx 295 lines | ARCH | R3/03 §10 | Improvement | P3 | Confirmed | Split Education | none | AT-033 |
| ARCH-03 | Content duplicated | ARCH | R4/R5 | Defect | P1 | Confirmed | Central content layer | none | AT-034 |
| ARCH-04 | No testing infra | ARCH | R5/05 §25 | Improvement | P1 | Confirmed | Minimal test stack | Tool approval | AT-035 |
| ARCH-05 | No CI workflows | ARCH | R5/05 §48 | Improvement | P1 | Confirmed | Lightweight CI | Hosting access | AT-036 |
| ARCH-06 | Detached HEAD + untracked docs | ARCH | R5/05 §5 | Defect | P1 | Confirmed | Track docs + branch | Owner | AT-037 |
| ARCH-07 | Deploy repo mismatch | ARCH | R2/R5 | Defect | P1 | Confirmed | Authorize source/deploy | Owner | AT-038 |
| UX-01 | Seven rotating roles | UX | R4/04 §6 | Defect | P1 | Confirmed | Static identity | Owner | AT-039 |
| UX-02 | Work nav → Experience | UX | R3/R5 | Defect | P1 | Confirmed | Rename/link | Routing | AT-010 |
| UX-03 | Template-like composition | UX | R4/04 | Improvement | P2 | Subjective | Evidence-first design | Owner | AT-062 |
| UX-04 | Typewriter/gradient clutter | UX | R4/04 | Improvement | P2 | Verified/heuristic | Simplify motion | Design system | AT-063 |
| UX-05 | Earth distracts from form | UX | R4/04 | Improvement | P3 | Subjective | Static visual | Graphics | AT-064 |

**Reconciliation note:** 64 supplied entries; A11Y-04 is a successful check. Owner decision identifiers OD-001…OD-025 include a grouped range that must be expanded before approval.

### 12. Confirmed defect register

DEF-01…DEF-34 = all rows classified “Defect” above (REL-01…08, PERF-01…07, SEC-04/06, A11Y-01/02/03/06/07/08/09, SEO-01/02/05, CONTENT-10, ARCH-03/06/07, UX-01/02). Release-blocking defects: DEF-01 (REL-01), DEF-02 (SEO-01), DEF-03 (CONTENT-10), DEF-04 (REL-07), DEF-05 (A11Y-03).

### 13. Outstanding verification register

VER-01…VER-17 = all “Verification gap” rows plus owner-confirmation gaps: PERF-08, SEC-05, SEC-08, A11Y-05, A11Y-10, SEO-06, SEO-07, SEO-08, CONTENT-01…09, plus Netlify settings, project repos, non-Chromium browsers, Lighthouse/TBT/INP, field CWV. None may be reported as passed.

### 14. Functional requirements

| ID | Requirement | Class | Acceptance |
|---|---|---|---|
| FR-001 | Semantic header/nav/main/footer + skip link | Mandatory | Landmarks present; skip link first Tab |
| FR-002 | Static professional identity | Mandatory | Visible without JS/WebGL; consistent metadata |
| FR-003 | Hero CTAs: Projects + Résumé | Mandatory | Keyboard reachable; résumé signed-out |
| FR-004 | Desktop/mobile nav ≤5 labels | Mandatory | Destinations exist; Escape closes menu |
| FR-005 | Direct hash/refresh/history | Mandatory | All section URLs land correctly |
| FR-006 | Experience entries with verified dates/stack | Mandatory | Semantic list; owner-verified |
| FR-007 | Education, degree first | Mandatory | School compact; verified marks |
| FR-008 | Categorized skills with evidence links | Mandatory | No proficiency bars; links resolve |
| FR-009 | Featured projects + case studies | Mandatory | Problem/contribution/stack/results |
| FR-010 | Credentials categorized | Recommended | Verification URLs where available |
| FR-011 | Coding/social profiles | Mandatory | Named links; correct icons |
| FR-012 | Résumé public access | Mandatory | Signed-out browser opens document |
| FR-013 | Contact form + mockable service | Mandatory | No real send in tests; status messages |
| FR-014 | Error boundaries + static fallbacks | Mandatory | h1/form visible on failure injection |
| FR-015 | Responsive 320–2560 | Mandatory | Zero unintended overflow |
| FR-016 | Reduced-motion support | Mandatory | Zero nonessential animations |
| FR-017 | SEO metadata + canonical + JSON-LD | Mandatory | Validated; matches visible content |
| FR-018 | Loading/empty/error states | Recommended | Defined for form/graphics/images |
| FR-019 | Dedicated project pages | Pending owner | Decision recorded |
| FR-020 | Light/dark theme | Optional | Not initial scope |

### 15. Non-functional requirements

| ID | Area | Target/status |
|---|---|---|
| NFR-001 | Performance | LCP ≤2.5 s, FCP ≤1.8 s, CLS ≤0.1 |
| NFR-002 | Core transfer | ≤500 KB compressed, scope defined in §50 |
| NFR-003 | Reliability | Zero whole-page graphics failures |
| NFR-004 | Security | Zero critical reachable prod vulnerabilities |
| NFR-005 | Privacy | No analytics/cookies/storage without approval |
| NFR-006 | Accessibility | WCAG 2.2 AA target + manual verification |
| NFR-007 | Browser | Chromium verified; others pending |
| NFR-008 | Responsiveness | 320–2560, portrait/landscape, zoom/reflow |
| NFR-009 | Maintainability | Centralized content, tokens, docs in worktree |
| NFR-010 | Scalability | Static hosting; no backend |
| NFR-011 | Deployment | Netlify, reproducible, traceable |
| NFR-012 | SEO | Correct canonical, initial HTML content |
| NFR-013 | Resource | ≤1 optional WebGL context, deferred assets |
| NFR-014 | DX | `npm ci`, documented commands |
| NFR-015 | Testing | Critical journeys + regression defects covered |
| NFR-016 | Recovery | Documented rollback; known-good deploy |
| NFR-017 | Unmeasurable now | Lighthouse, field CWV, TBT, INP, Search Console |

### 16. Feature prioritization matrix

| Feature | Professional value | Perf cost | Maintenance | A11y | Scope |
|---|---|---|---|---|---|
| 3D computer | Medium | Very high | High | Neutral | Should — optional/optimized |
| 3D Earth | Low | High | Medium | Neutral | Could — static preferred |
| Tech balls | Low | High | High | Poor | Could — replace with SVG |
| Stars | Very low | Medium | Low | Poor | Could — CSS/static/remove |
| Typewriter | Low | Low | Low | Poor | Could — static preferred |
| Interactive project cards | Medium | Low | Low | Must be accessible | Must |
| Dedicated case studies | High | Low | Medium | Good | Should — owner |
| Dark/light themes | Low | Low | Medium | Must test | Could |
| Custom cursor | None | Low | Low | Poor | Excluded |
| Scroll progress | Low | Low | Low | Neutral | Could |
| Advanced transitions | Low | Medium | Medium | Poor | Excluded |
| Blog/CMS | Low | Medium | High | — | Excluded |
| Analytics | Operational | Low | Low | Privacy risk | Pending owner |
| PWA | None | Medium | High | — | Excluded |
| Backend/DB | None | — | Very high | — | Excluded |
| Contact service | High | Low | Low | Needs feedback | Must |
| Custom domain | Medium branding | None | DNS cost | — | Pending owner |

### 17. Owner decision register

| ID | Decision | Options | Recommended | Complexity | Postponement effect | Phases |
|---|---|---|---|---|---|---|
| OD-001 | Primary identity | Software Engineer / backend / full-stack / ML | Software Engineer — backend, full-stack, applied ML | Low | Inconsistent metadata | 00,09,12 |
| OD-002 | Target roles | SDE/backend/ML/full-stack | SDE + backend/ML | Low | Weak conversion | 00,09 |
| OD-003 | Visual direction | Minimal/editorial/engineering/3D/research | Evidence-first engineering | Medium | UI rework | 08 |
| OD-004 | Rendering | A/B/C/D | B prerender; fallback A | Medium | SEO fragility | 00,05 |
| OD-005 | Graphics retention | Retain/optimize/static/remove | One optional scene; static rest | Medium | Wasted budget | 01,07 |
| OD-006 | Project pages | In-page vs dedicated | Two dedicated case studies | Medium | Poor discoverability | 10,12 |
| OD-007 | Résumé | Drive/public PDF/HTML | Public privacy-reviewed PDF | Low | Recruiter blocked | 00,10 |
| OD-008–013 | Content fields | Confirm each of 9 discrepancies | Owner authoritative values | Low | Credibility risk | 00,10 |
| OD-014 | Patent status | Filed/published/granted | Verify official record | Low | Overclaim | 10 |
| OD-015 | Project metrics | Publish R² etc. | Evidence only | Medium | Unsupported claims | 10 |
| OD-016 | Workforce project | Include/exclude | Include only with evidence | Medium | Missing project | 10 |
| OD-017 | Credentials | Publish IDs or not | Specific URLs where public | Low | Privacy | 10 |
| OD-018 | Hosting | Netlify/GitHub Pages | Netlify | Low | Config drift | 00,13 |
| OD-019 | Domain | Subdomain/custom | Decide later; subdomain acceptable | Medium | Canonical uncertainty | 12 |
| OD-020 | Contact service | EmailJS/alternative | EmailJS after verification | Low | Abuse risk | 03,11 |
| OD-021 | Analytics/monitoring | None/uptime/RUM | None + uptime only | Low | Privacy | 13 |
| OD-022 | Dependency scope | Patch-only vs broad | Patch-first staged | Medium | Regressions | 03 |
| OD-023 | Testing tools | node:test/Vitest/Playwright | node:test + Playwright | Medium | No coverage | 02 |
| OD-024 | Docs tracking | Commit/revision sync | Commit + worktree sync | Low | Agents miss requirements | 00 |
| OD-025 | Deployment approval | Auto/manual | Explicit owner approval | Low | Unauthorized release | 15 |

### 18. Requirement traceability matrix

| Issue IDs | FR | NFR | Phase | Tests |
|---|---|---|---|---|
| REL-01 | FR-014 | NFR-003 | 01 | AT-015–018 |
| REL-02/03/04/05 | FR-014 | NFR-013 | 07 | AT-019–022 |
| REL-06 | FR-016 | NFR-006 | 08/11 | AT-023 |
| REL-07 | FR-005 | NFR-003 | 04 | AT-010, AT-014 |
| REL-08 | FR-015 | NFR-008 | 09 | AT-024 |
| PERF-01–07 | FR-009 | NFR-001/002 | 06 | AT-040–046 |
| SEC-01–08 | FR-013 | NFR-004/005 | 03 | AT-048–055 |
| A11Y-01–10 | FR-001/002/013 | NFR-006 | 09/11 | AT-001–009, AT-056 |
| SEO-01–08 | FR-017 | NFR-012 | 12 | AT-011–013, AT-057–061 |
| CONTENT-01–10 | FR-006/007/008/009/012 | NFR-006 | 10 | AT-025–031 |
| ARCH-01–07 | FR-001/004 | NFR-009/014 | 02/04/13 | AT-032–038 |
| UX-01–05 | FR-002/003 | NFR-006 | 09 | AT-039, AT-062–064 |

### 19. Release-blocking requirements

RB-01 zero whole-page graphics failure; RB-02 correct canonical; RB-03 public résumé; RB-04 all section navigation works; RB-05 WCAG AA critical checks pass; RB-06 zero critical reachable production vulnerabilities; RB-07 no private credentials; RB-08 owner-verified professional content; RB-09 performance budgets measured under defined conditions; RB-10 deployment traceable to approved revision; RB-11 explicit owner deployment approval; RB-12 rollback verified.

### 20. Architecture Decision Records

**ADR-001 Rendering architecture** — Context: client-only HTML (DOC-05 §7). Problem: crawlability/reliability. Alternatives: A/B/C/D. Decision: B (React/Vite + build-time prerender), fallback subject to prototype review; see addendum. Rationale: preserves components, improves initial content. Trade-offs: build complexity, hydration testing. Consequences: graphics isolated. Verification: prototype; AT-058. Status: **Proposed**.

**ADR-002 Technology stack** — Decision: retain React/Vite/Tailwind, patch securely, remove router/tilt/icons/typewriter/maath/timeline where replaced. Verification: build/audit/bundle. Status: **Proposed**.

**ADR-003 Content architecture** — Decision: plain JS modules + Node validation; no CMS. Verification: AT-034. Status: **Proposed**.

**ADR-004 Routing** — Decision: native anchors + optional dedicated static project pages; no router. Verification: AT-010/014. Status: **Proposed**.

**ADR-005 Graphics** — Decision: one optional optimized desktop scene; static alternatives elsewhere. Verification: AT-015–022. Status: **Pending owner**.

**ADR-006 Animation** — Decision: CSS-first, minimal Framer Motion, reduced-motion static. Verification: AT-023. Status: **Proposed**.

**ADR-007 Styling/design system** — Decision: CSS custom properties + Tailwind tokens. Verification: visual regression/contrast. Status: **Proposed**.

**ADR-008 Contact service** — Decision: EmailJS retained pending dashboard verification. Verification: AT-052. Status: **Pending owner**.

**ADR-009 Testing** — Decision: node:test + Playwright + axe + Lighthouse CI if approved. Verification: CI. Status: **Pending owner**.

**ADR-010 Hosting/deployment** — Decision: Netlify, controlled release. Verification: AT-037/038, deploy smoke. Status: **Pending owner**.

**ADR-011 Privacy/analytics** — Decision: no visitor analytics; optional uptime. Verification: network log. Status: **Pending owner**.

**ADR-012 Dependency governance** — Decision: lockfile + staged audits, no forced upgrades. Verification: audit. Status: **Proposed**.

---

## Part C — Architecture and technology

### 21. Recommended rendering architecture

React + Vite + build-time prerendering of essential content, with optional lazy graphics. Initial HTML must contain name, headline, summary, experience, featured projects, education, navigation, résumé link, contact alternative. Optional JS enhances; failure never removes content. Prerender prototype must validate hydration and no-JS behavior before full migration.

### 22. Architecture alternatives

A SPA (score 35), B prerender (76), C static-first islands (76), D rebuild (64) — estimated suitability, not measured. B is recommended for lower migration risk; C is the next candidate if B fails. A may be retained temporarily but cannot satisfy the no-JS requirement without further work. D is not preferred.

### 23. Recommended technology stack

React (patch to supported secure release), ReactDOM, Vite (secure supported release with compatible plugin-react), Tailwind 3.x patched, CSS custom properties, JavaScript initially (TypeScript optional), Three.js/R3F/Drei only for optional graphics, Framer Motion minimized, no React Router/Tilt/Typewriter/Maath/React Icons where replaced, EmailJS conditional, node:test + Playwright + axe + Lighthouse CI (approval required), Netlify. **No version permanently approved without current security/compatibility verification.**

### 24. Dependency modernization strategy

Stage 1 patch/minor; Stage 2 remove unnecessary; Stage 3 build/styling modernization; Stage 4 coordinated major only if justified. Each: prerequisites, peer check, tests, rollback via Git+lockfile, completion criteria.

### 25. Dependency retention/replacement/removal matrix

Retain: React, ReactDOM, Vite, Tailwind, Three/R3F/Drei (conditional), EmailJS (conditional). Replace: Router→native anchors, Tilt→CSS, Typewriter→static, Timeline→semantic HTML, React Icons→inline SVG, Maath→inline math or remove. Remove: unused exports/assets, duplicate maath/fflate where safe.

### 26. Source code architecture

```
src/
  app/App.jsx
  content/{profile,experience,education,projects,skills,credentials,socialLinks,seo}.js
  components/{ui,layout,sections,graphics,feedback}/
  hooks/{useMediaQuery,useReducedMotion,useVisibility,useWebGLSupport}.js
  utils/{motion,date,url,validation}.js
  styles/{tokens,globals,utilities}.css
  seo/{metadata,structuredData}.js
  validation/content.schema.js
  assets/
public/
scripts/
tests/{unit,component,e2e,accessibility,visual,performance}/
docs/
.github/workflows/
package.json, package-lock.json, vite.config.js, netlify.toml, README.md
```
Directories introduced only when needed.

### 27. Component architecture

`App → Header/Nav/SkipLink → Main → [Hero, Highlights, Projects{ProjectCard}, Experience{Timeline}, Skills{Group}, Education, Credentials, Profiles, Contact{Form,StaticVisual}] → Footer`. Each optional graphic has its own `ErrorBoundary` and lazy boundary. UI primitives only where ≥3 uses justify.

### 28. State management principles

Local state only: Navbar menu, Contact form/loading, capability detection. No global store. Derive metadata from content modules. Avoid duplicated `isMobile`; one shared hook. No state in decorative components beyond capability/failure.

### 29. Professional content architecture

Single source modules; schemas in §Part H; validation in Part K; disputed fields `status: pending` and unpublished until owner verifies.

### 30. Routing and navigation architecture

Native anchors; post-mount hash scroll; fixed-header offset; 404 page if dedicated routes; canonical per page; no router dependency.

### 31. Build architecture

Vite build → prerender pass → `dist/`; hashed assets; `base` configured per host; provenance marker (commit/build time); no sourcemaps unless approved; validate asset paths; fail build on content validation errors.

### 32. Error boundary architecture

Root boundary for catastrophic failure; per-graphic boundaries; async error handling for loaders; form error state; `webglcontextlost/restored`; no boundary may hide essential content.

### 33. Progressive enhancement strategy

Static HTML contains essentials → CSS presentation → JS interactions → optional graphics. No content hidden pending animation. No-JS and no-WebGL views remain complete.

---

## Part D — Performance and resource optimization

### 34. Critical rendering path

Prerendered HTML → inline critical CSS or small CSS file → self-hosted font (≤2) → minimal JS. Defer all 3D and below-fold images. No render-blocking external stylesheet.

### 35. JavaScript optimization

Initial JS ≤120 KB gzip; dynamic import 3D; tree-shake; remove router/timeline/typewriter/tilt; lazy Framer features; measure execution, not just size.

### 36. CSS optimization

CSS ≤10 KB gzip; Tailwind purge; one token file; remove unused custom keyframes; no `unsafe-inline` reliance where avoidable; contrast-test all states.

### 37. Font optimization

Self-host 2–3 weights (400/600/700), WOFF2, `preload` critical weight only, `font-display: swap`, metric-compatible fallback, license verified.

### 38. Image optimization

WebP/AVIF, `srcset`, explicit width/height or aspect-ratio, lazy below fold, `decoding=async`, no `fetchpriority=high` on decorative images, critical image ≤150 KB.

### 39. Asset compression

Preserve Netlify Brotli; measure raw/gzip/Brotli; remove unused assets; consider KTX2/Draco only with decoder overhead measured.

### 40. Lazy-loading strategy

3D on interaction or after essential content; below-fold images lazy; no `Preload all` forcing graphics; optional JS on visibility.

### 41. Preloading/prefetching

Preload only critical font/CSS/image; prefetch optional 3D only on intent; no blanket preloading.

### 42. Network latency optimization

Self-host fonts; minimize origins; HTTP/2/3 by host; measure DNS/TCP/TLS/TTFB separately where tooling permits; no invented latency values.

### 43. Browser caching

HTML revalidate/short; hashed assets `public,max-age=31536000,immutable`; unversioned models moderate TTL; ETag; verify invalidation.

### 44. CDN optimization

Netlify Edge retained; verify cache-status; no second CDN without evidence.

### 45. CPU optimization

No off-screen draw calls; pause animations; reduce React commits; memoize only measured hotspots; avoid 16 canvas mounts.

### 46. GPU optimization

≤1 optional context; dispose geometry/material/texture; dpr clamp; no continuous full-surface stars; geometry simplified.

### 47. Memory management

Release GLTF/texture caches on unmount where applicable; no retained timers; observer cleanup; no memory-leak claims without measurement.

### 48. Rendering efficiency

Demand rendering for optional scene; no tilt; CSS transforms/opacity only; visual regression ensures no regressions.

### 49. WebGL context management

0 default desktop/mobile; ≤1 optional desktop; 0 mobile default; capability detection and recovery.

### 50. Performance budgets

| Resource | Target | Scope |
|---|---:|---|
| Initial core compressed transfer | ≤500 KB | HTML+CSS+critical JS+fonts+critical images, measured before optional graphics |
| Initial JS | ≤120 KB gzip | App shell only |
| Initial CSS | ≤10 KB gzip | — |
| Initial fonts | ≤100 KB | ≤2 WOFF2 |
| Critical image | ≤150 KB | Hero/first project |
| Optional deferred graphics | ≤2 MB proposed | After initial window, separate budget |
| WebGL contexts | 0 default / ≤1 optional | — |
| FCP/LCP/CLS | 1.8 s/2.5 s/0.1 | Defined lab conditions |
| TBT/INP | ≤200 ms each | Pending tools |

Core and total-session transfer are distinct; never compare directly.

### 51. Benchmarking methodology

Fresh contexts; cache disabled for cold; explicit CPU/network; ≥3 runs; median + range; observers pre-navigation; separate local/production, cold/warm, desktop/mobile; record browser/viewport/DPR/commit; unavailable metrics marked unavailable.

### 52. Performance regression prevention

CI budget checks; Lighthouse CI when approved; Playwright resource timing; visual regression; alert on context count increase; no merging on budget failure.

---

## Part E — Graphics and animation

### 53. Desktop computer model strategy

Optional, deferred, optimized; static WebP poster default; owner approval required for retention/removal; compress textures/materials; no initial download.

### 54. Earth model strategy

Static WebP/AVIF preferred; optional interaction-triggered scene only if owner approves; no continuous auto-rotate by default.

### 55. Technology icon strategy

Replace 13 balls with inline SVG/icon grid; evidence-linked; accessible names; zero WebGL contexts.

### 56. Animated stars strategy

Static gradient/CSS background; if retained, correct array length + pause off-screen; owner approval.

### 57. Three.js optimization

Dynamic import; single scene; demand rendering; dispose resources; avoid drei heavy transitive features.

### 58. Model compression

Evaluate Draco/Meshopt/KTX2 with decoder overhead; no conversion without measurement; keep originals.

### 59. Texture optimization

Resize 3840×2160 to display-appropriate; atlas; WebP/AVIF/KTX2 where compatible; verify visual quality.

### 60. Graphics loading boundaries

All graphics load after shell is interactive; IntersectionObserver or user intent; no `Preload all`.

### 61. Static fallback requirements

Every graphic has an accessible static alternative preserving layout and content.

### 62. Graphics failure isolation

Per-graphic boundaries; no propagation; AT-015–018.

### 63. Graphics context recovery

`webglcontextlost` preventDefault + fallback; `webglcontextrestored` attempt reinit or remain static; bounded retry.

### 64. Animation architecture

CSS-first; 80–120 ms press, 150–250 ms hover, 250–400 ms entrance; no scroll-linked reveals on cards; no continuous decorative loops without pause.

### 65. Reduced-motion behavior

Nonessential animations disabled; content visible immediately; loading status may remain; Typewriter removed.

### 66. Mobile graphics policy

0 contexts by default; static computer/Earth/stars/icons; essential content identical to desktop.

---

## Part F — Security, privacy and reliability

### 67. Security threat model

Assets: visitor data, content integrity, build pipeline, domain reputation. Threats: supply chain, CI compromise, contact abuse, XSS, unsafe links, credential exposure, third-party failure, hosting misconfiguration. See DOC-02 §4–26, DOC-05 §36–47.

### 68. Dependency supply-chain security

Lockfile committed; sha512 integrity verified; all registry.npmjs.org; no Git deps; review 3 lifecycle-script packages; `npm ci` in CI.

### 69. Vulnerability remediation policy

Stage patches; classify direct/transitive/prod/dev/reachable; no `npm audit fix --force`; document accepted residual risk.

### 70. Secure build environment

Minimal CI permissions; no secrets in logs; pinned Node; isolated build; provenance marker.

### 71. Contact form security

Trim/validate length/email; duplicate lock; timeout; accessible errors; no real sends in tests.

### 72. EmailJS abuse prevention

Owner verifies allowed origins, CAPTCHA, quotas, template restrictions, usage logs; client controls are advisory only.

### 73. Input validation

Name 1–100, email ≤254 + format, message ≤5000, control-char handling, preserve punctuation/Unicode/newlines.

### 74. XSS prevention

No `dangerouslySetInnerHTML`/innerHTML/eval; React escaping; EmailJS template reviewed by owner.

### 75. External link safety

Native anchors with `rel="noopener noreferrer"`; scheme allowlist; labels; no `window.open` without features.

### 76. Credential protection

Public EmailJS IDs not secrets; recipient minimized/config; no private credentials in repo; rotate only with evidence.

### 77. CSP

Inventory → Report-Only → fix violations → enforce. Distinguish executable inline scripts from JSON-LD. No `unsafe-eval`/`unsafe-inline` without proof.

### 78. Security headers

HSTS keep; add `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `frame-ancestors`; CSP staged; no COOP/COEP without need.

### 79. Privacy policy

No analytics/cookies/storage; third-party links user-initiated; contact data purpose documented; self-host fonts recommended.

### 80. Third-party service governance

Google Fonts, EmailJS, Drive/GitHub/social on click; inventory maintained; minimize automatic requests.

### 81. Data collection restrictions

No tracking/fingerprinting; no message content in logs; no visitor personal data collection beyond form.

### 82. Failure recovery architecture

Per-subsystem detection/isolation/fallback/recovery/tests/logging (Part E/F).

### 83. Reliability requirements

Zero blank pages; essential content independent of optional components; stable navigation; contact alternatives.

### 84. Backup and rollback

Git history + lockfile + assets; Netlify deploy IDs verify; documented rollback; prior known-good release identified.

---

## Part G — UI/UX and design system

### 85. Visual design objectives

Original, premium, credible; content-first; no template look; real evidence; mobile equal to desktop.

### 86. Original professional visual identity

Evidence-first engineering direction proposed; no copying; owner approval required. Use installed skills `design-taste-frontend`, `impeccable`, `ui-ux-pro-max` during phases 08–09.

### 87. Design system architecture

CSS custom properties mapped into Tailwind theme; no new component library.

### 88. Semantic color tokens

`--color-bg #0B1020`, surface `#141B2E`, text `#F8FAFC`, muted `#94A3B8`, accent `#2563EB`, focus `#60A5FA`, border `#334155`, success `#22C55E`, error `#F87171` — **candidate only**, contrast-test all combos.

### 89. Typography system

Display 48–72/1.05, H1 36–56/1.1, H2 28–40/1.15, H3 20–24/1.25, body 16–18/1.6, caption 14/1.4; weights 400/600/700; family candidates Inter/Archivo/Space Grotesk.

### 90. Spacing system

4/8/12/16/24/32/48/64/96.

### 91. Responsive grid

12-column where useful; max width 1120–1200; 24 px gutters; one column ≤768.

### 92. Reusable UI primitives

Button, Link, Card, Badge, Icon, SectionHeading, Status, ErrorBoundary, GraphicsFallback — introduce only where reused.

### 93. Navigation design

Home, Projects, Experience, Skills, About, Contact + Résumé CTA (reconcile ≤5 labels: five section labels + distinct CTA).

### 94. Hero design

Static H1 + specialization + summary + 2 CTAs + 3 verified facts; no rotating roles; optional static visual.

### 95. Professional summary

Concise, fact-based, no generic adjectives; owner-verified.

### 96. Experience presentation

Employment vs internships/training grouped; consistent dates; action bullets; no invented metrics.

### 97. Project presentation

Two featured case studies + supporting cards; real screenshots; structured template.

### 98. Technical skills presentation

Categorized, evidence-linked tags; no progress bars.

### 99. Education presentation

B.Tech first; school compact; verified scores.

### 100. Credentials presentation

Certification vs course vs training vs participation; specific links where public.

### 101. Coding profiles

GitHub, LinkedIn, LeetCode, CodeChef, Codeforces; compact, named, correct icons.

### 102. Resume experience

Public PDF, clear label, version metadata, alternative contact if document fails.

### 103. Contact experience

Three fields, inline validation, status region, email alternative, static visual.

### 104. Footer design

Social links with correct icons, copyright, minimal.

### 105. Interaction states

Default/hover/focus-visible/active/loading/success/error/disabled defined per primitive.

### 106. Loading states

Scoped; no content hidden; accessible status.

### 107. Error states

Inline, plain language, recovery actions; no alert()-only feedback.

### 108. Empty states

Not core to portfolio; define for any future lists.

### 109. Mobile-first responsive design

Single column mobile; tablet two columns; desktop grid; ultrawide capped; no overflow hiding.

### 110. Visual consistency requirements

Token-only colors/spacing; one radius scale; one shadow; visual regression at 1440/768/390/320.

---

## Part H — Professional content

### 111. Professional identity

Owner decision OD-001; default proposed “Software Engineer”.

### 112. Target job roles

OD-002; SDE/backend/ML.

### 113. Professional headline

One static headline aligned with title, JSON-LD, résumé.

### 114. About section

Concise summary; medium/long optional; no fabricated detail.

### 115. Experience accuracy

Capgemini dates/stack owner-confirmed; no client names/metrics.

### 116. Education accuracy

CGPA/marks/dates owner-confirmed; no silent reconciliation.

### 117. Skills taxonomy

Languages, backend, frontend, databases, ML, cloud/DevOps, CS fundamentals; each evidence ref.

### 118. Project case study requirements

Template: overview, problem, contribution, stack, architecture, implementation, challenges, testing, verified results, screenshots, repo, demo, limitations, lessons.

### 119. Project evidence requirements

EVOptima (featured; dataset/evaluation/patent pending), Crypto Manager (featured/supporting; Flask reconciliation), GloriousSafari (supporting), Workforce Management (pending evidence), Smart Farm (optional).

### 120. Credential verification

Specific verification URLs; issuer names exact; category field.

### 121. Patent verification

Filed/published/granted distinguished; application number and owner contribution required before publication.

### 122. Resume publication

Public, privacy-reviewed PDF; HTML optional; signed-out verification.

### 123. Content discrepancy register

Nine fields from CONTENT-01…09; all `status: pending` until owner confirms.

### 124. Content validation rules

Required fields, unique IDs, URL syntax/protocol, ISO dates, image existence, alt text, canonical consistency, identity consistency, stale availability.

### 125. Content maintenance workflow

Change → validate → build → preview → owner review → release; review-by dates.

---

## Part I — Accessibility and compatibility

### 126. WCAG 2.2 AA requirements

Target only; automated + manual + screen-reader verification required.

### 127. Semantic HTML

Header/nav/main/sections/articles/lists/footer; one h1; logical h2/h3.

### 128. Keyboard navigation

All essential controls Tab/Enter/Space/Escape operable.

### 129. Accessible names

Every control named; icon-only never unnamed.

### 130. Focus management

Visible ring; logical order; focus restore after menu/navigation; no traps.

### 131. Color contrast

4.5:1 text, 3:1 large/UI; gradients/placeholders/hover/focus measured.

### 132. Touch targets

44 px design goal; AA 24×24 minimum with exceptions.

### 133. Accessible forms

Visible labels, inline errors, `role=status`, no wipe on recoverable failure.

### 134. Screen-reader compatibility

Accessibility tree + real NVDA/VoiceOver testing; decorative canvases hidden.

### 135. Reduced motion

Nonessential motion off; content visible.

### 136. Zoom/reflow

200%/400% zoom; no horizontal scroll except permissible cases.

### 137. Responsive viewport requirements

320–2560 + landscape; zero unintended overflow.

### 138. Browser compatibility

Chromium tested; Firefox/WebKit/Safari/Edge/iOS/Android pending.

### 139. Physical-device verification

Checklist: low-end Android, iPhone Safari, touch, reduced motion, DPR, orientation.

### 140. Accessibility regression prevention

axe + manual checklist in CI/phase gates; no score-only compliance claim.

---

## Part J — SEO and discoverability

### 141. SEO architecture

Correct metadata + prerendered content + semantic structure + deliberate crawling.

### 142. Canonical URL

Approved production HTTPS URL; consistent with OG/JSON-LD/sitemap.

### 143. Page titles

Derived from content module; one stable identity.

### 144. Meta descriptions

Human-readable, non-stuffed.

### 145. Structured data

Person/ProfilePage/WebSite; url, sameAs, image, verified education/credentials; validated.

### 146. Open Graph

title, description, `og:url`, `og:image`, width/height/alt, type, site_name.

### 147. Social sharing previews

Manual platform checks; no fabricated assets.

### 148. Robots policy

Intentional file or documented decision; preview `noindex`.

### 149. Sitemap

Single canonical URL if used; project URLs if pages approved; no hashes.

### 150. Initial HTML content

Essential professional content present pre-JS.

### 151. Project page discoverability

Dedicated case studies with canonical URLs and internal links if approved.

### 152. Internal linking

Correct nav map; no Work/Experience mismatch.

### 153. Search Console

Owner verification; index coverage, URL inspection, CWV, queries.

### 154. Preview indexing restrictions

Verify Netlify preview headers/`noindex`.

### 155. SEO regression prevention

CI metadata tests; no ranking promises.

---

## Part K — Testing and quality assurance

### 156. Testing architecture

node:test for pure logic; Playwright E2E/failure/visual/performance; axe injection; content validator; npm audit; Lighthouse CI if approved.

### 157–169. Test layers

Unit (validation, dates, URLs, navigation map), component (nav/form/cards/fallbacks), integration (content→render→SEO), E2E (journeys), graphics failure injection, contact mocked, accessibility automated+manual, visual regression, performance regression, security regression, content validation, browser matrix, production smoke.

### 170. Complete acceptance test catalogue

| ID | Requirement | Preconditions | Steps | Expected | Blocking |
|---|---|---|---|---|---|
| AT-001 | FR-001 | Rendered page | Tab from load | Skip link first, visible | Yes |
| AT-002 | FR-011 | Desktop page | Tab to icon controls | All have names | Yes |
| AT-003 | FR-004 | Mobile 390 | Open menu, press Escape | Closes, focus restored | Yes |
| AT-004 | A11Y-04 | Loaded page | Compute 7 samples | ≥4.5:1 | No (pass baseline) |
| AT-005 | A11Y-05 | Design tokens | axe + manual gradient/placeholder audit | All states pass | Yes |
| AT-006 | FR-013 | Contact form | Submit invalid, valid mocked | Inline status, no alert-only | Yes |
| AT-007 | A11Y-07 | Experience section | Inspect DOM | ol/li semantics | No |
| AT-008 | A11Y-08 | Careers/education | Inspect tree | Emoji aria-hidden | No |
| AT-009 | A11Y-09 | Mobile | Measure target rects | ≥44 px goal | No |
| AT-010 | FR-005 | `#work` link | Click | Lands Experience/Projects per final map | Yes |
| AT-011 | SEO-01 | Production | GET HTML | Canonical = approved URL | Yes |
| AT-012 | SEO-02 | Production | GET HTML | og:image/url absolute, 200 | No |
| AT-013 | SEO-03 | Production | GET /robots.txt | Deliberate 200/404 documented | No |
| AT-014 | FR-005 | Fresh context | GET `/#contact` | scrollY > 0, target visible | Yes |
| AT-015 | FR-014 | WebGL enabled | Block scene.gltf | h1/form visible | Yes |
| AT-016 | FR-014 | WebGL enabled | Block texture | Content visible | Yes |
| AT-017 | FR-014 | Override getContext null | Load page | Static fallback, no blank | Yes |
| AT-018 | FR-014 | Dispatch contextlost | Load page | Fallback/recovery, no blank | Yes |
| AT-019 | REL-02 | Stars mounted | Capture console | No NaN error | No |
| AT-020 | REL-03 | Graphics mounted | Instrument texSubImage2D | No SVG warnings | No |
| AT-021 | REL-04 | Desktop load | Count contexts | 0 default / ≤1 optional | No |
| AT-022 | REL-05 | Scroll away | Count draws off-screen | 0/paused | No |
| AT-023 | FR-016 | reducedMotion reduce | Get animations | 0 nonessential | Yes |
| AT-024 | FR-015 | 320–414 | Measure scrollWidth | Equals clientWidth | Yes |
| AT-025 | CONTENT-01/02/03/05 | Owner values | Compare content modules | All verified | Yes |
| AT-026 | CONTENT-04 | Owner dates | Compare experience | Verified | Yes |
| AT-027 | CONTENT-06 | Patent record | Compare claim | Exact status | Yes |
| AT-028 | CONTENT-07 | Repo/evidence | Check metric | Evidence or absent | Yes |
| AT-029 | CONTENT-08 | Owner decision | Check project presence | Decision recorded | No |
| AT-030 | CONTENT-09 | Owner | Check Crypto stack | Accurate | No |
| AT-031 | CONTENT-10 | Signed-out browser | Open résumé | Accessible | Yes |
| AT-032 | ARCH-01 | Source | grep router | Absent | No |
| AT-033 | ARCH-02 | Source | File structure | Split sections | No |
| AT-034 | ARCH-03 | Content modules | Validator | Single source | No |
| AT-035 | ARCH-04 | CI | Run tests | Tests exist/pass | Yes |
| AT-036 | ARCH-05 | Repo | Inspect workflows | CI present | No |
| AT-037 | ARCH-06 | Worktree | Preflight | Docs visible | Yes |
| AT-038 | ARCH-07 | Owner | Compare deploy source | Single authorized | Yes |
| AT-039 | UX-01 | Hero | Read DOM | One static headline | Yes |
| AT-040 | PERF-01 | Cold desktop | Benchmark | Core ≤500 KB | No |
| AT-041 | PERF-02 | Cold mobile | Benchmark | Core ≤500 KB | No |
| AT-042 | PERF-03 | Build | Inspect chunks | 3D deferred | No |
| AT-043 | PERF-04 | LCP image | Inspect format/size | ≤150 KB WebP/AVIF | No |
| AT-044 | PERF-05 | Network | Count fonts | ≤2, self-hosted | No |
| AT-045 | PERF-06 | Build | List dist | No unused asset | No |
| AT-046 | PERF-07 | Cold runs | Median LCP | ≤2.5 s | No |
| AT-047 | PERF-08 | Tool approved | Lighthouse | Scores measured | No |
| AT-048 | SEC-01 | Audit | npm audit | Critical reviewed | Yes |
| AT-049 | SEC-02 | Audit | dev audit | 0 critical dev | No |
| AT-050 | SEC-03 | Prod audit | --omit=dev | Residual documented | No |
| AT-051 | SEC-04 | Production | GET headers | Headers present | No |
| AT-052 | SEC-05 | Owner dashboard | Verify controls | Checklist done | Yes |
| AT-053 | SEC-06 | DOM | Inspect links | rel/noopener | No |
| AT-054 | SEC-07 | Source scan | Secrets/config | No private data | Yes |
| AT-055 | SEC-08 | CSP Report-Only | Test eval path | No unsafe-eval needed | No |
| AT-056 | A11Y-10 | SR available | Manual NVDA/VoiceOver | Critical journeys pass | Yes |
| AT-057 | SEO-04 | Production | GET sitemap | Valid or absent-by-decision | No |
| AT-058 | SEO-05 | Raw HTML | curl | Essentials present | No |
| AT-059 | SEO-06 | Validator | JSON-LD parse | Valid, consistent | No |
| AT-060 | SEO-07 | Owner | Search Console | Index status known | No |
| AT-061 | SEO-08 | Owner/previews | Check noindex | Previews excluded | No |
| AT-062 | UX-03 | Visual review | Owner approval | Direction approved | Yes |
| AT-063 | UX-04 | Aesthetic review | Motion audit | Clutter reduced | No |
| AT-064 | UX-05 | Contact | Visual/UX check | Form primary | No |
| AT-065 | NFR-011 | Release | Build marker | Commit traceable | Yes |
| AT-066 | RB-11 | Release | Owner record | Approval present | Yes |

### 171. Requirement-to-test traceability

See §18 and AT IDs embedded in §11/§14/§15. Every mandatory FR maps to ≥1 blocking test; every confirmed defect maps to a regression test.

### 172. Release-blocking test criteria

AT-001, 003, 005, 006, 010, 011, 014–018, 023–026, 031, 035, 037–039, 048, 052, 054, 056, 062, 065, 066 must pass.

---

## Part L — Infrastructure and deployment

### 173. Git workflow

Main repo `main` authoritative; implementation branches from verified main; detached worktree used only after syncing to a revision with docs; one phase per commit/PR; review required.

### 174. Worktree strategy

Proposed: commit docs to main; `git fetch`; create worktree/branch containing docs; verify `Test-Path docs` before each phase. No branch switch/commit executed now.

### 175. Documentation synchronization

Preflight each phase: cwd, repo root, branch, commit, status, docs, prior phase evidence.

### 176. Branch protection

Require CI green, review, no direct production-branch pushes.

### 177. Reproducible builds

`npm ci` + committed lockfile + pinned Node + build marker.

### 178. CI/CD architecture

PR: install→lint→content validation→unit/component→build→audit→link check. RC: E2E→a11y→visual→performance→failure injection→preview→owner approval. Scheduled: audit/outdated/links/freshness/performance.

### 179. Automated quality gates

Defined in §172 + phase gates (Part M).

### 180. Netlify hosting strategy

Retain subject to owner verification; verify build command, publish dir, Node version, previews, branch triggers, rollback.

### 181. Production configuration

HTTPS/HSTS keep; canonical domain owner decision; no `_headers` today—proposed config file after verification.

### 182. Cache configuration

§43 policy; verify deployment invalidation.

### 183. Compression

Brotli preserved; verify sampled assets.

### 184. Deployment provenance

Build marker (commit, timestamp, release ID); release log linking approval→commit→artifact→deploy→verification→known-good.

### 185. Preview deployments

Preview `noindex`; owner review before promotion.

### 186. Production approval gates

No deployment/merge-triggering-deploy without explicit owner approval; approval before merge if Netlify auto-deploys on merge.

### 187. Rollback procedures

Restore previous Netlify deploy; revert source commit; rebuild from known-good; verify smoke.

### 188. Post-deployment verification

HTML marker, headers, canonical, links, résumé, form mock, graphics failure, console errors, rollback readiness.

### 189. Maintenance strategy

Weekly audit/links; monthly content; quarterly Search Console/performance/credentials; per-change CI.

### 190. Monitoring strategy

No analytics; optional uptime check; build failure visibility; no visitor data collection.

---

## Part M — Implementation roadmap

Each phase fields: Objective, Prereq, Owner approval, Allowed, Prohibited, Tasks, Requirements, Defects, Deliverables, Dependencies, Risks, Tests, Commands, Acceptance, Rollback, Exit.

**PHASE 00 — Project preparation**  
Objective: docs/branch/baseline. Prereq: none. Owner: OD-001–025 (critical subset), OD-024/025. Allowed: docs tracking, branch setup, baseline reports. Prohibited: feature code. Tasks: verify six docs, create branch, collect decisions, preserve baseline, `npm run build`, `npm audit`. Reqs: PR-15, FR-001. Defects: ARCH-06/07. Tests: AT-037/038. Commands: `pwd`, `git rev-parse`, `git status`, `Test-Path docs`, `npm ci`, `npm run build`, `npm audit`. Acceptance: docs visible; branch approved. Rollback: remain on baseline. Exit: Phase 01.

**PHASE 01 — Critical reliability**  
Objective: no blank page. Prereq: 00. Owner: OD-005. Allowed: error boundaries, fallbacks, stars fix, link safety. Prohibited: redesign. Reqs: FR-014, NFR-003. Defects: REL-01/02/03/06, SEC-06. Tests: AT-015–021, 023, 053. Commands: build, Playwright failure injection, console capture. Acceptance: zero blank pages; no NaN. Rollback: revert phase commit.

**PHASE 02 — Testing foundation**  
Objective: regression harness. Prereq: 01. Owner: OD-023. Allowed: node:test, Playwright, content validator skeleton. Reqs: ARCH-04, FR-014. Tests: AT-035. Acceptance: critical tests reproducible.

**PHASE 03 — Security/dependencies**  
Objective: patched secure tree. Prereq: 02. Owner: OD-020/022. Allowed: patch/minor upgrades, remove router, lint fixes. Reqs: SEC-01–08. Tests: AT-048–055. Acceptance: 0 critical reachable; lint defects resolved; reproducible install.

**PHASE 04 — Code architecture**  
Objective: centralize content, source structure. Prereq: 03. Owner: OD-004. Allowed: content modules, file moves. Reqs: ARCH-01/02/03, FR-005. Tests: AT-010, 032–034. Acceptance: single source; nav map correct.

**PHASE 05 — Rendering architecture**  
Objective: validate prerender prototype. Prereq: 04. Owner: OD-004. Allowed: prerender tool/config, no-JS verification. Reqs: SEO-05, ADR-001. Tests: AT-058. Acceptance: essentials in HTML; hydration no content removal.

**PHASE 06 — Loading/latency**  
Objective: core budgets. Prereq: 05. Allowed: code splitting, font/image optimization, lazy loading. Reqs: PERF-01–08. Tests: AT-040–047. Acceptance: core ≤500 KB; LCP target defined.

**PHASE 07 — Graphics/resources**  
Objective: ≤1 context, static rest. Prereq: 06. Owner: OD-005. Allowed: static icons/Earth/stars, optional computer optimize. Reqs: REL-04/05, graphics ADR. Tests: AT-019–022. Acceptance: graphics budgets verified.

**PHASE 08 — Design system**  
Objective: approve visual direction. Prereq: 05,07. Owner: OD-003, palette. Allowed: tokens, primitives, use installed design skills. Reqs: PR-07, design sections. Tests: AT-062/063, contrast. Acceptance: owner approval; visual regression baselines.

**PHASE 09 — Complete UI/UX**  
Objective: responsive sections. Prereq: 08. Allowed: layout, nav, hero, cards. Reqs: FR-001–011, UX-01–05. Tests: AT-001–009, 024, 039, 062–064. Acceptance: responsive, no overflow.

**PHASE 10 — Content/case studies**  
Objective: verified professional content. Prereq: 09. Owner: OD-001–003, 006–017. Allowed: content population, résumé. Reqs: CONTENT-01–10. Tests: AT-025–031. Acceptance: owner sign-off; résumé public.

**PHASE 11 — Accessibility/contact reliability**  
Objective: WCAG + form. Prereq: 10. Allowed: a11y remediation, form status. Reqs: FR-013/016. Tests: AT-003, 005–009, 023, 056, AT-006. Acceptance: critical a11y pass.

**PHASE 12 — SEO/discoverability**  
Objective: metadata/canonical. Prereq: 10,11. Owner: OD-019. Allowed: canonical, OG, JSON-LD, robots/sitemap. Reqs: SEO-01–08. Tests: AT-011–013, 057–061. Acceptance: validated metadata.

**PHASE 13 — Hosting/CI/CD**  
Objective: controlled infra. Prereq: 12. Owner: OD-018/021/025, Netlify access. Allowed: netlify config, CI, headers, CSP Report-Only, provenance. Reqs: ARCH-05/07, SEC-04. Tests: AT-036/037/038/051/065. Acceptance: CI green; config verified.

**PHASE 14 — Final QA**  
Objective: full audit. Prereq: all. Allowed: fixes only for found regressions. Tests: all AT; browser matrix; Lighthouse if approved. Acceptance: release blockers pass.

**PHASE 15 — Controlled release**  
Objective: approved deployment. Prereq: 14. Owner: explicit deployment approval. Allowed: promote, smoke, release log. Prohibited: unapproved changes. Tests: AT-066, post-deploy smoke. Acceptance: deployment traceable; rollback known.

**Reordering rationale:** Phases 01 and 02 precede design; graphics owner decision must precede Phase 07; design approval before Phase 09; content verification before SEO; deployment last. Security/testing/accessibility run throughout.

---

## Part N — Permanent coding-agent contract

### 191. Mandatory workflow

Every implementation prompt must: read this master; read relevant DOC-01…06; verify repo/branch/commit/worktree; verify prior phase; implement only approved scope; preserve unrelated functionality; avoid new deps; use installed skills; run tests and Playwright; measure before/after; report changed files/deps/tests/security/a11y/defects/blockers; distinguish measured from estimated; stop at phase boundary; never deploy without approval.

### 192. Mandatory phase completion report template

Executive summary; files created/modified/removed; dependencies changed; architecture decisions; tests executed/results; build result; lint result; security findings; performance measurements; accessibility results; before/after; remaining risks; Git status; commit status; deployment status; acceptance criteria results; blockers; next step.

---

## Part O — Final acceptance and definition of done

### 193–207. Final acceptance criteria

Performance: budgets §50 measured under defined lab conditions; field CWV noted unavailable. Security: RB-06/07/08, headers, CSP. Reliability: RB-01 no blank pages. Accessibility: RB-05 + manual SR. Visual: owner approval. Content: owner-verified. Browser: supported matrix passed. SEO: canonical/metadata validated. Testing: all release-blocking AT pass. Deployment: RB-10/11/12.

**Complete definition of done:** all mandatory FR implemented; all confirmed release-blocking defects resolved; all owner decisions recorded; documentation in worktree; CI green; phase reports complete; owner approves visual/content/deployment; post-deploy smoke passes; rollback verified.

---

## Proposed measurable targets — consolidated evaluation

| Metric | Target | Classification | Methodology |
|---|---|---|---|
| Lighthouse Performance | 95–100 | Appropriate with conditions | Lighthouse CI; lab only |
| Lighthouse Accessibility | 95–100 + manual | Appropriate with conditions | axe + manual/SR |
| Best Practices | Aim 100 | Appropriate with conditions | Lighthouse run |
| SEO | Aim 100 | Appropriate with conditions | Lighthouse + metadata tests |
| LCP | ≤2.5 s | Appropriate | Cold-cache median, observer pre-nav |
| INP | ≤200 ms | Currently unmeasurable | Needs valid interaction/RUM data |
| CLS | ≤0.1 | Appropriate | Layout-shift observer |
| FCP | ≤1.8 s | Appropriate with conditions | Defined conditions |
| TTFB | ≤800 ms | Appropriate with conditions | Isolated navigation timing |
| TBT | ≤200 ms | Currently unmeasurable | Lighthouse/tracing |
| Core transfer | ≤500 KB | Requires adjustment | Define scope; separate optional |
| Initial JS | ≤120 KB gzip | Appropriate | Build + network measurement |
| Initial CSS | ≤10 KB gzip | Appropriate | Build |
| Fonts | ≤100 KB | Appropriate | Network log |
| Critical image | ≤150 KB | Appropriate | Asset inspection |
| Optional graphics | ≤2 MB proposed | Appropriate with conditions | Separate session budget |
| WebGL contexts | 0 default / ≤1 optional | Appropriate | getContext instrumentation |
| Whole-page failures | Zero | Appropriate | Failure injection |
| Unhandled errors | Zero in tested scenarios | Appropriate | Console capture |
| Broken links/nav | Zero | Appropriate | E2E + link checker |
| Overflow | Zero unintended | Appropriate | viewport matrix |
| Critical vulns | Zero | Appropriate | audit + reachability |
| Credentials | Zero private exposure | Appropriate | secret scan |
| Content | Owner verified | Appropriate | sign-off |
| Accessibility | WCAG 2.2 AA target | Appropriate with conditions | automated + manual |
| Deployment | Explicit approval | Appropriate | approval record |

Laboratory metrics (Lighthouse, synthetic FCP/LCP) are not field Core Web Vitals. Field CWV require 75th-percentile real-user data, currently unavailable. Core transfer and total-session transfer must never be compared as equivalent. All targets remain proposed until approved/validated.

---

## Original agent verification report (historical; counts superseded by review)

1. **Documents located:** all six — DOC-01 (33,213 B/927 lines), DOC-02 (70,239/2,314), DOC-03 (32,402/940), DOC-04 (52,529/1,521), DOC-05 (86,132/2,986), DOC-06 (45,435/1,410) — all in `D:/projets/hariombalang/docs/`; all missing from worktree.
2. **Completely read:** all six. `MASTER_PROJECT_REQUIREMENTS.md` did not exist in either location.
3. **Missing documents:** none of the six; master absent as expected.
4. **Total unique requirements:** 20 functional + 17 non-functional + 16 phases + 12 ADRs + 20 owner decisions + 66 issue entries = 151 top-level tracked items; 66 acceptance tests.
5. **Confirmed defects:** 34.
6. **Proposed improvements:** 14.
7. **Outstanding verification items:** 17.
8. **Owner decisions:** 25 (OD-001…OD-025).
9. **Contradictions resolved:** issue count 61→66; canonical URL; robots/sitemap; prerender vs social metadata; animation disabling; 44 px vs AA minimum; JSON-LD inline script; package versions; deploy source; docs sync; readiness score; coverage; static-first guarantees.
10. **Contradictions remaining:** owner-dependent choices (identity, graphics, domain, résumé, patent/metrics, hosting settings).
11. **Architecture recommendations:** B prerender candidate, C alternative subject to prototype review; minimal stack; one optional WebGL scene; no router/CMS/PWA/analytics.
12. **Implementation readiness:** planning complete; approval pending; implementation pending.
13. **Missing information:** Netlify/EmailJS/Search Console accounts, project repos, résumé content, non-Chromium/real devices, Lighthouse/TBT/INP/field CWV, owner facts.
14. **Initial Git status:** clean, detached HEAD `7f3a0c9`.
15. **Final Git status:** clean, detached HEAD `7f3a0c9`.
16. **No project files modified:** confirmed.
17. **Implementation not started:** confirmed.
18. **Recommended immediate next action:** owner approves the OD register and this master content, then commit/track the six docs into `main`, sync the worktree, and execute Phase 00.

**What I skipped / risk to know:** this is proposed content only — I did not create the file; all numeric targets remain proposed/unmeasured; owner decisions remain unapproved, so phase prompts must not assume them. The next action requires owner approval, not another investigation round.

---

## Reviewer addendum — normative corrections before approval

This reviewed draft preserves the agent's full proposed specification. This addendum takes precedence over conflicting text above. No owner approval, repository changes, implementation or production verification is implied.

### Register integrity

The supplied issue table has 64 rows. Original row labels: Defect: 33, Verification gap: 16, Improvement: 13, Successful check: 1, Owner decision: 1. Original severity labels: P0: 1, P1: 30, P2: 26, —: 1, P3: 6. These are counts of labels, not independently verified defects. There are 20 FR, 17 NFR, 12 ADR, 16 phases and 66 acceptance test IDs. Do not add these together and call them unique requirements.

- Use the existing issue IDs as canonical identifiers; do not assign ambiguous DEF/VER aliases. Reclassify excessive context count, asset sizes, external fonts, 40px targets, subjective design, detached HEAD and deploy-repository mismatch as observations, risks or improvement candidates unless a specific violated requirement is established. Missing landmarks warrant remediation but do not alone prove WCAG failure.
- Expand OD-008 through OD-013 into CGPA, HSC, SSC, B.Tech dates, Capgemini dates and Crypto stack respectively. Patent, EV metrics and Workforce inclusion remain OD-014–016. This yields 25 decision IDs, all pending unless explicitly approved.
- The 64-row register is not exhaustive: preserve earlier reports and reconcile omitted lint, failure-mode and content findings in Phase 00 without inventing evidence.

### Architecture and scope

React/Vite prerendering is a candidate, not a decision. Prototype it against raw HTML, hydration, JS-disabled and chunk-failure tests. If unsuccessful, evaluate static-first architecture; temporary SPA retention requires an explicit exception and is not a completed release. No mandatory graphics removal, router removal, theme, palette, project routes or package versions until approved. A shared media-query hook does not itself guarantee one subscription. Resource disposal must respect shared ownership.

### Acceptance and measurement

- Every approved mandatory requirement must map to a concrete test or documented manual verification. Phase 00 must expand incomplete traceability and resolve inconsistent blocking flags. AT-002, AT-027 and AT-028 are blocking as indicated in their rows; the summary list is not exhaustive. AT-058 is blocking for the approved initial-HTML requirement. AT-040–047 and AT-021 become blocking for applicable approved budgets; unavailable tooling is not a pass.
- Add tests for JS disabled, entry/chunk failure, hydration failure, contact timeout/rejection/duplicate submission, offline fallback, all section deep links and history, full keyboard journeys, focus visibility, real-device and browser coverage, cache invalidation, rollback and privacy. Mock contact locally; production smoke must not send messages without explicit permission.
- Define cold-cache lab profile, device/browser, network and CPU settings, sample count, median and range, exact initial request window and compression units before enforcing budgets. Use decimal KB consistently or explicitly label KiB. Separate transferred bytes from raw build bytes. Add TTFB ≤800 ms to proposed budgets. Field LCP/INP/CLS use 75th percentile when sufficient data exists; lab results are not field compliance. Lighthouse is not WCAG certification.
- Contrast tests use applicable WCAG thresholds, not blanket 4.5:1 for all UI. 44px is a design goal. A simulated context-loss event is not equivalent to actual GPU loss; use supported context-loss testing where available. Count active contexts separately from cumulative creations.
- No critical reachable production vulnerability or unresolved release-blocking security risk; assess build/CI advisories too. Public EmailJS configuration is not a secret; environment variables bundled into client JS do not hide it. Verify remote abuse controls or choose an approved safe alternative before enabling contact. CSP reporting must be privacy-reviewed.

### Phase execution contract

Phase 00 must verify all six historical documents and this draft in the actual implementation worktree, establish the authorized branch and deployment source, capture a reproducible baseline, and record approvals. Do not commit, push or merge without authorization. Add the minimal reproducible failure regression test before or alongside Phase 01 fixes; Phase 02 expands the harness. Begin basic CI as early as practical after approval, rather than waiting until Phase 13. Collect content evidence early, before final design. Graphics and performance phases may iterate; remeasure after the redesign.

For **every phase**, before execution, the phase prompt must specify approved scope, prerequisites, deliverables, prohibited changes, related issue/requirement IDs, risks, exact available commands, tests, measurable exit criteria and rollback. Missing fields in the abbreviated roadmap above are not authorization to improvise. Default prohibited actions: unrelated refactors, unapproved dependencies, destructive Git operations, publishing personal data, production configuration changes, deployment and real contact submissions. Default deliverables: scoped diff, tests, measurements, completion report and remaining risks. Default rollback: preserve pre-phase revision and revert only the phase's authorized changes, including lockfile/config where relevant; never discard unrelated work. Phase 15 additionally requires verified host rollback.

### Approval status and immediate next action

All proposed targets and architectural/design decisions remain pending. Owner should review this draft and authorize Phase 00 only; later phases require their own scoped approval. The agent reported all six documents in the main repository but absent in its worktree. This remains a blocker until synchronized. The reviewer inspected the supplied report, not the actual repository, hosting dashboards or six underlying files independently. No implementation or deployment was performed.
