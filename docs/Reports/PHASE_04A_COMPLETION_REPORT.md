# Phase 04A Completion Report — Dependency Security Audit and Compatible Remediation

**Version:** 1.0
**Date:** 2026-12-16
**Baseline commit:** `4ba1e426030077ec3118e140ddd39f793640fe48`
**Result:** **COMPLETE WITH LIMITATIONS.** Compatible remediation reduced findings from 45 to 23 and removed all production-tree criticals. Four critical/high advisories require semver-major upgrades and are deferred to Phase 05.

---

## 1. Phase completion status

PASS for fresh audits, exposure classification, compatible remediation, reproducible-install check, full regression, build and lint. Security acceptance remains `PARTIAL`: 4 critical/high advisories are unresolved by design.

## 2. Starting and ending repository state

Starting: `main` / `4ba1e42`, remote same, clean tree, AGENTS.md v1.4, 84 tests / 83 normal / 1 expected. Ending: new local commit, remote synchronized after push, clean tree.

## 3. Created and modified files

Created: this report and 13 evidence files under `docs/Reports/Phase_04A_Evidence/`.
Modified: `package.json`, `package-lock.json`, `tests/e2e/graphics.spec.js`, and sections of Security, Issue, Test-case, Testing, Architecture, Roadmap and Progress documents. No source component, asset or config file changed.

## 4. Environment

Node `v22.21.1`; npm `11.11.0`; lockfile version 3; registry `https://registry.npmjs.org/` with no credentials exposed.

## 5. Fresh vulnerability baseline

`npm audit --json` at `4ba1e42`: 45 findings — 4 critical, 22 high, 18 moderate, 1 low; 45 affected packages; 85 unique GHSA advisories. The prior historical 42-finding baseline is not current. Nonzero audit exit codes were treated as findings, not command failures.

## 6. Production-only baseline

`npm audit --omit=dev --json`: 13 findings — 0 critical, 10 high, 3 moderate, 0 low; 16 unique advisories.

## 7. Advisory-level exposure analysis

Production browser bundle: router chain, drei → lodash.pick, three-stdlib → chevrotain, fflate (types-only copy). Build tooling: postcss, Vite dev server, Babel traverse. Test tooling: vitest/tinypool (critical), Rollup, tinypool helpers. Installation/lifecycle: cross-spawn on Windows. Full machine-readable matrix: `advisory-matrix-before.json` (88 advisory/path rows). Development-only findings were not treated as harmless; exposure and reachability are recorded per group.

## 8. Dependency versions changed

Direct: `@react-three/drei` 9.80.0 → 9.122.0; `react-router-dom` 6.14.2 → 6.30.6; `postcss` 8.4.27 → 8.5.35; `vite` 4.4.7 → 4.5.14.
Ten same-major transitive overrides: cross-spawn 7.1.2, @babel/traverse 7.29.20, brace-expansion 1.1.22, braces 3.0.3, browserslist 4.29.6, flatted 3.6.1, js-yaml 4.3.3, lodash 4.18.1, minimatch 3.1.5, picomatch 2.3.2.

## 9. Resolved advisory IDs

57 unique GHSA advisories resolved. Representative: lodash.pick `GHSA-p6mc-m468-83gw`, cross-spawn `GHSA-ghv9-86vm-4v8m`/`GHSA-3xgq-45jj-v275`/`GHSA-w3gc-668g-rf8f`, @babel/traverse `GHSA-67hx-6x53-jw92`, postcss `GHSA-6g55-p6wh-862q`/`GHSA-r28c-9q8g-f849`, and the Vite 4.x fs.deny series. Complete list in `advisory-diff.json`.

## 10. Before/after severity counts

Total 45 → 23: critical 4 → 2, high 22 → 2, moderate 18 → 17, low 1 → 2. Production tree 13 → 3: high 10 → 1, moderate 3 → 2, critical 0 → 0.

## 11. Remaining critical and high findings

`vitest` critical and `tinypool` critical (test runner only); `vite` high (Windows dev-server launch-editor/fs.deny); `react-router` high (production bundle, v7 API migration required). Each requires a semver-major upgrade and is assigned to Phase 05.

## 12. Remaining moderate and low findings

17 moderate and 2 low advisories remain in dev/build tooling and a `@types/three` nested `fflate@0.8.2` copy. They are documented in the final audit JSON; no unsupported override was added for the types-only copy.

## 13. Deferred major-upgrade requirements

Phase 05 must migrate `vitest` 0.34.6 → 5.1.2 (also resolves tinypool), `vite` 4.x → 8.4.4, and `react-router-dom` 6.x → 7.18.7 with router API changes. No major migration was attempted here.

## 14. Newly introduced vulnerabilities

