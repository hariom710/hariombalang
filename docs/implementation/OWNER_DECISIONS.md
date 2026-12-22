# Phase 00 — Owner Decision Register (Conditional Approval Matrix)

**Purpose:** Document all 25 owner decisions (OD-001 through OD-025) with critical distinction:
Phase 01 reliability fixes do NOT require final decisions about visual design, color palette,
typography, production domain, production hosting configuration, final professional content,
or production deployment.

**Status:** All 25 decisions documented. Conditional approvals specified. Implementation
can proceed with existing graphics and content preserved.

---

## OD-001: Primary identity
- **Current:** Software Engineer / backend / full-stack / ML
- **Proposed:** Software Engineer — backend, full-stack, applied ML
- **Severity:** Low
- **Affected phases:** 00, 09, 10
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — identity metadata does not affect reliability fixes
- **Status:** Proposed (pending owner sign-off)

## OD-002: Target roles
- **Current:** SDE/backend/ML/full-stack
- **Proposed:** SDE + backend/ML
- **Severity:** Low
- **Affected phases:** 00, 09
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — careers page content not relevant to REL-01
- **Status:** Proposed

## OD-003: Visual direction
- **Current:** Minimal/editorial/engineering/3D/research
- **Proposed:** Evidence-first engineering dark-space identity (documented in `DESIGN.md`)
- **Severity:** Medium
- **Affected phases:** 08 (Design system), 09 (UI/UX)
- **Blocks Phase 01:** **No (conditional)** — Existing graphics and professional content preserved. Visual tokens, contrast upgrades (`#6D28D9` AAA accent), and reusable UI primitives formalized in Phase 08 under `OD-005` Preserve-All-Motion mandate.
- **Phase 08 impact:** Complete — `DESIGN.md`, `src/styles/tokens.css`, `tailwind.config.js`, and `src/components/ui/*` implemented and verified (`0` axe `color-contrast` violations).
- **Status:** Established in Phase 08 (open to owner visual refinements in Phase 09)

## OD-004: Rendering architecture
- **Current:** A/B/C/D (prerender vs SPA vs incremental vs other)
- **Proposed:** B prerender; fallback A
- **Severity:** Medium
- **Affected phases:** 05 (Rendering architecture)
- **Blocks Phase 01:** **No (conditional)** — Existing build strategy (vite build prerender fallback) preserved during Phase 01. Architecture migration evaluates later.
- **Phase 01 impact:** None — `vite build` uses same strategy; no router or architecture changes
- **Status:** Proposed

## OD-005: Graphics & Motion Retention (Mandatory Owner Directive)
- **Current:** Approved — **Preserve All Motion**
- **Directive:** Do **not** remove, reduce, disable, simplify, or slow down existing animations, motion effects, 3D interactions, or visual effects for performance optimization, reliability improvements, or UI/UX modernization. Preserve original animation speed, smoothness, behavior, and interactivity under normal browsing conditions; optimize underlying loading, GPU utilization, rendering efficiency, and memory management cleanly; respect explicit user accessibility motion preferences (`prefers-reduced-motion: reduce`) without reducing default animation experience. Any intentional motion modification requires separate explicit owner approval.
- **Supersedes:** Earlier investigation proposals (`DOC-03 §6`, `DOC-06`, `ADR-002` draft) to replace `BallCanvas`, `EarthCanvas`, `StarsCanvas`, `Tilt`, or `Typewriter` with static visuals for performance reasons.
- **Affected phases:** All phases (`01–15`), specifically Phase 07 (Graphics/GPU) and Phase 09 (UI/UX).
- **Status:** **Approved by owner (2026-12-14) — Permanent Requirement**

## OD-006: Project pages
- **Current:** In-page vs dedicated
- **Proposed:** Two dedicated case studies
- **Severity:** Medium
- **Affected phases:** 06 (Loading/latency), 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — project page format not relevant to REL-01
- **Status:** Proposed

## OD-007: Résumé
- **Current:** Drive/public PDF/HTML
- **Proposed:** Public privacy-reviewed PDF
- **Severity:** Low
- **Affected phases:** 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — résumé access not relevant to reliability fixes
- **Status:** Proposed

## OD-008–013: Content fields (9 discrepancies)
- **Current:** Confirm each of 9 discrepancies
- **Proposed:** Owner authoritative values
- **Severity:** Low
- **Affected phases:** 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — content discrepancies not relevant to REL-01
- **Status:** Proposed

