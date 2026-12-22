# Phase 00 — Owner Decision Register

All 25 owner decisions (OD-001 through OD-025) as documented from `docs/MASTER_PROJECT_REQUIREMENTS.md` (Part L).

**Status:** All decisions documented but NONE explicitly approved. Implementation cannot begin until owner approvals are recorded.

---

## OD-001: Primary identity
- **Current:** Software Engineer / backend / full-stack / ML
- **Proposed:** Software Engineer — backend, full-stack, applied ML
- **Severity:** Low
- **Issue:** Inconsistent metadata
- **Affected phases:** 00, 09, 10
- **Blocks next phase:** No
- **Consequences of postponement:** Conflicting identity metadata persists through recruitment cycle

## OD-002: Target roles
- **Current:** SDE/backend/ML/full-stack
- **Proposed:** SDE + backend/ML
- **Severity:** Low
- **Issue:** Weak conversion
- **Affected phases:** 00, 09
- **Blocks next phase:** No
- **Consequences of postponement:** Suboptimal careers-page content

## OD-003: Visual direction
- **Current:** Minimal/editorial/engineering/3D/research
- **Proposed:** Evidence-first engineering
- **Severity:** Medium
- **Issue:** UI rework required if direction changes
- **Affected phases:** 07 (Graphics/resources) — blocks Phase 01 start
- **Blocks next phase:** **YES** — Phase 07 cannot commence without OD-003 approval
- **Consequences of postponement:** Graphics and rendering cannot be validated against a visual direction

## OD-004: Rendering architecture
- **Current:** A/B/C/D (prerender vs SPA vs incremental vs other)
- **Proposed:** B prerender; fallback A
- **Severity:** Medium
- **Issue:** SEO fragility if wrong architecture selected
- **Affected phases:** 05 (Rendering architecture) — blocks Phase 01 start
- **Blocks next phase:** **YES** — Phase 05 cannot commence without OD-004 approval
- **Consequences of postponement:** Build-time prerendering vs incremental SPA choice remains unresolved

## OD-005: Graphics retention
- **Current:** Retain/optimize/static/remove
- **Proposed:** One optional scene; static rest
- **Severity:** Medium
- **Issue:** Wasted budget if optional graphics retained unnecessarily
- **Affected phases:** 07 (Graphics/resources) — critical for REL-01 reproduction
- **Blocks next phase:** **YES** — Phase 01 (REL-01) cannot commence without OD-005 approval
- **Consequences of postponement:** Critical reliability defect REL-01 (blank page when 3D fails) cannot be properly tested; website may show blank screen on WebGL-unavailable systems

## OD-006: Project pages
- **Current:** In-page vs dedicated
- **Proposed:** Two dedicated case studies
- **Severity:** Medium
- **Issue:** Poor discoverability if format wrong
- **Affected phases:** 06 (Loading/latency), 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Project-page format unresolved but does not block core phases

## OD-007: Résumé access
- **Current:** Drive/public PDF/HTML
- **Proposed:** Public privacy-reviewed PDF
- **Severity:** Low
- **Issue:** Recruiter blocked by Google Drive sign-in
- **Affected phases:** 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Résumé remains inaccessible behind sign-in; job applicants cannot easily view credentials

## OD-008–013: Content fields (9 discrepancies)
- **Current:** Confirm each of 9 discrepancies
- **Proposed:** Owner authoritative values
- **Severity:** Low
- **Issue:** Credibility risk if inaccurate
- **Affected phases:** 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** 9 content discrepancies unresolved; may affect case-study population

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
- **Issue:** Overclaim risk
- **Affected phases:** 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Patent claims unverified on portfolio

## OD-015: Project metrics
- **Current:** Publish R² etc.
- **Proposed:** Evidence only
- **Severity:** Medium
- **Issue:** Unsupported claims if published without evidence
- **Affected phases:** 06 (Loading/latency), 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Project metrics remain unpublished or unverified

## OD-016: Workforce project
- **Current:** Include/exclude
- **Proposed:** Include only with evidence
- **Severity:** Medium
- **Issue:** Missing project if inclusion criteria unclear
- **Affected phases:** 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Workforce projects may be included without proper evidence

## OD-017: Credentials publish
- **Current:** Publish IDs or not
- **Proposed:** Specific URLs where public
- **Severity:** Low
- **Issue:** Privacy risk if IDs published broadly
- **Affected phases:** 10 (Content/case studies)
- **Blocks next phase:** No
- **Consequences of postponement:** Credential privacy status unresolved

