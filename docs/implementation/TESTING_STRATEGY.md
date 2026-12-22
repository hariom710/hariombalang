# Phase 02 — Testing Strategy

**Author:** Senior Software Engineer / QA Automation Engineer
**Date:** Mon Dec 14 2026
**Scope:** Phase 01 regression verification, reliability validation, GitHub branch push preparation
**Branch:** `portfolio-modernization`
**Base Commit:** `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`

## 1. Testing Philosophy

- **Deterministic first:** Tests must be deterministic where practical. Use condition-based waiting over fixed delays.
- **Fail fast:** Tests must fail when required behavior is broken. Do not weaken assertions to obtain passing results.
- **No live third-party services:** Avoid dependence on live third-party services (no real contact submission, no real email sending).
- **Clean up resources:** Temporary resources must be cleaned up after tests.
- **No credential exposure:** Avoid exposing credentials, private résumé data, or personal documents.
- **Document known failures:** Distinguish PASS, FAIL, BLOCKED, NOT APPLICABLE and documented known failures.

## 2. Test Layers

### Layer 1: Pure Logic Tests (vitest / Node.js built-in)
- Test utility functions in isolation.
- Test geometry validation (Stars Float32Array divisibility by 3).
- Test texture fallback logic (useTextureWithFallback hook).
- Test reduced-motion CSS media query evaluation.
- Test external link target attribute generation.

**Tools:** Node.js `node:test` or vitest in jsdom environment (requires approval).
**Dependencies:** vitest (approved pending), jsdom (requires approval — introduces 41 vulnerabilities).

### Layer 2: React Component Tests
- Test GraphicsErrorBoundary behavior:
  - Healthy children render normally.
  - Throwing graphics child activates fallback.
  - Essential sibling content remains available.
  - Fallback does not depend on WebGL.
  - No uncontrolled retry loop occurs.
- Test Stars component geometry validity.
- Test Ball texture fallback behavior.
- Test reduced-motion impact on animations.

**Tools:** vitest with jsdom environment.
**Dependencies:** vitest, jsdom (requires approval).

### Layer 3: Browser Integration Tests (Playwright)
- End-to-end browser regression tests.
- Graphics failure injection (block three.js requests, GLTF requests).
- WebGL context loss simulation and recovery.
- Reduced-motion browser context testing.
- Responsive viewport testing (5 viewports).
- Navigation and contact form mock tests.

**Tools:** Playwright (module resolution blocked from project ESM context — OD-023 critical).
**Dependencies:** Playwright (installed globally but cannot resolve from project directory due to `"type": "module"` in package.json).

### Layer 4: Accessibility Tests
- Automated accessibility checks where tooling permits.
- Semantic landmark validation.
- Heading hierarchy verification.
- Keyboard operability checks.
- Focus visibility verification.
- Image alternative text validation.
- Reduced motion preference verification.

**Tools:** axe-core (would need separate installation), manual inspection.
**Dependencies:** axe (would need approval).

## 3. Test Directories Structure

Suggested layout (created but requires dependency approval to populate with running tests):

```
tests/
  unit/           # Pure logic tests (vitest)
  component/      # React component tests (vitest + jsdom)
    e2e/          # End-to-end browser simulation (Playwright)
  e2e/            # Browser integration (Playwright)
  fixtures/       # Test data and mock GLTF/models
  helpers/        # Test utilities, failure injection helpers
```

**Current status:** Directory structure created but empty (tests/ exists as untracked). Test files require approved development dependencies to contain running implementations.

## 4. npm Test Scripts (Pending Dependency Approval)

Suggested scripts (already added to package.json pending vitest/jsdom approval):

| Script | Purpose | Status |
|---|---|---|
| `test` | Run all tests using vitest | PENDING — requires vitest/jsdom approval |
| `test:unit` | Run pure logic tests | PENDING — requires vitest/jsdom approval |
| `test:component` | Run React component tests | PENDING — requires vitest/jsdom approval |
| `test:e2e` | Run Playwright E2E tests | BLOCKED — Playwright module resolution from project context |
| `test:smoke` | Run smoke test suite | PENDING — requires Playwright resolution |
| `test:reliability` | Run reliability regression tests | PENDING — requires framework |
| `test:a11y` | Run accessibility tests | PENDING — requires axe or manual inspection |

**Constraint:** Do not introduce multiple overlapping test frameworks. Prefer consolidating on a single approved framework.

## 5. Phase 01 Regression Tests (P02-AT-008 through P02-AT-010)

### P02-AT-008: Graphics Failure Regression Tests

**Purpose:** Verify that GraphicsErrorBoundary properly isolates optional graphics failures.

**Test cases:**
- Healthy children render normally (heading, nav, contact visible).
- A throwing graphics child activates the fallback component.
- Essential sibling content remains available after graphics failure.
- Fallback does not depend on WebGL runtime.
- No uncontrolled retry loop occurs after failure.
- Multiple independent boundaries isolate failures separately.