None introduced by dependency changes. One advisory, `GHSA-93m4-6634-74q7` (Windows Vite dev-server fs.deny bypass), became applicable because the Vite patch moved 4.4.7 into the `>=4.5.3` vulnerable range. No new package was added to the dependency tree.

## 15. Peer and engine compatibility

drei 9.122.0 peers (react ^18, react-dom ^18, three >=0.137, fiber ^8) satisfied. react-router-dom 6.30.6 peers (react >=16.8) satisfied. Vite/postcss same-major updates; Node 22 satisfies vite engines. All overrides remain within installed major versions. No `--force`, `--legacy-peer-deps` or unsupported override used.

## 16. Lockfile integrity and reproducible installation

Lockfile version 3 preserved; `npm ci --dry-run` PASS (up to date, 3 s). Reviewed resolved sources and integrity metadata in `package.json`/`package-lock.json` diff. No `node_modules`, cache or temp artifact staged; no second package manager introduced.

## 17. Functional regression results

Complete suite: **84 unique tests (11 unit + 73 browser) — 83 normal PASS, 1 expected failure (FE-I-18/T045), 0 unexpected, 0 skipped**. Navigation, contact-form mocks, reduced motion, accessible names, main landmark, contrast and direct hash navigation all pass.

## 18. Animation and graphics preservation

T041, T042, T043, T044 and T051 PASS; canvas and WebGL2 counts unchanged. All 31 families preserved in normal mode; TA28 star rotation verified with matrix evidence after stabilization. No claim of complete visual parity beyond runtime tests.

## 19. Accessibility and responsive preservation

No accessibility source changed; FE-I-08/23/24/31/32 regressions pass. R01–R19 pass; no new overflow or animation reset. Native zoom and physical-device verification remain untested.

## 20. Complete automated test counts

84 unique tests; 83 normal passes; 1 expected failure; 0 unexpected; 0 skipped. Baseline inventory unchanged.

## 21. Expected and unexpected failures

FE-I-18/T045 retained as expected failure; no expected-failure annotation removed. TA28 failed once in the full suite while passing in isolation; the stars canvas selector was replaced with the exact unique selector and sampling extended to 5×400 ms without weakening the >1 unique matrix assertion. Final full suite clean.

## 22. Build and lint

Production build PASS (~17.5 s) with the pre-existing >500 kB chunk warning unchanged. Lint unchanged at 136 problems (109 errors, 27 warnings); no new lint error and no unrelated cleanup.

## 23. Bundle and performance observations

Current largest JS chunk: three `864.4 KB` on disk; CSS and other chunks unchanged in composition. No pre-change size was captured in this phase, so no before/after delta is claimed. No full Phase 02D benchmark repeated. No renderer duplication or canvas accumulation observed in graphics tests.

## 24. Asset preservation

No original asset modified, deleted or converted; no real EmailJS submission; no new mobile graphics restriction; dark-only design unchanged.

## 25. Updated registers and evidence paths

Security, Issue, Test-case, Testing, Architecture, Roadmap and Progress documents updated. Evidence: `docs/Reports/Phase_04A_Evidence/` — `audit-before.json`, `audit-prod-before.json`, `npm-ls-before.json`, `audit-after.json`, `audit-prod-after.json`, `npm-ls-after.json`, `advisory-matrix-before.json`, `advisory-diff.json`, `remediation-matrix.json`, `verification-summary.json`, `audit-fix-dryrun.json`, `audit-fix-dryrun2.json`, `regression-summary.log`.

## 26. Commit and push

Primary commit: `2e05b6aa4527367d17a5416523e577bdba067d8a` — `fix: remediate compatible dependency security vulnerabilities`. A follow-up documentation commit removes a zero-byte diagnostic artifact accidentally created by a failed evidence-write command and records final verification. Secret scan clean; no temporary installation artifacts staged.

## 27. Remote main hash and push result

Remote `main` before push was `4ba1e426030077ec3118e140ddd39f793640fe48`; fast-forward push succeeded (`4ba1e42..2e05b6a main -> main`). Final local and remote hashes after the follow-up commit are verified below. No deployment or hosting change occurred.

## 28. Remaining security blockers

Four critical/high advisories requiring Phase 05 majors; 17 moderate and 2 low dev-tooling advisories; security gate `PARTIAL`; EmailJS abuse prevention (Phase 04B), CSP/headers (Phase 04C), final supply-chain closure (Phase 04D).

## 29. Phase 04B readiness

**READY** for EmailJS configuration, contact-form abuse prevention and secrets review, pending owner authorization. No Phase 04B work performed.

**Skipped:** Phase 05 major upgrades, Phase 04B/04C/04D work, renderer modernization, website redesign, production deployment.
