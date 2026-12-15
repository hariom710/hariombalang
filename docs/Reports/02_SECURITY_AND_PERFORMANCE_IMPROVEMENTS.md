# Hariom Balang Portfolio — Security, Reliability and Performance Improvement Requirements

## 1. Document Purpose

This document records the technical findings, confirmed defects, security concerns, performance measurements, corrections and actionable engineering requirements derived from Investigation Round 2 (Questions 51–100).

This document supplements:

`docs/01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md`

Where Round 2 provides stronger evidence than Round 1, the newer verified findings take precedence.

The objective is to establish a permanent technical reference for future developers and AI coding agents.

This document does not authorize implementation.

---

## 2. Current Technical Health

| Metric | Round 2 baseline |
|---|---:|
| Total dependency vulnerability entries | 42 |
| Individual advisories | Approximately 79 |
| Critical vulnerability entries | 2 |
| High-severity vulnerability entries | 22 |
| Moderate vulnerability entries | 17 |
| Low-severity vulnerability entries | 1 |
| Production dependency vulnerability entries | 13 |
| Production critical vulnerability entries | 0 |
| Direct production dependencies | 13 |
| Direct development dependencies | 12 |
| Total direct dependencies | 25 |
| ESLint errors | 109 |
| ESLint warnings | 27 |
| Total ESLint problems | 136 |
| Desktop cold-cache transfer | 20.75 MB |
| Mobile cold-cache transfer | 4.93 MB |
| Desktop cold-cache FCP/LCP | 2.848 seconds |
| Mobile cold-cache FCP/LCP | 2.564 seconds |
| Desktop throttled FCP | 4.172 seconds |
| Mobile throttled FCP | 4.184 seconds |
| Desktop WebGL contexts | 16 |
| Mobile WebGL contexts | 8 |
| Desktop 3D resource requests | 57 |
| Mobile 3D resource requests | 4 |
| Local measured CLS | 0 |
| Confirmed production hosting | Netlify |
| Confirmed application-level P0 security defects | None established |

All measurements originate from OpenCode's investigation.

Local browser measurements must not be interpreted as real-world production field measurements.

---

## 3. Most Serious Confirmed Reliability Defect

### Whole-page failure when decorative 3D rendering fails

Round 2 confirmed that the entire portfolio becomes blank under either of the following conditions:

1. A required 3D model fails to load.
2. WebGL is unavailable.

The behavior was reproduced using controlled browser experiments.

### Root cause

- Three.js and React Three Fiber components can throw errors during initialization.
- GLTF asset loading can fail.
- Suspense handles loading states but does not independently isolate runtime errors.
- The application lacks sufficient error boundaries around decorative 3D functionality.
- Decorative rendering failures propagate into the main React application.

### User impact

Visitors may lose access to:

- Hero introduction.
- Professional summary.
- Education.
- Work experience.
- Projects.
- Certificates.
- Resume links.
- Contact form.
- Navigation.
- Professional profile links.

A decorative feature can therefore make the entire professional portfolio inaccessible.

### Required improvements

- Introduce localized React error boundaries.
- Isolate every expensive decorative rendering subsystem.
- Implement WebGL capability detection.
- Provide static or lightweight visual fallbacks.
- Handle missing GLTF models.
- Handle failed texture downloads.
- Handle WebGL initialization errors.
- Handle WebGL context loss.
- Investigate appropriate context restoration behavior.
- Preserve essential HTML and React content during graphics failures.
- Avoid application-wide error propagation.
- Ensure fallback content does not introduce layout shifts.
- Ensure fallback content remains accessible.

### Required regression tests

- Block the desktop computer model request.
- Block the Earth model request.
- Block individual texture requests.
- Simulate unavailable WebGL.
- Simulate unsupported graphics capabilities.
- Test graphics initialization failures.
- Test context-loss handling where safely supported.
- Verify navigation remains functional.
- Verify professional content remains visible.
- Verify contact functionality remains available.

### Acceptance criteria

Failure of any decorative component must never make the entire website blank.

Essential portfolio content must remain available even when every 3D component fails.

Priority: P1 High.

---

## 4. Complete Dependency Security Assessment

### Full audit versus production dependency audit

| Severity | Full audit | Production-only audit |
|---|---:|---:|
| Critical | 2 | 0 |
| High | 22 | 10 |
| Moderate | 17 | 3 |
| Low | 1 | 0 |
| Total | 42 | 13 |

### Important findings

- Both critical vulnerability entries originate from development dependency chains.
- The production-only dependency audit contains no critical entries.
- Ten high-severity production dependency entries remain.
- Approximately 79 individual advisories are represented by 42 aggregated vulnerable-package entries.
- Vulnerability counts do not establish actual exploitability.
- Development dependencies can still introduce security risks during development, builds and continuous integration.
- Production dependencies do not necessarily appear in the final browser bundle.

### Required improvements

- Maintain a complete advisory inventory.
- Record exact affected package versions.
- Record advisory identifiers.
- Identify dependency paths.
- Classify direct and transitive dependencies.
- Classify development and production exposure.
- Investigate actual code reachability.
- Determine whether vulnerable functionality executes.
- Identify patched versions.
- Upgrade or remove affected dependencies.
- Verify remediation through fresh security audits.
- Document accepted residual risks.
- Establish automated dependency security monitoring.

### Permanent constraint

Do not classify all 42 entries as remotely exploitable website vulnerabilities.

Do not classify development-only vulnerabilities as harmless merely because they are absent from the production bundle.

Security decisions must consider actual exposure, execution environment and impact.

---

## 5. Critical Development Dependency Vulnerabilities

### Identified packages

- @babel/traverse.
- cross-spawn.

### Security concerns

These packages are associated with development and build-system dependency chains.

Potential exposure may include:

- Build tools.
- Development scripts.
- Continuous integration.
- Dependency execution.
- Processing of untrusted inputs.
- Development environments.

Round 2 did not establish a remotely exploitable production application path for either critical entry.

### Required improvements

- Verify the exact affected versions.
- Review upstream security advisories.
- Identify parent dependencies.
- Upgrade affected dependency chains to patched versions.
- Verify compatibility with the build system.
- Review whether untrusted input reaches affected functionality.
- Restrict development-server network exposure.
- Avoid processing untrusted code or configuration.
- Verify continuous integration security.
- Re-run the full dependency audit after remediation.

### Acceptance criteria

- No unresolved critical advisory without documented justification.
- No known critical exploitable dependency path.
- Development and build workflows remain functional.
- Production behavior remains unchanged unless intentionally improved.

---

## 6. Production Dependency Vulnerabilities

### Current baseline

Thirteen production dependency vulnerability entries remain:

- Ten high.
- Three moderate.
- Zero critical.
- Zero low.

Relevant dependency chains include the Three.js ecosystem, routing dependencies and Drei-related packages.

### Required improvements

- Identify which affected packages are actually bundled.
- Determine which vulnerable modules are executed.
- Evaluate whether affected functionality is used.
- Remove unnecessary vulnerable dependencies.
- Upgrade required dependencies safely.
- Investigate alternatives for packages with no suitable security fix.
- Verify the resulting browser bundle.
- Re-run production-only dependency audits.
- Document any remaining advisory and its actual project relevance.

### Acceptance criteria

The production application should contain no known exploitable critical or high-severity vulnerability.

Remaining advisory entries must have documented evidence-based risk assessments.

---

## 7. Dependency Supply-Chain Security

### Required improvements

