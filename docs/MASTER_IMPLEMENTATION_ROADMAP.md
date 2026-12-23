# Master Implementation Roadmap

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

**Status:** Active implementation roadmap after Phase 01B (OD-04). The historical roadmap is preserved at `docs/Reports/06_FINAL_IMPLEMENTATION_ROADMAP.md`.

**Phase definitions:** Phase 01A completed 2026-12-15 (read-only documentation audit; contradiction register C-01–C-19; historical hash verification). Phase 01B is documentation reconciliation and governance finalization. Explicit execution order: `00 → 01A → 01B → 00B → 02 → 03–20`. Phase 00B remains pending/BLOCKED until a demonstrated execution path exists. Phase 20 production release requires explicit owner approval.

**Phase 01B outcome:** documentation reconciliation complete; no source implementation started.

**Owner-approved roadmap revision (OD-21, Phase 12E-A):** Revised execution sequence: `12C (complete) → 12E-A (architecture audit + performance baseline) → 12E-B (About/Education separation) → 12E-C (cards, sections, data, contact logic separation) → 12E-D (folder restructuring + imports) → 12E-E (architecture/animation/performance verification) → 12D (comprehensive responsive verification of final architecture) → 13 (animation preservation/optimization) → 14–20 (existing approved roadmap)`. Phase 12D is deferred, not cancelled; no existing roadmap requirements are removed. Permanent requirement: no loading-performance regression from refactoring (OD-21).

**Phase 02D / Git authorization (OD-10):** reviewed commits and normal fast-forward pushes to GitHub `main` are authorized at the end of verified implementation phases. Pushes require origin/branch/remote verification and a completed Netlify deployment-trigger safety check; unverified trigger status blocks the push while retaining the local commit. No force push, branch creation, destructive Git operation, unrelated change, deployment or hosting change is authorized.

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## Execution gates

Every phase requires explicit scope, clean or understood Git state, baseline evidence, targeted tests, preservation review, diff review and a report. Do not start the next phase automatically. Roll back only authorized changes; never discard unrelated work. Phase 00B is investigation only. Security fixes may be prioritized when risk warrants, but establish regression coverage first wherever practical.

| Overall phase | FE mapping | Work and deliverable | Exit gate |
|---|---|---|---|
| 00 | FE-00 | Discovery and inventory | Reported baseline documented |
| 00B | FE-01 | Responsive runtime investigation | Viewport evidence and mobile feasibility |
| 01 | FE-02 | Reconcile requirements, decisions and agent rules | Conflicts resolved or explicitly blocked |
| 02A | FE-03 | Testing infrastructure + representative smoke tests | Harness installed; 4 unit/component + 3 browser smoke tests pass |
| 02B | FE-03 | Functional, responsive and interaction coverage | Remaining functional/R cases implemented |
| 02C | FE-03 | Animation and WebGL regression coverage | Assertion-level A01–A31 + context instrumentation |
| 02D | FE-03 | Visual, accessibility and performance baseline coverage | Baselines recorded; OD-10 commit/push after verification |
| 03A | FE-04 | Responsive layout and navigation: FE-I-27/28/29/30 | Defect regression tests pass normally |
| 03B | FE-04 | Geometry and texture correctness: FE-I-01/02 (COMPLETE) | Verified fixes; 0 NaN errors, 0 texture warnings |
| 03C | FE-04/07 | Graphics recovery and renderer reliability: FE-I-03/18 (COMPLETE WITH LIMITATIONS; FE-I-18 rendering recovery deferred to Phase 07) | Listener ownership verified; full rendering recovery BLOCKED |
| 03D | FE-04/16 | Reduced motion, critical accessibility and remaining functional defects (COMPLETE; SC 2.2.2 continuous motion needs owner decision) | FE-I-08/23/24/31/32 closed; FE-I-18 expected failure retained |
| 03E | FE-04/13 | Animation-preservation corrective phase REOPENED: owner-browser root causes are stale cached bundle and explicit OS reduced-motion preference | Owner-browser evidence and T062 added; acceptance requires owner visual confirmation |
| 04A | FE-05 partial | Security audit and compatible remediation (COMPLETE WITH LIMITATIONS; majors deferred to Phase 05) | 45 -> 23 findings; 57 advisories resolved; no production criticals |
| 04B | FE-04/05 | Contact form security, EmailJS and secrets (COMPLETE WITH LIMITATIONS; provider dashboard actions pending owner) | No genuine secret; 1 request per valid submit; accessible feedback; mocked tests only |
| 04C | FE-05 | Browser security, CSP and external-link isolation (COMPLETE WITH LIMITATIONS; hosting header integration pending) | CSP locally report-only and enforced; opener isolation fixed; animations verified under policy |
| 04D | FE-05/18 | Supply-chain verification and Phase 04 closure (COMPLETE WITH LIMITATIONS; migration/hosting actions remain) | 23 findings reconciled; 548 signatures verified; clean install and identical builds; 16 risks registered |
| 05A | FE-05 | Technology research, compatibility and migration planning (COMPLETE WITH LIMITATIONS; owner approval needed for targets) | 30-package inventory, patched candidates, coordinated migration groups |
| 05B+05C | FE-05 | Coordinated Vitest/Vite/build migration (COMPLETE; OD-13 authorizes compatible majors) | 23 -> 15 findings, 0 criticals; 113 tests pass; animations and CSP verified |
| 05D | FE-05 | React Router modernization (COMPLETE; production high advisories resolved) | react-router-dom 7.18.7; 15 -> 13 findings, 0 high/critical; navigation and animation parity verified |
| 05E | FE-05 | React 18.3 transition and React 19 readiness (COMPLETE; no React 19 installed) | 18.3.1 upgrade, 0 dev warnings, 113 tests pass, 05F-A PoC plan ready |
| 05F-05I | FE-05 | Coordinated graphics, animation libraries, remaining tools and verification | Build, security reassessment and full animation parity |
| 06 | FE-06 | React architecture and lifecycle | Component and lifecycle tests |
| 07 | FE-07 | Shared rendering research, PoC, conditional migration | Visual and interaction parity or retain original |
| 08 | FE-08 | Optimized asset variants | Original hashes and visual QA |
| 09 | FE-09 | Loading and latency | Comparable performance improvement |
| 10 | FE-10 | Premium dark tokens and components | Design review, contrast and motion preservation |
| 11 | FE-11 | Section-by-section redesign | All sections and content retained |
| 12 | FE-12 | Fluid layouts and live resizing | Responsive matrix passes |
| 13 | FE-13 | Motion efficiency and preservation | A01–A31 verified |
| 14 | FE-14 | Professional content | Verified claims only |
| 15 | FE-15 | Justified optional features | Feature-specific approval and tests |
| 16 | FE-16 | Accessibility | Automated and manual evidence |
| 17 | FE-17 | SEO and discoverability | Metadata and crawl checks |
| 18 | FE-18 support | CI quality gates, deployment protection | No automatic production release |
| 19 | FE-18 | Final regression and stability certification | All mandatory gates pass |
| 20 | Outside FE | Authorized release and rollback readiness | Explicit approval and smoke checks |