**Expanded OD-008:** CGPA class score data (if applicable)
**Expanded OD-009:** HSC (Higher Secondary Certificate) data
**Expanded OD-010:** SSC (Secondary School Certificate) data
**Expanded OD-011:** B.Tech degree classifications
**Expanded OD-012:** Capgemini project experience dates
**Expanded OD-013:** Crypto stack holdings/proficiency (if applicable)

## OD-014: Patent status
- **Current:** Filed/published/granted
- **Proposed:** Verify official record
- **Severity:** Low
- **Affected phases:** 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — patent claims not relevant to REL-01
- **Status:** Proposed

## OD-015: Project metrics
- **Current:** Publish R² etc.
- **Proposed:** Evidence only
- **Severity:** Medium
- **Affected phases:** 06 (Loading/latency), 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — project metrics not relevant to reliability fixes
- **Status:** Proposed

## OD-016: Workforce project
- **Current:** Include/exclude
- **Proposed:** Include only with evidence
- **Severity:** Medium
- **Affected phases:** 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — workforce projects not relevant to REL-01
- **Status:** Proposed

## OD-017: Credentials publish
- **Current:** Publish IDs or not
- **Proposed:** Specific URLs where public
- **Severity:** Low
- **Affected phases:** 10 (Content/case studies)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — credential privacy not relevant to REL-01
- **Status:** Proposed

## OD-018: Hosting
- **Current:** Netlify/GitHub Pages
- **Proposed:** Netlify
- **Severity:** Low
- **Affected phases:** 13 (Hosting/CI/CD)
- **Blocks Phase 01:** **No (local fixes only)** — Production deployment approval (OD-025) required before deployment, not before local code fixes. Phase 01 reliability fixes can be made and tested locally without production hosting configuration.
- **Phase 01 impact:** None — local `npm run build` and Playwright testing do not require Netlify config
- **Status:** Proposed

## OD-019: Domain
- **Current:** Subdomain/custom
- **Proposed:** Decide later; subdomain acceptable
- **Severity:** Medium
- **Affected phases:** 12 (SEO/discoverability)
- **Blocks Phase 01:** **No (local fixes only)** — Canonical URL can use temporary subdomain for testing; production domain decision defers to Phase 12. Phase 01 can use temporary localhost domain for regression testing.
- **Phase 01 impact:** None — `http://localhost:4173` used for browser baseline; no production domain dependency
- **Status:** Proposed

## OD-020: Contact service
- **Current:** EmailJS/alternative
- **Proposed:** EmailJS after verification
- **Severity:** Low
- **Affected phases:** 03 (Security/dependencies), 11 (Accessibility/contact reliability)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — contact form not activated during Phase 01; local instrumentation only
- **Status:** Proposed

## OD-021: Analytics/monitoring
- **Current:** None/uptime/RUM
- **Proposed:** None + uptime only
- **Severity:** Low
- **Affected phases:** 13 (Hosting/CI/CD)
- **Blocks Phase 01:** No
- **Phase 01 impact:** None — no analytics during Phase 01 local testing
- **Status:** Proposed

## OD-022: Dependency scope
- **Current:** Patch-only vs broad
- **Proposed:** Patch-first staged (necessary security updates authorized for Phase 03)
- **Severity:** Medium
- **Affected phases:** 03 (Security/dependencies)
- **Blocks Phase 01/02:** **No** — Owner explicitly prohibited unnecessary dependency upgrades in Phase 02B (fixing Suspense import directly rather than modifying Framer Motion/dependencies) and pre-authorized necessary security updates during Phase 03.
- **Phase 02B impact:** None — no dependency upgrades performed in Phase 02B
- **Status:** Authorized for Phase 03 security updates; deferred out of Phase 02B

## OD-023: Testing tools
- **Current:** node:test/Vitest/Playwright
- **Proposed:** Vitest + jsdom + React Testing Library + Playwright + @axe-core/playwright
- **Severity:** Medium
- **Affected phases:** 02 (Testing foundation), 02C (Ordinary CI workflows)
- **Blocks Phase 01/02:** **No** — Owner explicitly authorized Playwright, Vitest, jsdom, React Testing Library, axe accessibility testing, non-production previews, meaningful Git commits, GitHub pushes to `portfolio-modernization`, and ordinary CI workflows.
- **Phase 02B impact:** Unblocked and executed against authoritative test suites
- **Status:** Approved by owner (Phase 02A/02B authorization)

## OD-024: Docs tracking
- **Current:** Commit/revision sync
- **Proposed:** Commit + worktree sync
- **Severity:** Low
- **Affected phases:** 00 (Project preparation)
- **Blocks Phase 01:** No (already resolved in Phase 00)
- **Phase 01 impact:** None — documentation sync already complete
- **Status:** Approved (Phase 00 resolved)