- Maintain package-lock.json.
- Verify dependency integrity hashes.
- Use trusted package registries.
- Review unexpected dependency sources.
- Review package lifecycle scripts.
- Avoid unnecessary Git-based dependencies.
- Investigate unexpected external download mechanisms.
- Review dependency provenance where available.
- Use reproducible installation commands in continuous integration.
- Avoid uncontrolled dependency updates.
- Review lockfile changes during upgrades.
- Prevent accidental inclusion of malicious or unnecessary packages.

### Engineering constraints

- Do not execute unknown package scripts without review.
- Do not blindly trust newly introduced dependencies.
- Do not use npm audit fix --force as an automatic remediation strategy.
- Do not delete the lockfile merely to resolve dependency conflicts.

---

## 8. Dependency Inventory Correction

Round 1 reported an inconsistent direct dependency count.

Round 2 established:

| Dependency type | Count |
|---|---:|
| Production dependencies | 13 |
| Development dependencies | 12 |
| Total direct dependencies | 25 |

### Required improvements

- Maintain an accurate dependency inventory.
- Record the purpose of each dependency.
- Identify dependencies with overlapping functionality.
- Identify unnecessary direct dependencies.
- Review duplicate installed versions.
- Verify peer dependency constraints.
- Document dependencies required only for development.
- Document dependencies required in the browser.

Future architecture decisions must use the corrected count of 25 direct dependencies as the original baseline.

---

## 9. React and Three.js Compatibility

### Existing verified combination

| Technology | Version |
|---|---|
| React | 18.2.0 |
| ReactDOM | 18.2.0 |
| Three.js | 0.155.0 |
| React Three Fiber | 8.13.6 |
| Drei | 9.80.0 |

### Candidate modernization combinations reported during Round 2

| Technology | Conservative candidate | Major migration candidate |
|---|---|---|
| React/ReactDOM | 18.3.1 | 19.3.1 |
| Three.js | 0.155.0 | 0.159 or later |
| React Three Fiber | 8.18.0 | 9.8.2 |
| Drei | 9.122.0 | 10.7.9 |

These are investigation candidates, not approved or tested production configurations.

Version availability, peer dependencies, security status and compatibility must be reverified at implementation time.

### Required improvements

- Determine whether React 19 migration is justified.
- Verify ReactDOM compatibility.
- Verify React Three Fiber peer dependencies.
- Verify Drei compatibility.
- Verify Three.js rendering behavior.
- Verify animation library compatibility.
- Verify removed or changed APIs.
- Verify browser requirements.
- Test every existing 3D scene after upgrades.
- Test application rendering and error boundaries.
- Compare bundle sizes before and after modernization.

### Important constraint

Do not independently upgrade React, React Three Fiber, Drei and Three.js without evaluating their combined compatibility.

A coordinated migration may be necessary.

---

## 10. Vite Modernization

### Existing version

Vite 4.4.7.

### Investigation candidates

Round 2 discussed the following potential upgrade paths:

- Vite 4.5.14.
- Vite 5.4.21.
- Vite 6.4.3.
- A broader migration to Vite 8.

The report also identified potential plugin-react and bundler compatibility changes.

These candidates require fresh verification before installation.

### Required improvements

- Select a supported security-patched Vite release.
- Verify Node.js engine requirements.
- Verify plugin-react compatibility.
- Review configuration changes.
- Review development-server security.
- Verify manual chunk configuration.
- Verify relative asset paths.
- Verify production base-path behavior.
- Verify Netlify build compatibility.
- Compare build times.
- Compare emitted bundle sizes.
- Compare browser loading performance.
- Test production output after migration.

### Permanent constraint

Do not select a Vite version solely because it is newer.

Security support, compatibility and measurable benefits must guide the decision.

---

## 11. Tailwind CSS Modernization

### Existing foundation

Tailwind CSS 3.

### Candidate approaches

- Retain and update Tailwind CSS 3.
- Migrate to Tailwind CSS 4 if justified.

### Required improvements

- Review custom theme configuration.
- Review existing color definitions.
- Review typography configuration.
- Review responsive breakpoints.
- Review custom animations.
- Review gradient definitions.
- Review PostCSS integration.
- Review generated CSS size.
- Review browser compatibility requirements.
- Verify visual consistency after migration.
- Evaluate whether the migration improves maintainability or performance.

### Important constraint

Tailwind CSS modernization should not be combined with an uncontrolled visual redesign.

Preserve existing behavior until the replacement design system is approved.

---

## 12. Framer Motion Optimization

### Identified concern

Framer Motion contributes approximately 96.5 KB of uncompressed JavaScript in the original build.

The website uses multiple animation systems simultaneously.

### Required improvements

- Inventory actual Framer Motion features.
- Identify unnecessary animation imports.
- Evaluate lightweight import strategies.
- Investigate lazy animation features.
- Replace simple animations with CSS where beneficial.
- Evaluate native Web Animations APIs.
- Reduce unnecessary animation execution.
- Respect reduced-motion preferences.
- Avoid animation-dependent content visibility.
- Verify React version compatibility.
- Compare bundle size and runtime performance.

### Important constraint

Do not replace complex, meaningful animations with poorly implemented alternatives merely to reduce dependency count.

---

## 13. Replaceable and Redundant Dependencies

Round 2 identified several dependencies that may be replaceable or unnecessary.

| Dependency | Improvement opportunity |
|---|---|
| React Router | Native anchor navigation may be sufficient |
| React Tilt | CSS or lightweight pointer interaction |
| React Simple Typewriter | Lightweight custom or CSS implementation |
| React Vertical Timeline | Semantic HTML and CSS timeline |
| React Icons | Selective SVG imports or lightweight icon strategy |
| maath | Simple native mathematical functions where appropriate |
| Drei | Reduce expensive features or imports |

### Required improvements

For every potential dependency removal:

- Identify all usage locations.
- Identify required functionality.
- Estimate actual bundle savings.
- Evaluate accessibility implications.
- Evaluate implementation complexity.
- Evaluate maintenance costs.
- Preserve necessary behavior.
- Add regression tests.
- Measure results after removal.

### Important constraint

A dependency should not be removed solely because it can theoretically be replaced.

The replacement must provide equivalent or improved functionality, maintainability and performance.

---

## 14. Drei and Three.js Bundle Reduction

### Original concern

The Three.js ecosystem contributes approximately 879 KB of uncompressed JavaScript.

Drei introduces additional functionality and transitive dependencies.

### Required improvements

- Identify the exact Drei features used.
- Investigate OrbitControls.
- Investigate Float.
- Investigate Decal.
- Investigate Points.
- Investigate Html.
- Investigate Preload.
- Investigate useGLTF.
- Investigate useTexture.
- Investigate useProgress.
- Determine whether all features are necessary.
- Evaluate tree-shaking effectiveness.
- Evaluate narrower imports where supported.
- Investigate alternative implementations.
- Reduce unnecessary 3D-related dependencies.
- Defer the entire 3D subsystem when appropriate.

Exact per-module bundle attribution remains unverified.

A suitable bundle analysis should be performed before selecting final removal targets.

---

## 15. Duplicate Dependency Versions

### Identified concern

Multiple versions of some dependencies, including maath, may be installed through different dependency chains.

### Required improvements

- Identify all duplicate package versions.
- Identify the parent dependency of each version.
- Determine whether version duplication is required.
- Verify compatible deduplication opportunities.
- Evaluate removal of unnecessary direct imports.
- Measure actual production bundle savings.
- Verify behavior after deduplication.

### Important constraint

Do not force incompatible versions through dependency overrides without testing.

Installed dependency duplication does not automatically mean duplicated code appears in the browser bundle.