## SECTION 39 — Frontend implementation roadmap

Frontend phase IDs (FE-xx) are a **sub-plan** and do not replace overall phase numbering. Reconciled crosswalk: FE-00→00; FE-01→00B (pending/BLOCKED); FE-02→01A/01B governance and reconciliation; FE-03→02; FE-04→03; FE-05→04/05; FE-06→06; FE-07→07; FE-08→08; FE-09→09; FE-10→10; FE-11→11; FE-12→12; FE-13→13; FE-14→14; FE-15→15; FE-16→16; FE-17→17; FE-18→18/19 verification. Phase 20 release is outside FE and requires explicit owner approval.

| Phase | Objective & scope | Tasks & approach | Depends on | Files affected (expected) | Risks / preservation | Testing & acceptance | Completion evidence | Rollback | Complexity | Owner approval |
|---|---|---|---|---|---|---|---|---|---|---|
| **FE-00** Frontend discovery | Confirm source/component/animation/asset baseline | Read all source, 3D, animations, assets; record baseline | none | none (read-only) | incomplete inventory | inventory complete, source unchanged | baseline report | n/a | Low | none |
| **FE-01** Responsive investigation | Viewport testing, canvas resize, mobile restrictions | Chrome matrix, DevTools, snapshot overflow/canvas checks | FE-00 | none (investigation) | historical defects may differ | matrix results, defect list | test log | n/a | Medium | none |
| **FE-02** Requirements & governance | Finalize rules, decisions, acceptance | Resolve owner questions, verify main-push deploy trigger | FE-00/01 | this doc revisions | requirement drift | sign-off checklist | approved spec v1.x | revert doc | Low | **yes** |
| **FE-03** Testing infrastructure | Unit/component/browser/visual/animation harness | Evaluate & install Vitest/RTL/Playwright/axe; create baselines | FE-02 | `package.json`, test config, tests | new deps | harness runs green | test reports | remove deps/config | Medium | **yes** |
| **FE-04** Critical defect fixes | Stars NaN, warnings, error boundaries, nav anchors, form, cleanup | Fix buffer length, isolate graphics, hash nav, inline form errors | FE-03 | `Stars.jsx`, canvas files, `Navbar`, `constants`, `Contact` | animation regressions | A01–A31 + defect tests | before/after traces | git revert | Medium | no (defects) |
| **FE-05** Dependency modernization | Compatible controlled upgrades | Audit, upgrade one group at a time, test | FE-04 | `package.json`, lockfile | API breaks | build + A01-A31 | audit diff | lockfile revert | Medium for incremental | Compatible upgrades authorized; risky major upgrades require owner approval |
| **FE-06** Architecture modernization | Hooks, utilities, boundaries | Add hooks, error boundaries, memoization by profiling | FE-05 | `src/hooks`, components | premature abstraction | unit + visual | code review | git revert | Medium | no |
| **FE-07** 3D rendering modernization | Shared renderer PoC, migration | PoC first; visual parity; controlled migration | FE-06 | canvas components, render utils | context/visual change | A25–A28 + perf | parity report | revert migration | High | **yes** |
| **FE-08** Asset optimization | Images/models/textures/icons/fonts | Add optimized variants, keep originals | FE-07 | `public`, `src/assets`, config | quality loss | visual diff + transfer | before/after | keep originals | Medium | no |
| **FE-09** Loading/latency | Code splitting, caching, progressive load | Dynamic imports, preload strategy | FE-08 | `vite.config.js`, components | hidden animations | perf tests | metrics report | revert chunks | Medium | no |
| **FE-10** Premium dark design system | Tokens, type, spacing, components | CSS vars + Tailwind theme; no theme switch | FE-09 | `index.css`, `tailwind.config.js` | visual identity drift | visual regression | screenshots | revert tokens | Medium | **yes** |
| **FE-11** Section redesign | Navbar→Footer per Sections 10–20 | Section-by-section refinements | FE-10 | all section components | animation/content loss | A01–A31 + visual | screenshots | revert section | High | **yes** |
| **FE-12** Responsive engineering | Fluid layouts & live transitions | Grid/flex/clamp, canvas resize | FE-11 | styles/components/canvas | overflow/regress | full matrix + resize | test log | revert CSS | High | no |
| **FE-13** Animation optimization/preservation | Continuity & frame consistency | Optimize without changing behavior | FE-12 | motion utils/canvas | timing change | A01–A31 audit | traces | revert | Medium | no |
| **FE-14** Content enhancement | Recruiter-focused verified content | Copy edits, project structure | FE-13 | `constants`, components | invented claims | content review | diff | revert | Low | **yes** for claims |
| **FE-15** Optional features | Evaluate/implement justified features | Per Section 34 | FE-14 | new components | perf/a11y cost | feature tests | acceptance | revert feature | Medium | **yes** |
| **FE-16** Accessibility | Keyboard/AT/contrast/reflow/reduced motion | A11y fixes | FE-15 | components/styles | default motion off | axe + manual | audit report | revert | Medium | no |
| **FE-17** Frontend SEO | Metadata/semantics/crawlability | Canonical, OG, robots/sitemap | FE-16 | `index.html`, `public` | wrong domain | SEO checks | audit | revert | Low | domain decision |
| **FE-18** Final verification | Full regression + stability | Functional/animation/responsive/visual/perf/a11y | all | none (verification) | incomplete evidence | 100% required tests | signed report | n/a | High | **deploy approval** |