## OD-025: Deployment approval
- **Current:** Auto/manual
- **Proposed:** Explicit owner approval for production deployment and merges into `main`; `portfolio-modernization` branch commits/pushes and non-production previews pre-authorized
- **Severity:** Low
- **Affected phases:** 02B–15 (Branch sync authorized; Phase 15 controlled production release gated)
- **Blocks Phase 01/02:** **No (branch commits/pushes & previews authorized)** — Production deployment and production-triggering merges into `main` require separate explicit owner approval.
- **Phase 02B impact:** Commits and pushes to `portfolio-modernization` authorized; no merge to `main`, force-push, or production deployment permitted
- **Status:** Approved (production release remains explicitly gated)

---

## Approval Priority Matrix (Reconciled for Phase 02B / 02C)

| Priority | Decision | Status / Authorization | Next Gate |
|---|---|---|---|
| **Approved** | OD-005 (Graphics & motion) | **Permanent Mandate:** Preserve all animations, 3D scenes (`Computers`, `Ball`s, `Earth`, `Stars`), `Tilt`, `Typewriter`, Framer Motion & CSS motion; optimize GPU/loading underneath | Enforce across Phases 07–15 |
| **Authorized** | OD-022 (Dependency scope) | Security updates pre-authorized for Phase 03; untouched in Phase 02B | Phase 03 execution |
| **Authorized** | OD-023 (Testing tools) | Vitest, jsdom, RTL, Playwright, axe, non-prod previews, `portfolio-modernization` pushes, ordinary CI workflows authorized | Phase 02C CI workflows |
| **Gated** | OD-025 (Deployment approval) | Commits/pushes to `portfolio-modernization` authorized; merges to `main`, force-pushes, and production deployment prohibited without explicit approval | Phase 15 release |
| **Conditional** | OD-003 (Visual direction) | Existing visual direction preserved until Phase 08 | Phase 08 design system |
| **Validated** | OD-004 (Rendering architecture) | Option B (`vite build` + build-time SSR prerender + `hydrateRoot`) validated in Phase 05 (`AT-058` pass) | Maintain through release |
| **Conditional** | OD-018 (Hosting) | Non-production previews only; no prod deploy | Phase 13 hosting |
| **Conditional** | OD-019 (Domain) | Local `127.0.0.1:4174` preview for tests | Phase 12/15 canonical domain |
| **Deferred** | OD-001–002, OD-006–017, OD-020–021 | Deferred to Phases 09–12 content/accessibility/contact phases | Phases 09–12 |
| **Approved** | OD-024 (Docs tracking) | Approved in Phase 00 | Ongoing |

**Summary:**
- Owner authorizations from the OpenCode-to-Antigravity handover and Phase 02B prompt unblock meaningful commits, pushes to `portfolio-modernization`, ordinary CI workflows (Phase 02C), non-production previews, Vitest/jsdom/RTL/Playwright/axe execution, and necessary Phase 03 security updates.
- Permanent Owner Directive (`OD-005`, 2026-12-14): All existing animations, 3D scenes, `Tilt`, `Typewriter`, Framer Motion, and visual effects must be preserved at original speed/smoothness/interactivity under normal browsing; earlier static-replacement proposals are superseded. Any intentional motion modification requires separate explicit owner approval.
- Production deployment, merges into `main`, force-pushes, and real contact submissions remain strictly prohibited without separate explicit approval.

---

## Owner Constraints (confirmed 2026-12-15)

- **OD-026: Color palette frozen.** The current purple accent (`#6D28D9`, hover `#5B21B6`) and dark-space palette must remain unchanged until the owner explicitly approves a new palette. Plain backgrounds are acceptable. No palette changes in Phase 09 or later without that approval.
- **OD-027: No new animated star sections.** Do not introduce animated stars into additional sections without explicit owner approval. Existing `StarsCanvas` (Phase 07) is preserved under OD-005.
- **OD-028: Distinctive professional identity.** Final design must be a distinctive, professionally crafted identity — not a generic AI-generated appearance. Evidence-first engineering direction documented in `DESIGN.md` (OD-003) stands.
- **OD-005 (reaffirmed):** All existing animations, 3D scenes, `Tilt`, `Typewriter`, Framer Motion and CSS motion preserved at original speed/smoothness under normal browsing; offscreen pausing is acceptable only with zero visible degradation and correct resumption (verified this session by `tests/e2e/earth-animation.spec.ts`).