---

## 16. Staged Dependency Modernization Strategy

Round 2 proposed a staged migration rather than upgrading every package simultaneously.

### Stage 1 — Security patches and compatible updates

- Resolve relevant critical and high-severity advisories.
- Apply compatible patch and minor updates.
- Preserve the existing React architecture.
- Verify the build.
- Re-run dependency audits.
- Establish a stable regression baseline.

### Stage 2 — Confirmed application defects

- Introduce error isolation.
- Implement WebGL fallbacks.
- Correct stars geometry.
- Resolve confirmed texture problems.
- Improve navigation.
- Remove verified unnecessary dependencies.
- Correct genuine lint findings.

### Stage 3 — Build and styling modernization

- Evaluate a supported Vite migration.
- Evaluate Tailwind CSS modernization.
- Modernize ESLint configuration.
- Verify deployment compatibility.
- Re-measure performance.

### Stage 4 — Coordinated major framework migration

- Evaluate React 19.
- Evaluate React Three Fiber 9.
- Evaluate Drei 10.
- Evaluate compatible Three.js versions.
- Evaluate compatible animation libraries.
- Verify all peer dependencies.
- Run comprehensive regression tests.

### Required safeguards

- Keep each migration stage independently reversible.
- Preserve lockfile history.
- Record before-and-after metrics.
- Test after each stage.
- Avoid combining unrelated changes.
- Stop when a regression appears.
- Investigate and resolve the regression before continuing.

This is a proposed migration sequence, not an approved implementation plan.

---

## 17. ESLint and Code Quality Remediation

### Original baseline

- 109 errors.
- 27 warnings.
- 136 total problems.

### Identified categories

- Unused imports.
- Unused variables.
- Missing or inconsistent prop validation.
- React implementation concerns.
- Three.js JSX properties that may be incorrectly flagged.
- Fast Refresh warnings.
- Dead code.
- Configuration limitations.

### Required improvements

- Classify every lint finding.
- Separate genuine defects from configuration false positives.
- Configure React JSX linting appropriately.
- Configure React Hooks rules.
- Configure React Three Fiber JSX handling.
- Review Fast Refresh compatibility.
- Remove unused code.
- Improve component exports.
- Resolve lifecycle-related issues.
- Maintain consistent formatting.
- Introduce automated lint verification.

### Acceptance criteria

- Zero unresolved lint errors.
- Zero unexplained lint warnings.
- No broad disabling of important security or correctness rules.
- No new lint regressions.

---

## 18. Contact Form Architecture

### Existing architecture

The website uses a frontend React contact form connected directly to EmailJS.

The form collects user-provided contact information and a message.

The submission process uses client-side configuration and an external EmailJS service.

### Identified concerns

- Public EmailJS configuration.
- Embedded recipient information.
- Unverified remote security controls.
- Potential automated submissions.
- Potential quota exhaustion.
- Potential email flooding.
- Limited input validation.
- Dependence on an external service.
- Limited verification of failure handling.

### Required improvements

- Document the complete submission flow.
- Identify all transmitted data.
- Identify public and private configuration values.
- Improve input validation.
- Prevent accidental duplicate submissions.
- Improve loading states.
- Improve success feedback.
- Improve failure feedback.
- Preserve user input after recoverable failures.
- Handle external service unavailability.
- Avoid unnecessary personal data collection.
- Provide appropriate privacy information.

---

## 19. EmailJS Public Configuration Clarification

### Important security distinction

EmailJS public keys and other client-side identifiers may be intentionally public.

Their presence in a browser bundle does not automatically constitute a credential leak.

### Vite environment variables

Variables prefixed with VITE_ are available to the frontend application.

They remain accessible after production bundling.

Moving EmailJS public configuration into VITE_ variables:

- Improves configuration organization.
- Separates configuration from application source.
- May simplify environment management.
- Does not provide secret protection.

### Required improvements

- Verify which EmailJS identifiers are intended to be public.
- Ensure private API credentials never enter the browser bundle.
- Avoid embedding unnecessary recipient information.
- Use environment variables for configuration management where appropriate.
- Document required environment variables.
- Provide safe example configuration.
- Prevent accidental inclusion of actual private credentials in Git.

### Important constraint

Do not rotate a public key solely because it is visible in frontend JavaScript.

Rotation should be based on evidence of compromise, misuse or an applicable security requirement.

---

## 20. Contact Form Abuse Prevention

### Threat model

| Threat | Current concern | Required protection |
|---|---|---|
| Automated spam | Remote controls unverified | Supported CAPTCHA or equivalent |
| Quota exhaustion | External service limits may be abused | Provider-enforced controls and monitoring |
| Email flooding | Repeated requests possible | Provider-side rate limits |
| Unauthorized public-key reuse | Public configuration accessible | Origin restrictions where supported |
| Oversized messages | Input restrictions need review | Appropriate length limits |
| Duplicate submissions | Loading state provides partial protection | Submission locking and cooldown |
| Template injection | Remote template behavior unverified | Safe template configuration |
| Recipient exposure | Recipient information embedded | Minimize unnecessary exposure |

### Client-side improvements

- Disable repeated submission while a request is pending.
- Implement appropriate input-length restrictions.
- Trim unnecessary whitespace.
- Validate required fields.
- Consider a honeypot field.
- Consider a reasonable submission cooldown.
- Improve error handling.
- Provide accessible status messages.

### Provider-side improvements

- Verify permitted origins.
- Verify CAPTCHA support.
- Verify account-level limits.
- Verify abuse-prevention settings.
- Verify template restrictions.
- Verify account quotas.
- Verify recipient configuration.
- Investigate usage alerts where available.

### Important constraint

Client-side controls can be bypassed.

Reliable abuse prevention requires enforcement by the external service or a trusted server-side component.

A backend should be introduced only if justified by actual security and functionality requirements.

---

## 21. EmailJS Dashboard Verification

The repository cannot establish the actual configuration of the EmailJS account.

### Required manual verification

The website owner must inspect:

- Allowed website origins.
- CAPTCHA configuration.
- Service configuration.
- Template configuration.
- Recipient configuration.
- Public-key permissions.
- Private credential handling.
- Rate-limiting capabilities.
- Account quotas.
- Usage history.
- Spam or abuse history.
- Available security alerts.
- Account recovery and authentication settings.

### Verification status

Unknown until the actual dashboard is inspected.

Future agents must not claim these protections are enabled merely because the frontend uses EmailJS.

---

## 22. Contact Form Validation

### Required improvements

- Reject empty required fields.
- Reject whitespace-only required fields.
- Use native email validation.
- Supplement validation where appropriate.
- Apply reasonable maximum lengths.
- Support legitimate Unicode names.
- Support international users.
- Support multiline messages.
- Prevent unintended duplicate submissions.
- Handle invalid inputs accessibly.
- Preserve legitimate punctuation.
- Avoid unnecessarily restrictive name validation.
- Review control-character handling according to the destination template context.

### Important clarification

The existing email input uses native type="email" validation during ordinary browser form submission.

Do not describe the application as having absolutely no email validation.

Additional validation should address actual gaps.

Do not remove all line breaks from message content merely because header injection is a theoretical concern. Message-body formatting and header safety must be handled separately.

---

## 23. Injection and XSS Security

### Required improvements