**Failure injection:** Block specific graphics resource URLs using Playwright route interception or WebGL context loss simulation.

**Verification:**
- After Stars graphics "failure," heading and navigation remain visible.
- After Earth GLTF failure, contact form remains accessible.
- After Ball texture failure, 3D scene renders with solid-color fallback.

**Dependencies:** Playwright (module resolution blocked — see OD-023).

### P02-AT-009: WebGL Unavailable Scenario

**Purpose:** Verify behavior when WebGL is unavailable or disabled.

**Test cases:**
- Page renders static fallback when WebGL is disabled.
- Navigation and content remain accessible without WebGL.
- No JavaScript errors when WebGL context cannot be created.
- Fallback graphics maintain layout and readability.

**Verification methods:**
- Use `<canvas>` element detection (`context === null`).
- Simulate `webglcontextlost` event and verify handler behavior.
- Test with `webglcontextlost`/`webglcontextrestored` listeners.

**Dependencies:** Existing `onCreated` handlers in Canvas components (already implemented in Phase 01).

### P02-AT-010: Context Loss Verification

**Purpose:** Verify WebGL context loss and recovery handling.

**Test cases:**
- `webglcontextlost` event fires correctly when context is lost.
- `e.preventDefault()` prevents context loss (as implemented).
- `webglcontextrestored` event fires after context recovery.
- No uncontrolled retry loops after context restoration.
- Component state is properly preserved or cleared after context loss.

**Implementation review:** All four Canvas components (Stars, Earth, Computers, Ball) have `onCreated` handlers that listen for `webglcontextlost` and call `e.preventDefault()`.

**Dependencies:** Existing code — no new dependencies required.

## 6. Graphics Failure Regression Evidence

**REL-01 (GraphicsErrorBoundary) Verification:**
- **Build:** `npm run build` — SUCCESS
- **Stars geometry:** `Float32Array(4998)` — divisible by 3 (1666 × 3)
- **Error boundary:** Catches synchronous rendering errors from optional 3D subsystems
- **Content preservation:** Professional content (heading, nav, contact) remains outside boundary
- **Build verification:** All 1549 modules transform without errors

**REL-02 (Stars Geometry) Verification:**
- **Original:** `Float32Array(5000)` — 5000 mod 3 = 2 (invalid, causes NaN bounding sphere)
- **Fixed:** `Float32Array(4998)` — 4998 mod 3 = 0 (valid, divisible by 3)
- **Point count:** 1666 points × 3 coords (XYZ)
- **Bounding sphere:** Finite radius, no NaN

**REL-03 (Texture Fallback) Verification:**
- **Hook:** `useTextureWithFallback` in `src/components/canvas/Ball.jsx`
- **SVG detection:** By `.svg` extension
- **Fallback:** 1×1 solid white pixel rasterization
- **Impact:** Minimal — only texture map replaced, geometry and scene preserved
- **Warning logging:** Console log identifies SVG texture rasterization

## 7. Dependency Impact Analysis

| Dependency | Status | Vulnerabilities | Action Required |
|---|---|---|---|
| `vitest` | PENDING approval | 0 (new package) | Owner approval before installation |
| `jsdom` | PENDING approval | 17 moderate, 2 critical | Owner approval before installation (41 total including transitive) |
| `playwright` | MODULE RESOLUTION BLOCKED | N/A | OD-023 critical; cannot import from project ESM context |
| `axe` | PENDING approval | varies | Separate accessibility tooling request |
| **Existing deps** | **STABLE** | **42 total (audit)** | **No changes during Phase 01/02** |

**Key constraint:** No existing production dependencies (React, Vite, Three.js, Tailwind) may be upgraded during Phase 02.

## 8. Rollback Strategy

If test framework installation or test execution causes unforeseen issues:

1. **Restore original package.json:** `git restore package.json package-lock.json`
2. **Revert implementation branch:** `git checkout main && git branch -D portfolio-modernization`
3. **Rollback source changes:** Individual Phase 01 fixes are revertible via git diff on the 4 modified files
4. **Original baseline:** `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`

## 9. Approval Requirements

The following must be approved before Phase 02 test execution can proceed:

1. **vitest installation** (and transitive jsdom vulnerabilities)
2. **Playwright module resolution** from project ESM context (OD-023 blocker)
3. **axe accessibility tooling** (if automated a11y tests required)
4. **Additional test framework packages** as identified during review

**Alternative:** Defer test execution to Phase 03/04 after dependency approval and Playwright context resolution.

## 10. Success Criteria

Phase 02 testing is successful when:

- [ ] All Phase 01 reliability fixes are verified via regression tests
- [ ] GraphicsErrorBoundary isolation is confirmed via test execution
- [ ] Stars geometry NaN defect is confirmed fixed
- [ ] SVG texture fallback behavior is confirmed
- [ ] No new lint regressions are introduced
- [ ] No unauthorized dependency changes occur
- [ ] Branch pushes to GitHub without deployment incidents
- [ ] All documented acceptance criteria are addressed or explicitly noted as pending

---")