## OD-018: Hosting
- **Current:** Netlify/GitHub Pages
- **Proposed:** Netlify
- **Severity:** Low
- **Issue:** Config drift between authorized and actual deployment
- **Affected phases:** 13 (Hosting/CI/CD) — blocks Phase 13
- **Blocks next phase:** **YES** — Phase 13 cannot commence without OD-018 approval
- **Consequences of postponement:** Netlify configuration may drift further; automated deployment triggers may malfunction

## OD-019: Domain
- **Current:** Subdomain/custom
- **Proposed:** Decide later; subdomain acceptable
- **Severity:** Medium
- **Issue:** Canonical URL uncertainty for SEO
- **Affected phases:** 12 (SEO/discoverability) — blocks metadata/canonical setup
- **Blocks next phase:** **YES** — SEO Phase 12 cannot commence without OD-019 approval
- **Consequences of postponement:** Canonical URL, OG tags, JSON-LD, robots/sitemap all pending resolution

## OD-020: Contact service
- **Current:** EmailJS/alternative
- **Proposed:** EmailJS after verification
- **Severity:** Low
- **Issue:** Abuse risk if enabled prematurely
- **Affected phases:** 03 (Security/dependencies), 11 (Accessibility/contact reliability)
- **Blocks next phase:** No
- **Consequences of postponement:** Contact form may remain unconfigured; local SMTP alternative may be needed

## OD-021: Analytics/monitoring
- **Current:** None/uptime/RUM
- **Proposed:** None + uptime only
- **Severity:** Low
- **Issue:** Privacy if analytics enabled without consent
- **Affected phases:** 13 (Hosting/CI/CD)
- **Blocks next phase:** No
- **Consequences of postponement:** No RUM data collected; uptime monitoring only (if configured)

## OD-022: Dependency scope
- **Current:** Patch-only vs broad
- **Proposed:** Patch-first staged
- **Severity:** Medium
- **Issue:** Regressions if broad upgrades introduced prematurely
- **Affected phases:** 03 (Security/dependencies) — blocks Phase 03
- **Blocks next phase:** **YES** — Phase 03 (Security/dependencies) cannot commence without OD-022 approval
- **Consequences of postponement:** Dependency upgrades uncertain; critical vulnerabilities may remain unpatched or unnecessary broad upgrades may introduce regressions

## OD-023: Testing tools
- **Current:** node:test/Vitest/Playwright
- **Proposed:** node:test + Playwright
- **Severity:** Medium
- **Issue:** No coverage if tooling insufficient
- **Affected phases:** 02 (Testing foundation) — blocks Phase 02
- **Blocks next phase:** **YES** — Phase 02 (Testing foundation) cannot commence without OD-023 approval
- **Consequences of postponement:** No automated test harness established; release confidence relies on manual verification only

## OD-024: Docs tracking
- **Current:** Commit/revision sync
- **Proposed:** Commit + worktree sync
- **Severity:** Low
- **Issue:** Agents miss requirements if docs not tracked
- **Affected phases:** 00 (Project preparation) — already resolved in this Phase 00
- **Blocks next phase:** Yes (for future phase documentation sync)
- **Consequences of postponement:** Documentation-worktree gap re-emerges; subsequent agents cannot access complete documentation

## OD-025: Deployment approval
- **Current:** Auto/manual
- **Proposed:** Explicit owner approval
- **Severity:** Low
- **Issue:** Unauthorized release if auto-deploy permitted
- **Affected phases:** 15 (Controlled release) — blocks Phase 01 start
- **Blocks next phase:** **YES** — Phase 01 cannot start without OD-025 approval
- **Consequences of postponement:** Production deployment may occur without explicit owner sign-off; release traceability lost

---

## Approval Priority Order

**Immediate approval required (before Phase 01 can begin):**
1. OD-005 (Graphics retention) — controls REL-01 reproduction
2. OD-019 (Domain) — controls SEO and canonical URL
3. OD-018 (Hosting) — controls deployment configuration
4. OD-025 (Deployment approval) — explicit approval required before Phase 01 start
5. OD-004 (Rendering architecture) — controls build strategy
6. OD-003 (Visual direction) — controls graphics and rendering direction
7. OD-022 (Dependency scope) — controls security patching
8. OD-023 (Testing tools) — controls test foundation

**Can await later phases:**
- OD-001 through OD-002, OD-006 through OD-017, OD-020 through OD-021

---

**All 25 decisions documented.** None explicitly approved. Implementation Phase 01 blocked until owner approvals recorded.