- Audit dangerouslySetInnerHTML usage.
- Audit innerHTML and outerHTML usage.
- Audit document.write usage.
- Audit dynamic script insertion.
- Audit eval and Function constructors.
- Audit dynamically generated URLs.
- Audit untrusted HTML rendering.
- Audit user-controlled data flow.
- Verify React's normal escaping behavior.
- Investigate EmailJS template handling.
- Ensure untrusted input is not interpreted as executable code.
- Use appropriate context-specific output encoding.

### Important constraint

Round 2 did not establish an exploitable application-level XSS path.

Do not describe theoretical injection risks as confirmed vulnerabilities without evidence.

---

## 24. External Link Security

### Identified concern

Some external navigation uses window.open without explicit noopener protection.

### Required improvements

- Inventory every external link.
- Review target="_blank" usage.
- Review window.open calls.
- Apply explicit noopener protection where appropriate.
- Apply noreferrer where justified.
- Validate dynamic destination URLs.
- Restrict unexpected URL schemes.
- Verify destination accuracy.
- Remove broken links.
- Provide meaningful accessible link names.
- Avoid unnecessary new-tab behavior.

### Acceptance criteria

External navigation must not introduce avoidable opener-based security risks or misleading destinations.

---

## 25. Content Security Policy

### Current finding

The deployed website does not provide a verified Content Security Policy header.

### Required improvements

Develop and test a restrictive but functional CSP.

Investigate the requirements for:

- default-src.
- script-src.
- style-src.
- font-src.
- img-src.
- connect-src.
- worker-src.
- object-src.
- base-uri.
- form-action.
- frame-ancestors.

### Existing external resource requirements

The current architecture may require:

- Google Fonts stylesheet access.
- Google Fonts font-file access.
- EmailJS API connections.
- Local JavaScript and CSS.
- Local images and models.
- Inline styles generated by existing components.
- Data or blob URLs where genuinely required.

### Important correction

Round 2 suggested that bundled eval usage could interfere with a strict script policy.

However, the presence of eval in a bundle does not prove that the relevant code executes.

The actual runtime requirement must be tested.

### Required implementation approach

- Inventory actual resource origins.
- Test a restrictive policy in a safe environment.
- Consider Content-Security-Policy-Report-Only.
- Investigate genuine policy violations.
- Remove unnecessary resource permissions.
- Avoid wildcard origins.
- Avoid unsafe-eval unless absolutely justified.
- Avoid unnecessary unsafe-inline permissions.
- Verify contact form functionality.
- Verify animation functionality.
- Verify all retained 3D functionality.

### Acceptance criteria

The final policy should provide meaningful protection without breaking legitimate website functionality.

---

## 26. HTTP Security Headers

### Observed production state

The Netlify deployment returned an HSTS header.

The investigation did not observe the following expected headers:

- Content-Security-Policy.
- X-Content-Type-Options.
- Referrer-Policy.
- Explicit framing protection.

### Required improvements

Evaluate and configure appropriate headers:

| Header | Requirement |
|---|---|
| Strict-Transport-Security | Preserve appropriate HTTPS protection |
| Content-Security-Policy | Restrict executable and external resources |
| X-Content-Type-Options | Evaluate nosniff |
| Referrer-Policy | Minimize unnecessary referrer disclosure |
| Permissions-Policy | Restrict unnecessary browser capabilities |
| frame-ancestors | Prevent unauthorized embedding |
| X-Frame-Options | Consider compatibility requirements |

### Additional headers requiring justification

- Cross-Origin-Opener-Policy.
- Cross-Origin-Embedder-Policy.
- Cross-Origin-Resource-Policy.

These should not be introduced automatically.

Unnecessary cross-origin isolation can interfere with external resources and legitimate integrations.

### Hosting implementation

Investigate Netlify-supported header configuration, including `_headers` or equivalent configuration.

Some protections, including CSP frame-ancestors, require an HTTP response header rather than an HTML meta tag.

---

## 27. Privacy and External Services

### Existing privacy inventory

| Service or feature | Privacy consideration |
|---|---|
| Google Fonts | External requests expose ordinary network metadata |
| EmailJS | Contact information and message transmitted externally |
| Google Drive | Resume and certificate access |
| Coding profiles | External professional profile navigation |
| Social profiles | External navigation |
| JSON-LD | Intentionally published professional information |
| Browser storage | No usage identified in Round 2 |
| Analytics | No analytics identified in Round 2 |

### Required improvements

- Maintain a complete external-service inventory.
- Minimize unnecessary third-party requests.
- Consider self-hosted fonts.
- Review font licensing.
- Review externally hosted professional documents.
- Avoid unnecessary personal information disclosure.
- Document contact form data transmission.
- Avoid unnecessary analytics.
- Avoid unnecessary tracking.
- Review public structured data.
- Remove unnecessary account-specific identifiers.
- Keep privacy information accurate.

Do not introduce tracking or analytics without a defined requirement and owner approval.

---

## 28. Confirmed Stars Geometry Root Cause

### Observed error

THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN.

### Round 2 finding

The stars implementation uses a Float32Array of length 5,000 with coordinate stride 3.

The array length is incompatible with complete three-dimensional coordinate triples.

The resulting invalid geometry attribute data is associated with the bounding-sphere calculation failure.

### Correct mathematical requirement

Coordinate array length = number of points × coordinate stride.

For three-dimensional positions:

- Coordinate stride must be 3.
- The array length must be divisible by 3.
- Every coordinate must be finite.

For example:

- 5,000 points require 15,000 coordinate values.
- 4,998 coordinate values represent 1,666 complete points.

The desired visual point count must be chosen deliberately.

### Required improvements

- Correct the coordinate allocation.
- Verify maath random generation behavior.
- Validate attribute counts.
- Validate all generated coordinate values.
- Preserve the intended visual density.
- Verify bounding-sphere calculations.
- Verify frustum-culling behavior.
- Add a geometry regression test.
- Verify that the browser console error disappears.

### Important constraint

Do not merely disable frustum culling to hide the error.

Correct the invalid geometry data.

---

## 29. WebGL Texture Warning Investigation

### Observed warnings

- WebGL: INVALID_VALUE: texSubImage2D: bad image data.
- GL_INVALID_OPERATION: glTexImage2DRobustANGLE: Texture is immutable.

### Round 2 findings

SVG images used by technology-ball Decal textures were identified as a source of graphics warnings.

The precise browser-specific mechanism behind every immutable-texture warning remains unresolved.

### Required improvements

- Identify all affected SVG textures.
- Identify responsible components.
- Verify texture initialization order.
- Verify image decoding.
- Verify texture dimensions.
- Verify Three.js and Drei compatibility.
- Investigate graphics backend differences.
- Evaluate rasterized texture alternatives.
- Evaluate PNG or WebP textures.
- Evaluate replacing 3D technology balls with accessible SVG or HTML icons.
- Verify browser compatibility.
- Add regression tests for affected graphics.

### Important constraint

Rasterizing SVG icons is one possible solution, not a mandatory final design decision.

If technology balls are replaced entirely, texture conversion may become unnecessary.

---

## 30. WebGL Context and Resource Lifecycle

### Measured baseline

| Platform | WebGL contexts |
|---|---:|
| Desktop | 16 |
| Mobile | 8 |

### Identified concerns

- Multiple independent rendering contexts.
- Repeated GPU initialization.
- Context-loss risk.
- Missing robust recovery behavior.
- Potential unnecessary memory consumption.
- Potential unnecessary rendering work.

### Required improvements