---

## Dependencies and reporting

Use ISSUE_REGISTER, TEST_CASE_REGISTER and IMPLEMENTATION_PROGRESS for traceability. Consult specialist specifications for each phase. Record phase scope, files, test evidence, risks, unresolved decisions, and next action. No dates or completion percentages are guaranteed.

Phase 05F-B completed: verified React 19 / modern graphics candidate integrated into active `main`; 117 tests
pass on the active build; assets unchanged; documentation and evidence pushed. Phase 05G is now limited to
genuinely remaining animation-library work (Framer Motion, Timeline and Tilt migrations are complete).
Phases 05H/05I carry the lint backlog and remaining development advisories. No phase beyond 05F-B was started.

Phase 13A (animation inventory, runtime baseline, bottleneck profiling) is CONDITIONALLY COMPLETE as of
2026-12-22: executed profiling utility and validated 5+5 measured runs at source commit `7fc9951`
(`docs/Reports/Phase_13A_Evidence/baseline-measurements.json`, `baseline-validation.md`). All 31 families
and 13 balls preserved; no production changes. Phase 13B (AN-P01 typewriter investigation, AN-P03
Motion-scheduler investigation, contact form state isolation and corrected profiling methodology) is
CONDITIONALLY COMPLETE (`docs/Reports/PHASE_13B_COMPLETION_REPORT.md`, commit `b3b799d`). Phase 13C
(AN-P02 Three.js / WebGL / 3D rendering optimization) is CONDITIONALLY COMPLETE as of 2026-12-23:
rendering inventory, R3F scheduler map, CDP/WebGL diagnostics and eight candidate dispositions
recorded in `docs/Reports/PHASE_13C_COMPLETION_REPORT.md`; zero production rendering changes accepted
because remaining cost is inherent software-rasterizer workload and shared-renderer alternatives carry
unresolved parity risks. Phase 13D (lifecycle, memory, WebGL resources and isolated shared-renderer PoC) is CONDITIONALLY
COMPLETE as of 2026-12-23: lifecycle profiler, memory/trend/resource-ownership evidence, hardware GPU
diagnostics, drawing-buffer investigation, Comet unmount timer correction and PROMISING (unmerged)
shared-renderer PoC recorded in `docs/Reports/PHASE_13D_COMPLETION_REPORT.md`. Phase 13E (integrated
performance verification) NOT STARTED. Supplementary verification items remain carried forward.
