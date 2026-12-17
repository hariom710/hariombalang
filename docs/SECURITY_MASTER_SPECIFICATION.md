# Security Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## Reported baseline

Historical baseline at `a7af6ff`: 42 findings (2 critical, 22 high, 17 moderate, 1 low). Phase 04A fresh baseline at `4ba1e42`: 45 findings (4 critical, 22 high, 18 moderate, 1 low), 85 unique advisories, 13 production-tree findings. After compatible remediation: 23 findings (2 critical, 2 high, 17 moderate, 2 low), 29 unique advisories, 3 production-tree findings with no critical. 57 advisories resolved; 1 newly applicable Windows-only Vite dev-server advisory documented. Remaining critical/high (vitest, tinypool, vite, react-router) require semver-major upgrades assigned to Phase 05. Command success is **not** security acceptance; the gate remains `PARTIAL`. Exact advisory IDs and dependency paths are available in audit JSON output; regenerate before remediation. No repository CSP/header configuration reported; deployed headers unverified. EmailJS public identifiers are not secrets; configuration drift reported in Phase 04A. Phase 04B resolved that drift with VITE_ env overrides and `.env.example`, added in-flight/validation/error-handling controls, and found no genuine secret in tracked source, history or configuration. Provider-side domain, rate-limit, template and monitoring settings remain unverified and require owner dashboard action. Phase 05E upgraded React/React DOM 18.2.0 to 18.3.1 as a transition release; the advisory baseline is unchanged at 13 moderate findings (0 critical/high, 1 production moderate). React 19 was deliberately not installed. Phase 05D upgraded react-router-dom 6.30.6 to 7.18.7, resolving the four remaining router advisories (GHSA-wrjc-x8rr-h8h6, GHSA-337j-9hxr-rhxg, GHSA-7m2v-44vx-v55w, GHSA-x8j4-g9rr-8j87). Audit is now 13 findings (0 critical, 0 high, 13 moderate); production tree 1 moderate. No framework mode or new routes were introduced. OD-13 (AGENTS.md v1.5) authorizes compatible major-version dependency upgrades when functionality, animations, assets and visual quality are preserved. Phase 05B+05C executed the coordinated Vitest/Vite migration: vitest 5.1.2, vite 8.4.4, plugin-react 6.3.1, jsdom 28.1.0 and Testing Library 16/10/8. Vitest, tinypool and Vite advisories are resolved; audit went from 23 to 15 findings with 0 criticals. Production still has 1 high (react-router, Phase 05D). Phase 05A mapped each remaining advisory to a minimum patched version and migration group without changing dependencies: vitest 5.1.2, vite 8.4.4, react-router-dom 7.18.7, and a graphics-stack decision (drei 9.100.x with three 0.155, or three >=0.159). Timeline v4 removes the risky postinstall. No upgrade was executed and no runtime compatibility is claimed. Phase 04D reconciled the Phase 04 baseline: 23 findings (2 critical, 2 high) unchanged, all npm sources from the public registry, 548 verified signatures, clean `npm ci`, byte-identical builds, an SPDX fallback SBOM, and 16 registered residual risks. Four critical/high advisories and a three/gainmap-js peer mismatch remain deferred to Phase 05. Phase 04C added a verified least-privilege local CSP, opener isolation on all programmatic external navigation, and hosting-independent security-header specifications. CSP `wasm-unsafe-eval` and style `unsafe-inline` are documented compatibility exceptions. Production header deployment remains unverified because no hosting platform exists. External-link destinations were preserved and isolation verified.

## Remediation workflow

1. Capture `npm audit --json`, production-only audit, dependency tree and lockfile; distinguish runtime exposure from development tooling.
2. Record advisory, affected range, dependency path, exploitability, fix version and residual risk. Prioritize exploitable critical/high findings.
3. Upgrade compatible groups incrementally; never blindly run forced audit fixes. Verify React/Three/R3F peer compatibility, build, lint and animation suite.
4. Inspect tracked files and built bundles for genuine credentials without printing secrets. Vite public variables are not secret storage. Preserve EmailJS behavior with mocked submissions.
5. Validate form input, duplicate submission handling and provider-side abuse controls; do not claim client validation prevents abuse. Review external links for noopener and safe URL handling.
6. Evaluate CSP in report-only mode in authorized environment; inventory fonts, images, WebGL assets, workers, EmailJS endpoints and inline scripts. Avoid blanket unsafe allowances; verify graphics and form compatibility. Evaluate referrer policy, MIME sniffing and framing restrictions.
7. Use least-privilege CI permissions, pinned trusted actions and lockfile-based installs. Never expose production secrets to untrusted builds.

## Acceptance and rollback

Re-run audit and record before/after advisory IDs, build and regression results. Aim for zero critical/high vulnerabilities where compatible; document exceptions and mitigations, never hide them. Restore prior compatible lockfile/config through scoped changes if regression occurs. Production headers or hosting changes require approval.

## Tracking

FE-I-07, FE-I-13, FE-I-21 and external-link review; Phase 04/05/18. No security remediation executed in this package.

Phase 05F-B active results: `npm audit --json` 7 moderate / 0 high / 0 critical; production audit 0 findings;
CycloneDX SBOM 474 components; browser-security tests T068–T075 pass under report-only and enforced CSP against
the integrated build. Seven development advisories remain for Phase 05H/05I; no claim of complete security.