- Map each context to its component.
- Investigate context creation.
- Investigate context disposal.
- Investigate resizing behavior.
- Investigate mobile breakpoint transitions.
- Investigate repeated navigation and reloads.
- Investigate geometry disposal.
- Investigate material disposal.
- Investigate texture disposal.
- Investigate render-target disposal.
- Investigate event listener cleanup.
- Investigate GLTF cache lifecycle.
- Evaluate shared rendering contexts.
- Evaluate lightweight non-WebGL alternatives.
- Implement context-loss fallbacks.

### Important clarification

Sixteen contexts are not a universal browser limit.

The actual limit varies according to browser, device, graphics hardware and available resources.

The optimization objective is resource efficiency and reliability, not compliance with an assumed fixed limit.

---

## 31. Navigation and Direct-Hash Reliability

### Identified concern

Round 2 reported direct-hash navigation scenarios that fail to scroll to the intended section.

### Required improvements

- Test every section identifier.
- Test direct URL hashes.
- Test initial page loading with a hash.
- Test refresh behavior.
- Test browser back navigation.
- Test browser forward navigation.
- Test logo navigation.
- Test mobile navigation.
- Test sticky-header offsets.
- Test navigation after lazy-loaded components appear.
- Verify relative asset paths.
- Verify hosting base-path behavior.
- Evaluate native anchor navigation.

### Important constraint

Do not remove React Router until equivalent navigation behavior has been verified.

### Acceptance criteria

Every supported section link must navigate reliably under direct loading, ordinary interaction and browser history navigation.

---

## 32. React Lifecycle and Memory Efficiency

### Required improvements

- Review every useEffect.
- Review dependency arrays.
- Review asynchronous state updates.
- Review component unmount behavior.
- Review StrictMode behavior.
- Review matchMedia subscriptions.
- Review event listener cleanup.
- Review animation callbacks.
- Review timers.
- Review contact form asynchronous responses.
- Review Three.js resource disposal.
- Investigate repeated component mounting.
- Investigate retained objects.
- Investigate potential memory leaks.

### Verification requirements

Use actual browser diagnostics where available.

Do not claim that a memory leak exists solely because an object is cached or a component uses an effect.

Distinguish intentional caching from unintended retained memory.

---

## 33. Reproducible Performance Benchmarking

Round 2 improved the original benchmarking methodology by using fresh browser contexts and controlled cache conditions.

### Required benchmark metadata

Every future performance report must record:

- Git commit.
- Build configuration.
- Operating system.
- Hardware.
- Browser version.
- Viewport.
- Device pixel ratio.
- CPU throttling.
- Network latency.
- Download throughput.
- Upload throughput.
- Cache state.
- Test duration.
- Resource completion state.
- Measurement methodology.

### Required measurements

- TTFB.
- FCP.
- LCP.
- CLS.
- DOMContentLoaded.
- Window load.
- Resource request count.
- Transferred bytes.
- Decoded bytes.
- JavaScript execution time where available.
- Long tasks.
- WebGL context count.
- 3D resource completion.
- Interaction readiness.
- Memory consumption where measurable.

### Permanent constraint

Unavailable measurements must be marked unavailable.

Never report an unmeasured metric as zero.

---

## 34. Desktop Cold-Cache Performance

### Original Round 2 baseline

Three comparable desktop cold-cache runs were reported.

| Metric | Reported result |
|---|---:|
| Median TTFB | 7 ms |
| Median FCP | 2,848 ms |
| Median LCP | 2,848 ms |
| Total transfer | Approximately 20.75 MB |
| 3D resource requests | 57 |
| Final 3D resource completion | Approximately 4,014 ms |
| WebGL contexts | 16 |
| Typical measured long task | Approximately 71 ms |
| CLS | 0 |

### Identified problems

- Excessive initial bandwidth consumption.
- Slow initial rendering relative to local test conditions.
- Heavy decorative asset loading.
- Multiple WebGL initializations.
- Essential content and visual readiness occur at different times.

### Required improvements

- Reduce initial transfer substantially.
- Defer decorative 3D downloads.
- Prioritize essential content.
- Reduce JavaScript execution requirements.
- Optimize font loading.
- Improve resource-loading order.
- Reduce initial canvas initialization.
- Re-measure after each major optimization.

### Important limitation

These are local production-build measurements.

They do not establish actual production internet latency.

---

## 35. Mobile Cold-Cache Performance

### Original Round 2 baseline

| Metric | Reported result |
|---|---:|
| Median FCP | 2,564 ms |
| Median LCP | 2,564 ms |
| Total transfer | Approximately 4.93 MB |
| 3D resource requests | 4 |
| WebGL contexts | 8 |
| CLS | 0 |

### Identified problems

- Mobile resource transfer remains excessive for a professional portfolio.
- Multiple WebGL contexts remain active.
- Mobile-specific graphics reduction does not eliminate the resource problem.
- Physical-device performance remains unverified.

### Required improvements

- Reduce mobile initial transfer.
- Avoid unnecessary desktop-only downloads.
- Defer below-the-fold resources.
- Evaluate lightweight mobile visuals.
- Reduce mobile GPU initialization.
- Improve low-end device compatibility.
- Test physical Android and iOS devices where available.
- Test constrained mobile connections.
- Verify responsive functionality.

### Important limitation

These results originate from mobile browser emulation.

They must not be described as physical smartphone measurements.

---

## 36. Throttled Performance Baseline

### Desktop test configuration

| Setting | Value |
|---|---:|
| CPU slowdown | 4× |
| Network latency | 40 ms |
| Download throughput | 500,000 bytes/s |
| Upload throughput | 100,000 bytes/s |
| FCP | 4,172 ms |
| Recorded transfer | 7,951,409 bytes |
| Recorded 3D requests | 15 |
| Final observation | 22,655 ms, still loading |

### Mobile test configuration

| Setting | Value |
|---|---:|
| CPU slowdown | 4× |
| Network latency | 150 ms |
| Download throughput | 160,000 bytes/s |
| Upload throughput | 75,000 bytes/s |
| FCP | 4,184 ms |
| Recorded transfer | 859,695 bytes |
| Recorded 3D requests | 1 |
| Final observation | 6,481 ms |

### Key finding

Under constrained network conditions, desktop decorative 3D resources were still loading after approximately 22.6 seconds.

### Required improvements

- Make essential content independent of 3D completion.
- Avoid loading large decorative models automatically.
- Establish network-aware resource priorities.
- Evaluate optional 3D activation.
- Optimize mobile resource budgets.
- Reduce blocking font requests.
- Reduce initial JavaScript.
- Verify behavior under constrained CPU and network conditions.

### Important limitation

These were partial-load measurements.

The recorded transferred bytes do not represent completed full-page transfers.

Do not compare them directly with completed unthrottled transfer totals.

---

## 37. Warm-Cache Performance

### Reported sequential desktop visits

| Visit | FCP | Transfer | WebGL contexts |
|---|---:|---:|---:|
| First visit in context | 604 ms | 20,755,137 bytes | 16 |
| Second visit | 408 ms | 1,274,254 bytes | 16 |
| Third visit | 336 ms | 29,400 bytes | 16 |

### Key findings

Caching substantially reduces repeat-visit bandwidth.

However:

- JavaScript executes again.
- React initializes again.
- All 16 WebGL contexts are recreated.
- GPU initialization remains necessary.
- Cached assets do not eliminate rendering costs.

### Required improvements

- Improve static asset caching.
- Reduce JavaScript execution costs.
- Reduce repeated canvas initialization.
- Reduce GPU resource requirements.
- Investigate unnecessary initialization work.
- Measure cold and warm visits independently.
- Preserve accurate cache-state metadata.

### Important clarification

The 604 ms first-visit FCP from this particular sequential experiment must not replace the separate 2.848-second controlled cold-cache median.

