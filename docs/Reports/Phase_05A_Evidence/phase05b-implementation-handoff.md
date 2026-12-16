# Phase 05B Implementation Handoff — Vitest and Testing Tools

**Status:** research complete; implementation not authorized in 05A.

## Candidate set
- `vitest` 0.34.6 → **5.1.2** (minimum patched; fixes `GHSA-5xrq-8626-4rwp` and tinypool advisories).
- `jsdom` 24.1.3 → **28.1.0** (Node 22.21 compatible; jsdom 31 requires >=22.22.2).
- `@testing-library/react` 14.3.1 → **16.3.3** (requires direct `@testing-library/dom` ^10.4.2).
- `@testing-library/jest-dom` 6.6.3 → **8.0.0** (peer vitest >=5 <6, dom >=10).

## Coordination
Vitest 5 peers with Vite ^6.4/7/8. The current Vite 4.5.14 does not satisfy that range. Either execute 05B and 05C as one coordinated migration or temporarily verify an isolated resolution. Do not use `--force` or `--legacy-peer-deps`.

## Configuration review required
- `vitest.config.js`: environment, setup files, globals and include patterns.
- Mocking behavior for `@emailjs/browser` and `window.matchMedia`.
- `usePrefersReducedMotion` matchMedia listener tests.
- Geometry unit tests and React component tests.
- Async `waitFor` behavior and fake timers.

## Required gates
1. `npm ci` from updated lockfile; no manifest drift.
2. All 19 unit/component tests pass with unchanged assertions.
3. Full 113-test suite passes.
4. Build passes; lint does not increase above 136 problems.
5. Contact-form mocks still intercept `https://api.emailjs.com`; no real submissions.
6. CSP tests still pass if Vite is changed in the same group.

## Rollback
Record current commit `12c619b2ed2845875f64ae7e14a26577ae84ae59`, keep a copy of `package.json`, `package-lock.json` and `vitest.config.js`, and revert only 05B files if a gate fails. No destructive Git operations.
