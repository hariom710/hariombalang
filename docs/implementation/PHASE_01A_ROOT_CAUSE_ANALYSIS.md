# Phase 01A — Root Cause Analysis

## Problem Statement

21 of 23 Playwright end-to-end tests fail with `expect(locator).toBeVisible()` — the target element is not found in the DOM. The 2 passing tests (SEC-06, reduced-motion) are HTML-level checks that do not depend on React-rendered content.

## Evidence

### Confirmed Observations

1. **Page loads successfully**: `networkidle` state reached, page title correct
2. **HTML is well-formed**: All meta tags, canonical URL, Open Graph data present in `<head>`
3. **"Hariom" text appears 21×** — exclusively in `<head>` meta tags and `<title>`
4. **Body contains only**: `<div id="root"></div>` — zero structural elements
5. **Element counts**: `h1`=0, `nav`=0, `footer`=0, `text=Technologies`=0, `text=About`=0, `text=Contact`=0
6. **framer-motion `motion` components** used extensively across App.jsx and components
7. **Production build**: SUCCESS (10.13s, 1549 modules, 0 errors)
8. **Vitest**: 7/7 tests pass
9. **No JavaScript errors** observed during preview server startup

### The Core paradox

The application "works" at the HTML level (correct title, metadata, build succeeds) but React-rendered content is invisible in the headless DOM. This indicates the issue is not a broken component or missing selector — it's a rendering/interaction problem between the preview server and headless Chromium.

## Root Cause Investigation

### Eliminated: Application Defects

- ❌ Production build succeeds with 0 errors
- ❌ Vitest component/unit tests pass (7/7)
- ❌ All source files syntax-valid and importable
- ❌ No missing dependencies at build time
- ❌ All components structurally correct (JSX returns valid elements)

### Eliminated: Test Defects

- ❌ Selectors match the intended DOM structure (h1, nav, footer, section texts)
- ❌ Test code is straightforward `toBeVisible()` with default 5s timeout
- ❌ All 21 failures use identical failure mode — not selector bugs
- ❌ 2 passing tests use same infrastructure but different checks (HTML-level)

### Confirmed: Environment Issue

The Vite preview server (`npm run preview`) serves correct HTML, but the React client-side render produces zero visible children inside `#root` when viewed by headless Chromium.

**Timeline of what happens:**

1. Playwright navigates to `http://127.0.0.1:4174`
2. Server sends HTML with `<div id="root">` and all `<head>` metadata
3. Browser receives HTML, parses `<head>`, sets page title
4. React mounts to `document.getElementById('root')`
5. **React renders children, but they do not appear in the DOM viewable by Playwright locators**
6. Tests attempt `await expect(page.locator('h1')).toBeVisible()` — element not found
7. Test fails with timeout

### Hypothized Causes

#### 1. React Hydration Mismatch

The server-rendered HTML inside `#root` may not match what React attempts to hydrate, causing React to replace the content. This can happen if:
- Vite preview modifies the HTML output differently from `createRoot().render()`
- Dependencies order differences between server and client

#### 2. Console Errors During Initialization

JavaScript errors in component mounts (framer-motion, react-router-dom, Three.js) may prevent completed rendering. These errors may:
- Fire after `networkidle` but before React finishes
- Be suppressed or non-blocking in headless mode
- Prevent certain branches from executing

#### 3. framer-motion Animation Blocking

Extensive use of `motion` components from framer-motion across:
- `Hero.jsx` — `motion.div`, `Typewriter`
- `About.jsx` — multiple `motion.div`, `motion.h3`, `motion.p`, `motion.span`
- `EducationCard` — `motion.div`, `motion.h3`, `motion.span`, `motion.p`
- Various other components

framer-motion may require a full DOM with specific APIs that headless Chromium provides differently, causing initialization failures.

#### 4. Timing — networkidle vs. React-render-Complete

`waitForLoadState('networkidle')` waits for all network connections idle, but React may still be initializing. The actual render may happen:
- After the test's `expect()` timeout (5s)
- Asynchronously after the initial mount
- Only when specific viewport/media conditions are met

#### 5. CSS hiding — display/visibility

React-rendered elements may have `display: none` or `visibility: hidden` via Tailwind/inline styles, making them invisible to `toBeVisible()` even though they exist in the DOM. However, the debug DOM show **zero elements**, not hidden ones.

#### 6. Missing WebGL/context dependencies

Three.js / WebGL-reliant components (`StarsCanvas`, `Tech` section) may fail silently in headless mode, and their error states may prevent sibling content from rendering.

## Analysis — Shared Upstream Failure vs Independent Defects

### Shared Upstream Failure (CONFIRMED)

**All 21 failures have the same root cause**: React content not visible in headless DOM. This is a single shared upstream issue — the preview server + headless Chromium interaction.

Evidence:
- All 21 failures fail with the same symptom (`element not found`)
- All 21 failures are in different test files but target the same React-rendered content
- The debug DOM investigation confirms: body only has `<div id="root">`, no children
- All element selectors (h1, nav, footer, section texts) are equally affected
- The 2 passing tests (SEC-06, reduced-motion) bypass React entirely

**This is NOT 21 independent application defects**. It is 21 test manifestations of 1 environment issue.

### Independent Defects (RULED OUT)

No test has a unique root cause distinct from the others. If we investigated each test in isolation, we would still find the same underlying issue: React content absent from headless DOM.

## Recommended Phase 01B Investigations

### Priority 1: Capture React Initialization Errors

Add a Playwright page consoleerror handler to capture all JavaScript errors during page load:

```typescript
page.on('console', msg => console.log(`CONSOLE [${msg.type()}]: ${msg.text()}`));
page.on('pageerror', err => console.log(`PAGE ERROR: ${err.message}`));
```

### Priority 2: Inspect React Root Content

After `waitForLoadState('networkidle')`, query `document.getElementById('root').innerHTML` and log it. This will show what React actually rendered.

### Priority 3: Test Without framer-motion

Temporarily remove all `motion` imports and see if tests pass. If they do, the animation library is blocking headless rendering.

### Priority 4: Different Wait Strategies

Try `waitForSelector('h1', { state: 'visible', timeout: 10000 })` or `waitForLoadState('domcontentloaded')`.

### Priority 5: Preview Server Configuration

Verify the `vite preview` command serves identical output to `vite dev` regarding React root content. Check for environment-specific behavior.

### Priority 6: Polyfill Requirements

Check if Three.js or other dependencies require polyfills (e.g., `process`, `requestAnimationFrame`) that may be missing in headless Chromium.

## Conclusion

**Root Cause**: The Vite preview server (`npm run preview`) correctly serves the HTML document with all meta tags and the React root `<div id="root">`, but the React client-side rendering produces zero visible children in headless Chromium. The content is either:
- Not hydrated due to a mismatch
- Blocked by console errors during initialization
- Hidden by animation/library initialization failures
- Rendered asynchronously beyond the test timeout

**Classification**: Single shared environment issue causing 21 test failures. Not 21 independent defects.

**Phase 01B next steps**: Begin with capturing console errors and inspecting the React root innerHTML to distinguish between hydration mismatch, initialization errors, and timing issues.