The experiments used different conditions.

---

## 38. Main-Thread Execution and Long Tasks

### Reported measurements

Desktop cold-cache long-task durations:

- 61 ms.
- 71 ms.
- 75 ms.

A mobile cold-cache run recorded a long task of 134 ms.

### Potential contributors

- React initial rendering.
- Approximately 647 DOM nodes.
- Multiple React Three Fiber canvas mounts.
- Three.js JavaScript parsing and execution.
- SVG texture decoding.
- Animation initialization.
- Font-related loading delays.

Exact attribution was not fully verified.

### Required improvements

- Investigate main-thread activity using browser traces.
- Identify expensive JavaScript initialization.
- Identify expensive React rendering.
- Reduce unnecessary DOM complexity.
- Defer expensive components.
- Reduce initial canvas mounting.
- Investigate garbage collection.
- Reduce unnecessary synchronous work.
- Measure interaction responsiveness.

### Important constraint

Round 2 did not calculate official Lighthouse Total Blocking Time.

Long-task durations and DOMContentLoaded-based proxies must not be mislabeled as TBT.

Throttled long-task measurements remain unavailable because the relevant observer was not registered during that experiment.

---

## 39. Largest Contentful Paint Investigation

### Confirmed LCP element

The LCP element is the Hero text container in `Hero.jsx`, rather than the desktop computer model.

The measured element area was approximately 70,206 square pixels.

### Critical rendering dependencies

- Google Fonts stylesheet.
- Six external WOFF2 font requests.
- Main application CSS.
- React and vendor JavaScript.
- Three.js JavaScript.
- Framer Motion JavaScript.
- Application entry JavaScript.

The report measured approximately:

- 7.4 KB gzip CSS.
- 341 KB gzip across the four JavaScript chunks.

### Key finding

A successful LCP measurement indicates that the hero text has appeared.

It does not establish that:

- The computer model has finished rendering.
- All 3D assets have loaded.
- All animations have completed.
- The entire page is fully interactive.

### Required improvements

- Prioritize hero text rendering.
- Reduce dependencies required before visible content appears.
- Defer nonessential JavaScript.
- Optimize font loading.
- Evaluate static-first or prerendered essential content.
- Reduce animation-related visibility delays.
- Verify actual LCP element after redesign.
- Measure meaningful interaction readiness separately.

---

## 40. Initial Loading Versus Full Visual Readiness

### Reported warm-context timeline

| Time | Observed state |
|---|---|
| 587 ms | 16 canvases mounted; hero heading present |
| 1,205 ms | First 3D resource request completed |
| 1,749 ms | 54 3D requests completed |
| 3,886 ms | 57 3D requests completed |
| 4,394–6,443 ms | All observed canvases remain mounted |

### Reported cold desktop milestones

| Milestone | Approximate time |
|---|---:|
| HTML TTFB | 7 ms |
| Font CSS request starts | 65 ms |
| JavaScript requests start | 66 ms |
| DOMContentLoaded/load | 2,517 ms |
| FCP/LCP | 2,848 ms |
| Final 3D resource completion | 4,014 ms |

The values are reported summary measurements and should not be treated as one exact browser trace.

### Required improvements

- Render professional content first.
- Make navigation usable early.
- Load decorative visuals progressively.
- Avoid mounting all canvases immediately.
- Avoid unnecessary below-the-fold requests.
- Define separate readiness milestones.
- Verify interaction readiness through actual tests.
- Avoid equating the window load event with complete visual readiness.

---

## 41. Google Fonts and External Resource Optimization

### Identified concern

Google Fonts introduces external stylesheet and font-file requests into the loading path.

Six WOFF2 requests were observed.

### Required improvements

- Identify required font families.
- Identify required font weights.
- Remove unnecessary weights.
- Evaluate variable fonts.
- Evaluate font subsetting.
- Evaluate self-hosting.
- Verify font licensing.
- Use appropriate font-display behavior.
- Evaluate system-font alternatives.
- Avoid unnecessary font preloads.
- Verify fallback typography.
- Measure layout stability.
- Measure loading improvements.

### Important constraint

Do not change the visual identity solely to remove an external font request.

Typography decisions should be coordinated with the final design system.

---

## 42. Confirmed Production Hosting

### Production URL

https://hariombalang.netlify.app/

### Verified hosting provider

Netlify.

### Observed production response

- HTTP status: 200.
- Server: Netlify.
- HTML content length: 4,290 bytes.
- HSTS enabled.
- ETag present.
- Vary: Accept-Encoding.
- Netlify edge cache information present.
- Cache-Control: public,max-age=0,must-revalidate.

### Correction to Round 1

The currently identified production website is hosted on Netlify, not GitHub Pages.

The repository contains GitHub Pages deployment configuration, but that configuration does not establish the active production deployment method.

### Required improvements

- Verify Netlify project ownership.
- Verify the connected source repository.
- Verify the production branch.
- Verify the build command.
- Verify the publish directory.
- Verify Node.js requirements.
- Verify environment configuration.
- Verify deployment triggers.
- Verify deploy previews.
- Verify rollback procedures.
- Document the actual deployment architecture.

Do not change hosting providers without explicit approval.

---

## 43. Source and Deployment Repository Mismatch

### Observed repository configuration

| Source | Repository reference |
|---|---|
| Git remote origin | hariom710/hariombalang.git |
| package.json deployment script | hariom710/harry-portfolio.git |
| README repository reference | harry-portfolio.git |

Public GitHub API requests for the candidate repositories returned 404.

### Possible explanations

- Private repositories.
- Renamed repositories.
- Deleted repositories.
- Outdated repository references.
- Intentionally separate source and deployment repositories.

The actual explanation remains unknown.

### Required improvements

- Identify the authoritative repository.
- Identify the intended deployment repository.
- Verify repository visibility.
- Verify the correct production branch.
- Remove stale deployment scripts after confirmation.
- Correct README repository references.
- Document the active deployment process.
- Prevent accidental deployment to an obsolete destination.

### Important constraint

A public API 404 response does not independently prove that a repository was deleted.

---

## 44. Detached HEAD and Git Safety

### Observed Git state

The repository was inspected in a detached HEAD state.

Recorded commit:

7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99

The working tree was clean before and after Round 2.

### Identified concern

Implementation from a detached HEAD can complicate:

- Commit ownership.
- Branch history.
- Change tracking.
- Deployment source verification.
- Rollback procedures.
- Collaboration.

### Required improvements

Before implementation:

- Verify the authoritative development branch.
- Verify the intended production branch.
- Verify the current commit.
- Verify the working-tree state.
- Establish an appropriate implementation branch.
- Preserve existing history.
- Avoid overwriting unrelated changes.
- Document branch ownership.
- Verify the deployment branch relationship.

### Important constraint

Do not switch branches, create commits, reset history, push or deploy without appropriate authorization.

---

## 45. Production Build Mismatch

### Observed production asset comparison

The following production asset hashes matched the local build:

- Vendor JavaScript.
- Three.js JavaScript.
- Framer Motion JavaScript.
- Main CSS.

The application entry JavaScript did not match.

| Environment | Entry asset |
|---|---|
| Production | index-848b4e4c.js |
| Local build | index-e35aece5.js |

### Identified concern

The deployed application entry bundle differs from the locally inspected HEAD build.

### Possible explanations

- Different source commit.
- Different environment configuration.
- Different build configuration.
- Different build inputs.
- Stale deployment.
- Other build-time differences.

### Required improvements

- Identify the exact deployed commit.
- Verify Netlify build logs.
- Verify build environment.
- Verify environment variables without exposing secrets.
- Verify dependency lockfile.
- Verify build command.
- Verify reproducible output.
- Establish deployment traceability.
- Record the deployed commit for future releases.

### Important constraint

Do not assume the production deployment is outdated merely because the entry hash differs.

The cause must be verified.

---

## 46. Production Caching Optimization

### Observed cache policy

Cache-Control: public,max-age=0,must-revalidate.

This policy was observed for production responses, including fingerprinted assets.

### Identified concern

Fingerprint-based static assets can generally benefit from longer cache lifetimes because a content change produces a new filename.

The current policy requires revalidation rather than providing long-lived immutable caching.

### Required improvements

- Separate HTML caching from static asset caching.
- Evaluate long-lived caching for fingerprinted assets.
- Evaluate immutable caching for content-hashed resources.
- Preserve timely HTML updates.
- Review caching for unversioned public models.
- Avoid indefinitely caching resources whose URLs do not change.
- Verify ETag behavior.
- Verify CDN behavior.
- Verify repeat-visit performance.
- Verify deployment invalidation.

### Candidate policy

For appropriately fingerprinted static resources:

Cache-Control: public, max-age=31536000, immutable.

For the HTML entry document:

Use a policy that allows timely deployment updates and appropriate revalidation.

### Important constraint

Do not apply immutable caching indiscriminately to every file.

Unversioned models, HTML and other mutable resources require separate consideration.

---

## 47. Network and Production Latency

### Verified information

- Production website responds successfully.
- Netlify hosting is confirmed.
- HSTS is present.
- Cache and ETag information is present.

### Unverified information

- Complete DNS timing.
- Complete TLS handshake timing.
- TLS certificate-chain details.
- HTTP protocol details.
- Representative worldwide latency.
- Real-world mobile network performance.
- Production Lighthouse metrics.
- Production Core Web Vitals.
- Completed cold-cache WAN resource loading.

### Required improvements

- Measure production DNS resolution.
- Measure connection establishment.
- Measure TLS negotiation.
- Verify HTTP protocol behavior.
- Verify actual compression.
- Measure production TTFB.
- Measure CDN cache behavior.
- Measure production resource transfer.
- Measure production cold-cache loading.
- Measure production repeat visits.
- Evaluate representative geographic locations.
- Evaluate representative mobile network conditions.

### Important constraint

Local TTFB of 7 ms must not be interpreted as actual internet response latency.

---

## 48. Dead Code and Unused Assets

### Identified improvement opportunities

- Unused components.
- Unused data.
- Unused asset exports.
- Obsolete deployment configuration.
- Redundant dependency imports.
- Fast Refresh warnings.
- Outdated caniuse-lite data.
- Unused SMARTFARM.webp resource reported at approximately 352 KB.

### Required improvements

- Verify whether every suspected unused resource is genuinely unused.
- Verify references in source code.
- Verify dynamic references.
- Verify public-directory behavior.
- Remove confirmed unnecessary files.
- Remove unused imports.
- Remove obsolete exports.
- Remove obsolete configuration.
- Verify production build output.
- Measure actual build-size reduction.

### Important constraint

An unused file included in production output does not necessarily consume visitor bandwidth.

It consumes visitor bandwidth only when requested.

Report build-size savings and network-transfer savings separately.

---

## 49. Required Runtime Regression Tests

Future implementation must include appropriate regression coverage for:

### Graphics reliability

- Unavailable WebGL.
- Missing computer model.
- Missing Earth model.
- Missing texture.
- Invalid geometry.
- Graphics initialization failure.
- Context-loss fallback.

### Navigation

- Direct hash navigation.
- Section scrolling.
- Browser refresh.
- Browser back and forward.
- Mobile navigation.
- External links.

### Contact form

- Required fields.
- Invalid email.
- Whitespace-only input.
- Oversized input.
- Duplicate submission.
- Network failure.
- Service rejection.
- Success feedback.
- Accessible error feedback.

### Dependency modernization

- Application build.
- React rendering.
- Three.js compatibility.
- Animation behavior.
- Production asset loading.
- Browser console errors.

### Security configuration

- CSP compatibility.
- External resource restrictions.
- Required security headers.
- Contact form connection permissions.
- External link protections.

Actual contact messages must not be submitted during automated tests.

Use request interception or suitable mocks.

---

## 50. Corrections to Round 1

| Round 1 finding | Round 2 correction |
|---|---|
| 24 direct dependencies | Correct total is 25 |
| GitHub Pages deployment | Active production hosting is Netlify |
| Suspected stars geometry problem | Invalid coordinate-array length identified as root cause |
| Unknown WebGL texture source | SVG Decal textures identified as a source |
| Desktop LCP of 1.216 seconds | Not a reliable cold-cache baseline |
| Mobile and desktop comparisons | New controlled cold-cache baselines established |
| Sixteen WebGL contexts treated as a universal limit | Actual limits depend on browser and device |
| 42 vulnerabilities | 42 aggregated entries, approximately 79 advisories |
| Critical production vulnerability assumptions | Production-only audit reports zero critical entries |
| EmailJS configuration treated as secret | Public client identifiers may be intentionally exposed |
| Deployment repositories differ | Active repository relationship remains unresolved |
| Decorative graphics reliability | Whole-page failure confirmed when 3D fails |

### Additional clarification

The original Round 1 measurements remain historical observations.

They should not be deleted.

Round 2 provides stronger evidence and more controlled benchmarks for future comparisons.

---

## 51. Prioritized Engineering Risk Register

### P0 — Critical

No application-level P0 security defect was conclusively established during Round 2.

This does not mean the website is fully secure.

Potential critical risks require continued investigation and remediation.

### P1 — High

| Issue | Required action |
|---|---|
| Whole-page failure when 3D fails | Introduce error isolation and fallbacks |
| Desktop transfer of 20.75 MB | Reduce initial resource loading |
| Mobile transfer of 4.93 MB | Optimize mobile resources |
| Throttled loading exceeding 22 seconds | Defer expensive decorative assets |
| Sixteen desktop WebGL contexts | Reduce unnecessary rendering contexts |
| Missing robust WebGL recovery | Implement fallback behavior |
| EmailJS abuse controls unverified | Verify and strengthen provider controls |
| Relevant development security advisories | Patch and restrict exposure |
| Deployment source uncertainty | Verify authoritative build source before release |

### P2 — Medium

| Issue | Required action |
|---|---|
| Stars geometry NaN | Correct invalid geometry |
| SVG texture warnings | Correct or replace affected rendering |
| Production dependency advisories | Investigate reachability and remediate |
| 136 lint problems | Classify and resolve |
| Heavy dependency footprint | Remove or optimize unnecessary packages |
| Missing security headers | Configure appropriate protections |
| Direct-hash navigation defects | Correct section navigation |
| External link protections | Review opener and referrer behavior |
| Revalidation-only static caching | Improve fingerprinted asset caching |
| External font loading | Optimize font strategy |
| Excessive initialization work | Reduce JavaScript and canvas startup |

### P3 — Low

- Stale deployment metadata.
- Obsolete documentation.
- Unused assets.
- Unused components.
- Unused imports.
- Outdated caniuse-lite data.
- Minor Fast Refresh concerns.
- Naming inconsistencies.

Priorities are provisional and may change as additional investigation establishes impact.

---

## 52. Proposed Performance Targets

These targets supplement the preliminary targets in the Round 1 document.

| Metric | Round 2 baseline | Proposed objective |
|---|---:|---:|
| Desktop initial transfer | 20.75 MB | 500 KB or less, excluding optional deferred assets |
| Mobile initial transfer | 4.93 MB | 500 KB or less, excluding optional deferred assets |
| Desktop cold-cache FCP | 2.848 s | 1.8 s or less |
| Mobile cold-cache FCP | 2.564 s | 1.8 s or less |
| Desktop cold-cache LCP | 2.848 s | 2.5 s or less |
| Mobile cold-cache LCP | 2.564 s | 2.5 s or less |
| CLS | 0 in local tests | 0.1 or less |
| INP | Unavailable | 200 ms or less |
| TBT | Unavailable | 200 ms or less in representative lab tests |
| Desktop WebGL contexts | 16 | Minimize based on approved architecture |
| Mobile WebGL contexts | 8 | Minimize or eliminate where appropriate |
| Application-wide decorative failures | Confirmed | Zero |
| Critical exploitable vulnerabilities | Not established | Zero |
| ESLint errors | 109 | Zero |
| Unresolved ESLint warnings | 27 | Zero |
| Application console errors | Present | Zero |
| Broken section navigation | Present | Zero |

### Important constraints

- These are proposed engineering targets, not guaranteed outcomes.
- Real-world Core Web Vitals should be evaluated at the 75th percentile where sufficient field data is available.
- Local measurements must be compared under consistent conditions.
- Performance improvements must not compromise security or accessibility.
- The final resource budget depends on the approved architecture.

---

## 53. Recommended Implementation Order

The following order reflects the most important findings from Round 2.

### Stage A — Repository and deployment verification

- Identify authoritative source.
- Verify branch.
- Verify production deployment source.
- Establish rollback capability.

### Stage B — Reliability

- Isolate decorative failures.
- Introduce WebGL fallbacks.
- Correct stars geometry.
- Resolve confirmed texture defects.

### Stage C — Security

- Patch relevant dependency vulnerabilities.
- Verify EmailJS controls.
- Improve form validation.
- Improve external link security.
- Introduce tested security headers.

### Stage D — Loading performance

- Separate essential and decorative resources.
- Defer expensive JavaScript.
- Reduce 3D loading.
- Optimize fonts.
- Optimize images.
- Reduce initial transfer.

### Stage E — Rendering efficiency

- Reduce WebGL contexts.
- Improve resource lifecycle.
- Reduce repeated initialization.
- Optimize animations.
- Improve mobile resource efficiency.

### Stage F — Dependency and architecture modernization

- Remove unnecessary dependencies.
- Resolve duplicate versions.
- Modernize supported tooling.
- Improve component architecture.
- Resolve lint problems.

### Stage G — Hosting and caching

- Correct deployment documentation.
- Optimize static asset caching.
- Verify compression.
- Verify production latency.
- Establish deployment traceability.

### Stage H — Final verification

- Run regression tests.
- Re-run security audits.
- Re-run performance benchmarks.
- Verify accessibility.
- Verify production behavior after approved deployment.

This sequence is proposed and must be reconciled with subsequent investigations before implementation.

---

## 54. Outstanding Investigations

The following issues remain unresolved:

### Security

- Complete advisory-level exploitability.
- Actual EmailJS dashboard configuration.
- Provider-side abuse prevention.
- Strict CSP compatibility.
- Actual runtime execution of bundled eval-related code.

### Dependencies

- Final supported framework versions.
- Final React and Three.js compatibility matrix.
- Exact per-module bundle attribution.
- Actual savings from dependency removal.
- Safe deduplication opportunities.

### Graphics

- Exact browser-specific immutable-texture warning mechanism.
- GPU memory consumption.
- Context-loss behavior across physical devices.
- Actual off-screen rendering costs.
- Final 3D retention strategy.

### Performance

- Physical mobile device measurements.
- Complete cold-cache WAN benchmarks.
- Production Lighthouse scores.
- Official TBT.
- Speed Index.
- INP.
- Actual interaction readiness.
- Post-optimization performance deltas.

### Hosting

- Authoritative source repository.
- Intended development branch.
- Netlify production branch.
- Exact deployed commit.
- Cause of entry JavaScript hash mismatch.
- Whether separate repository references are intentional.
- DNS, TLS and HTTP protocol measurements.

### Architecture

- Final frontend architecture.
- Final rendering strategy.
- Final visual identity.
- Final asset budgets.
- Final implementation roadmap.

These uncertainties must remain explicitly documented until verified.

---

## 55. Permanent Engineering Requirements

Future developers and AI coding agents must follow these requirements:

- Essential content must never depend on decorative rendering.
- Graphics failures must remain isolated.
- Security advisories must be evaluated according to actual exposure.
- Development dependency risks must not be ignored.
- Public configuration must not be confused with private credentials.
- Client-side validation must not be treated as complete abuse prevention.
- Framework upgrades must be compatibility-driven.
- Dependency removal must be evidence-driven.
- Cold-cache and warm-cache benchmarks must remain separate.
- Local measurements must not be presented as real-world production measurements.
- Partial-load measurements must be identified clearly.
- Unavailable metrics must never be fabricated.
- Security headers must be tested before enforcement.
- Static asset caching must distinguish fingerprinted and mutable resources.
- Confirmed root causes must be corrected rather than hidden.
- Production deployments must be traceable to source commits.
- Git history must be preserved.
- No unauthorized commits, pushes or deployments.
- No real contact form submissions during automated testing.
- No unnecessary external services.
- No unnecessary tracking.
- No unnecessary dependencies.
- No unnecessary architectural complexity.
- Significant changes must be measurable, testable and reversible.

---

## 56. Final Round 2 Assessment

Round 2 established that the portfolio's most serious confirmed application defect is not simply its large size.

The entire website can become inaccessible when decorative 3D functionality fails.

The investigation also established that:

- The initial desktop transfer exceeds 20 MB.
- The initial mobile transfer approaches 5 MB.
- Constrained connections can leave decorative assets loading for more than 22 seconds.
- Multiple WebGL contexts increase initialization and resource costs.
- The stars geometry contains invalid coordinate allocation.
- SVG-based Decal textures contribute to WebGL warnings.
- Dependency security requires targeted remediation.
- Contact form abuse protections require provider-side verification.
- Production caching can be improved.
- The actual hosting provider is Netlify.
- Production deployment traceability remains incomplete.

The future portfolio should prioritize:

1. Reliability.
2. Security.
3. Fast access to essential content.
4. Low resource consumption.
5. Maintainable architecture.
6. Accessible interaction.
7. Professional visual presentation.
8. Reproducible deployment.

Decorative effects should enhance the professional experience rather than determine whether the website works.

---

## 57. Document Status

- Source: Investigation Round 2, Questions 51–100.
- Original baseline reference: 01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md.
- Investigation status: Round 2 completed.
- Total investigation questions completed: 100.
- Implementation status: Not started.
- Round 3 status: Not started.
- Source modifications: None reported.
- Dependency modifications: None reported.
- Configuration modifications: None reported.
- Git history modifications: None reported.
- Deployment modifications: None reported.
- Contact form submissions: None reported.
- Architecture decisions: Not finalized.
- Dependency migration decisions: Not finalized.
- Hosting migration decisions: Not finalized.
- Visual design decisions: Not finalized.
- Performance targets: Proposed.
- Engineering priorities: Provisional.
- Verification basis: OpenCode investigation report and subsequent technical assessment.

Preserve this document as a permanent historical investigation record.

Future investigation documents should record new evidence, corrections and additional requirements without silently changing these original measurements.

End of document.