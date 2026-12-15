# Hariom Balang Portfolio — Technical Audit and Improvement Requirements

## 1. Document Purpose

This document records the technical findings, identified weaknesses, recommended improvements and engineering requirements derived from Investigation Round 1 (Questions 1–50).

It serves as permanent project knowledge for future developers and AI coding agents.

All measurements represent the original website before optimization. Future improvements should be compared against this baseline.

This document does not authorize immediate implementation.

## 2. Current Technical Health

| Metric | Original baseline |
|---|---:|
| Dependency vulnerabilities | 42 |
| Critical vulnerabilities | 2 |
| High-severity vulnerabilities | 22 |
| Moderate vulnerabilities | 17 |
| Low-severity vulnerabilities | 1 |
| Desktop first-visit transfer | 19.8 MiB |
| ESLint problems | 136 |
| ESLint errors | 109 |
| ESLint warnings | 27 |
| Production build size | 22.23 MB |
| Generated production files | 104 |
| Desktop WebGL contexts | 16 |
| Mobile WebGL contexts | 8 |
| Local desktop LCP | 1.216 seconds |
| Uncompressed JavaScript | 1.203 MB |

These measurements were reported by OpenCode during repository inspection and local production-preview testing.

They must not be interpreted as independently verified real-world production performance.

## 3. Production Build Composition

| Resource | Size | Percentage |
|---|---:|---:|
| Desktop computer model | 15.08 MB | 67.84% |
| Earth model | 2.88 MB | 12.96% |
| Remaining build assets | 4.27 MB | 19.20% |
| Total | 22.23 MB | 100% |

Approximately 80.8% of the production build consists of public assets, predominantly 3D resources.

### Identified problems

- Excessively large 3D assets.
- High first-visit bandwidth consumption.
- Decorative resources dominate the production build.
- Potentially unnecessary resources are loaded before users need them.
- Slow connections may experience significant loading delays.
- Large assets increase mobile data consumption.
- Large production assets increase hosting bandwidth requirements.

### Required improvements

- Reduce the total production build size.
- Optimize or replace oversized 3D models.
- Remove verified unused assets.
- Compress textures and images.
- Implement appropriate lazy loading.
- Separate essential website resources from decorative resources.
- Avoid downloading below-the-fold assets during initial navigation.
- Establish measurable asset-size budgets.
- Preserve visual quality where it provides meaningful professional value.

## 4. JavaScript Bundle Optimization

### Original JavaScript composition

| Bundle | Uncompressed size |
|---|---:|
| Three.js ecosystem | 879.0 KB |
| React and vendor | 152.6 KB |
| Framer Motion | 96.5 KB |
| Application code | 74.9 KB |
| Total | 1,203 KB |

The Three.js ecosystem represents approximately 73.1% of the uncompressed JavaScript bundle.

### Identified problems

- Excessive JavaScript required for decorative functionality.
- Heavy 3D dependencies.
- Potentially ineffective code splitting.
- Unnecessary initial loading of below-the-fold components.
- Potentially redundant libraries.
- Increased JavaScript parsing and execution costs.

### Required improvements

- Investigate dependency-level bundle contributions.
- Improve tree shaking.
- Optimize manual chunk configuration.
- Introduce meaningful dynamic imports.
- Lazy-load expensive components.
- Prevent unnecessary 3D JavaScript from blocking initial rendering.
- Replace lightweight functionality with native browser APIs or CSS where appropriate.
- Remove verified unused dependencies.
- Reduce duplicate dependency versions where safe.
- Measure raw, gzip and Brotli bundle sizes.
- Measure actual browser execution costs rather than relying exclusively on file sizes.

Dependency removal must be justified by measurable benefits and compatibility requirements.

## 5. Three.js and WebGL Optimization

### Original architecture

The website uses Three.js, React Three Fiber, Drei and multiple independent WebGL canvases.

Major decorative elements include:

- Desktop computer model.
- Earth model.
- Technology balls.
- Animated stars.

### Original desktop computer model

| Metric | Value |
|---|---:|
| Model resources | 15.08 MB |
| Mesh primitives | 685 |
| Materials | 86 |
| Texture images | 51 |

### Identified problems

- Excessively complex desktop computer model.
- Multiple independent WebGL contexts.
- Potentially high GPU memory consumption.
- Potentially unnecessary off-screen rendering.
- High initialization costs.
- WebGL texture warnings.
- Geometry calculation errors.
- Increased resource requirements on low-end devices.
- Decorative graphics may negatively affect usability.

### Required improvements

- Investigate every canvas independently.
- Reduce unnecessary WebGL contexts.
- Evaluate shared-canvas architecture.
- Evaluate instanced meshes for repeated objects.
- Replace technology balls with lightweight alternatives if appropriate.
- Reduce geometry complexity.
- Reduce material count.
- Optimize texture dimensions.
- Investigate Draco and Meshopt geometry compression.
- Investigate KTX2/Basis Universal texture compression.
- Evaluate compressed GLB assets.
- Compare compression savings against decoder overhead.
- Implement viewport-based loading.
- Suspend unnecessary off-screen rendering.
- Respect browser visibility changes.
- Use appropriate device pixel ratios.
- Evaluate demand-based rendering.
- Dispose of unused geometries, textures, materials and controls.
- Provide non-WebGL fallbacks.
- Ensure decorative graphics cannot prevent access to essential content.

### Important constraint

Sixteen WebGL contexts are a resource-efficiency concern, but sixteen is not a universal browser context limit.

Actual limits depend on browser implementation, device, GPU and available resources.

The final decision to retain, optimize, replace or remove each 3D element requires further investigation and owner approval.

## 6. Stars Geometry Error

### Observed error

THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN.

### Suspected cause

The stars implementation uses a Float32Array containing 5,000 values with a coordinate stride of 3.

A valid three-dimensional position requires three coordinate values:

- X
- Y
- Z

The value 5,000 is not divisible by 3.

This creates a strong possibility of incomplete coordinate data.

### Required improvements

- Isolate the exact source of the NaN error.
- Inspect the maath random generation implementation.
- Verify BufferAttribute counts.
- Validate position array lengths.
- Verify all generated coordinates are finite numbers.
- Ensure coordinate array length equals point count multiplied by coordinate stride.
- Correct the underlying geometry generation problem.
- Add a regression test for valid geometry.
- Verify that the error no longer appears in browser consoles.

Do not merely suppress the error or disable frustum culling without correcting the underlying problem.

At the conclusion of Round 1, the suspected root cause still required verification.

## 7. WebGL Texture Warnings

### Identified problems

The original website produces WebGL texture-related warnings.

Potential causes requiring investigation include:

- SVG images used as textures.
- Invalid or incompatible image data.
- Texture initialization timing.
- Three.js and Drei compatibility.
- Browser-specific rendering behavior.
- GPU and graphics backend differences.

### Required improvements

- Identify the exact affected textures.
- Identify the responsible canvas and component.
- Reproduce warnings consistently.
- Investigate texture format compatibility.
- Validate image dimensions and loading behavior.
- Evaluate replacing problematic SVG textures with suitable alternatives.
- Verify rendering across supported browsers.
- Eliminate confirmed application-generated WebGL warnings.

Do not assume every browser-generated graphics warning represents an application defect.

## 8. Dependency Security

### Original vulnerability baseline

| Severity | Count |
|---|---:|
| Critical | 2 |
| High | 22 |
| Moderate | 17 |
| Low | 1 |
| Total | 42 |

### Identified problems

- Outdated dependencies.
- Reported security advisories.
- Potentially vulnerable transitive dependencies.
- Potential development and build-system exposure.
- Possible redundant dependencies.
- Dependency compatibility concerns.

### Required improvements

- Generate a complete vulnerability inventory.
- Identify exact advisory identifiers.
- Identify affected dependency versions.
- Trace dependency paths.
- Separate direct and transitive dependencies.
- Separate development and production exposure.
- Determine whether vulnerable functionality is reachable.
- Identify patched versions.
- Remove unnecessary vulnerable dependencies.
- Upgrade dependencies in controlled stages.
- Preserve lockfile integrity.
- Verify reproducible dependency installation.
- Run regression tests after every major upgrade.
- Re-run security audits after remediation.
- Establish automated dependency security checks.

### Important constraints

The existence of 42 audit entries does not prove that the website has 42 exploitable vulnerabilities.

Actual risk depends on affected functionality, execution environment, reachability and attack prerequisites.

Do not run npm audit fix --force without reviewing the proposed changes.

Do not upgrade every dependency to its newest major version without verifying compatibility.

## 9. Dependency Inventory Accuracy

### Identified inconsistency

The Round 1 report states that there are 24 direct dependencies while listing:

- 13 production dependencies.
- 12 development dependencies.

These counts total 25.

### Required improvements

- Reconcile package.json and package-lock.json.
- Verify installed versions.
- Determine the exact direct dependency count.
- Identify duplicate package versions.
- Identify unused dependencies.
- Verify peer dependency requirements.
- Document the purpose of each dependency.
- Maintain an accurate dependency inventory.

Do not base architecture decisions on inconsistent dependency counts.

## 10. Technology Stack Modernization

### Existing foundation

- React 18.
- Vite 4.
- Tailwind CSS 3.
- Framer Motion.
- Three.js.
- React Three Fiber.
- Drei.
- React Router.
- React Tilt.
- React Icons.
- React Simple Typewriter.
- React Vertical Timeline.
- EmailJS.

### Required improvements

- Evaluate supported React versions.
- Evaluate supported Vite versions.
- Evaluate Tailwind modernization.
- Verify React Three Fiber and Drei compatibility.
- Verify Three.js compatibility.
- Evaluate lightweight animation alternatives.
- Investigate whether React Router is necessary for a single-page portfolio.
- Evaluate replacing unnecessary third-party libraries.
- Prefer native browser functionality where practical.
- Document compatibility requirements.
- Establish a controlled migration strategy.

### Important constraint

A newer framework version does not automatically provide better website performance.

Technology migrations must be justified by security, compatibility, performance, maintainability or required functionality.

No final framework migration decision was approved during Round 1.

## 11. ESLint and Code Quality

### Original baseline

- 136 total problems.
- 109 errors.
- 27 warnings.

### Identified problems

- Unused imports and variables.
- Potential React implementation issues.
- Potential hook-related problems.
- Inconsistent code organization.
- Potential lint configuration incompatibility with Three.js JSX.
- Fast Refresh concerns.
- Dead or obsolete code.

Individual lint findings require classification before remediation.

### Required improvements

- Resolve genuine code defects.
- Remove verified unused imports and variables.
- Review React Hooks rules.
- Correct component lifecycle issues.
- Improve ESLint configuration.
- Account for React Three Fiber JSX properties.
- Resolve Fast Refresh issues where appropriate.
- Remove verified dead code.
- Improve code consistency.
- Establish automated lint checks.
- Require a passing lint command before production releases.

Do not disable important lint rules globally simply to obtain a passing result.

## 12. Frontend Architecture

### Identified improvement opportunities

- Heavy components.
- Static imports of expensive functionality.
- Centralized and locally duplicated content.
- Shared animation wrappers.
- Unnecessary coupling between presentation and animation.
- Potentially redundant routing infrastructure.
- Unused components and exports.

### Required improvements

- Establish clear component responsibilities.
- Separate content, presentation and interaction logic.
- Create reusable UI primitives where justified.
- Simplify component hierarchies.
- Centralize repeated portfolio data.
- Avoid unnecessary global state.
- Optimize expensive React renders.
- Review effect dependencies and cleanup.
- Remove obsolete components.
- Review SectionWrapper architecture.
- Improve module boundaries.
- Establish consistent file and directory conventions.
- Keep essential portfolio content independent of decorative functionality.

Avoid unnecessary abstraction and premature architecture complexity.

## 13. Loading Performance

### Identified problems

- Large initial resource transfer.
- Heavy JavaScript bundles.
- Large 3D model downloads.
- Potentially unnecessary eager loading.
- External resource dependencies.
- Unverified resource-loading priorities.
- Incomplete real-world performance measurements.

### Required improvements

- Optimize the critical rendering path.
- Prioritize essential HTML, CSS and visible content.
- Defer nonessential JavaScript.
- Lazy-load below-the-fold resources.
- Implement appropriate image-loading priorities.
- Avoid unnecessary preloading.
- Reduce render-blocking resources.
- Optimize font loading.
- Minimize unnecessary third-party requests.
- Reduce JavaScript execution time.
- Reduce main-thread blocking.
- Improve perceived loading performance.
- Ensure navigation and essential content become usable before decorative resources finish loading.

## 14. Network Latency and Caching

### Identified limitations

Round 1 mobile and desktop results were not directly comparable because their cache conditions differed.

Some throttled tests used warm caches.

Actual production hosting latency, compression and cache behavior remained unverified.

### Required improvements

- Establish repeatable cold-cache benchmarks.
- Establish separate warm-cache benchmarks.
- Test desktop and mobile consistently.
- Use controlled network throttling.
- Record exact bandwidth and latency settings.
- Investigate production TTFB.
- Investigate DNS and TLS overhead.
- Verify HTTP compression.
- Verify cache-control headers.
- Use long-lived caching for fingerprinted static assets where supported.
- Avoid inappropriate long-lived caching of the HTML entry document.
- Investigate unnecessary request waterfalls.
- Reduce cross-origin connections.
- Measure actual transferred bytes.
- Verify production behavior after deployment.

Do not compare warm-cache measurements directly against cold-cache measurements.

## 15. EmailJS Security and Contact Form

### Identified problems

EmailJS configuration is embedded in the frontend.

The contact form introduces potential abuse and third-party privacy concerns.

### Required improvements

- Identify public and private configuration values.
- Ensure private credentials are never included in frontend bundles.
- Review EmailJS account security settings.
- Verify permitted website origins.
- Investigate CAPTCHA or supported abuse-prevention controls.
- Implement appropriate input validation.
- Prevent accidental duplicate submissions.
- Implement submission loading states.
- Improve success and error messages.
- Review message-length restrictions.
- Handle network failures gracefully.
- Review account quotas and spam risks.
- Document third-party data transmission.

### Important security clarification

Vite environment variables prefixed with VITE_ are exposed to the client-side application.

Moving EmailJS configuration into VITE_ environment variables may improve configuration management but does not make those values secret.

Public EmailJS identifiers are not automatically security vulnerabilities.

Client-side validation and rate limiting alone cannot provide reliable protection against automated abuse.

## 16. JavaScript Security and eval Warnings

### Identified concern

The production build reports warnings involving eval usage in dependencies.

### Required improvements

- Identify the exact packages responsible.
- Determine whether affected code appears in the production bundle.
- Determine whether the relevant functionality executes.
- Investigate security implications.
- Investigate Content Security Policy compatibility.
- Upgrade or replace affected dependencies where justified.
- Avoid unnecessary unsafe-eval permissions.

### Important constraint

The presence of eval in a build warning or bundled dependency does not independently prove that exploitable code executes in production.

Security decisions require evidence of actual exposure and reachability.

## 17. Deployment Architecture

### Identified concern

The source repository and configured deployment repository differ.

This may be intentional, but it requires verification.

### Required improvements

- Identify the authoritative source repository.
- Identify the intended production branch.
- Identify the actual hosting provider.
- Verify the production URL.
- Verify the deployment repository.
- Verify the build command.
- Verify the production output directory.
- Verify Vite base-path configuration.
- Verify deployment automation.
- Verify HTTPS behavior.
- Verify cache and compression headers.
- Verify available security headers.
- Establish deployment rollback procedures.
- Prevent accidental deployment from an incorrect branch or repository.

Do not change hosting providers or deployment configuration until the existing architecture is understood.

## 18. Navigation and Routing

### Identified improvement opportunities

- Potentially unnecessary React Router usage.
- Inconsistent section identifiers.
- Work navigation and project-section naming inconsistencies.
- Potential anchor and scrolling problems.
- Possible deployment subdirectory complications.

### Required improvements

- Audit all navigation links.
- Verify every section ID.
- Correct confirmed anchor mismatches.
- Verify direct hash navigation.
- Verify refresh behavior.
- Verify browser back and forward navigation.
- Ensure fixed headers do not obscure section headings.
- Improve mobile navigation.
- Verify relative asset paths.
- Evaluate whether native anchor navigation is sufficient.
- Preserve compatibility with the intended hosting architecture.

## 19. Asset Management

### Identified improvement opportunities

- Oversized 3D models.
- Large textures.
- Potentially unused images.
- Potentially unused public assets.
- Unused asset exports.
- Unverified image optimization.
- External font dependencies.

### Required improvements

- Create a complete asset inventory.
- Record asset dimensions, formats and sizes.
- Identify actual usage locations.
- Identify unused and duplicate assets.
- Remove assets only after verifying they are unnecessary.
- Optimize image compression.
- Evaluate WebP and AVIF where appropriate.
- Use responsive images where beneficial.
- Specify image dimensions to reduce layout shifts.
- Optimize SVG assets.
- Optimize font weights and subsets.
- Review font licensing before self-hosting.
- Establish asset-size budgets.

## 20. Animation Efficiency

### Existing animation systems

- Framer Motion.
- Three.js animations.
- CSS animations.
- React Tilt.
- Typewriter effects.

### Identified concerns

Multiple animation systems may increase JavaScript execution, GPU activity and visual complexity.

### Required improvements

- Inventory every animation.
- Identify continuously running animations.
- Remove unnecessary animation workloads.
- Avoid expensive layout-triggering animations.
- Prefer transform and opacity where appropriate.
- Reduce simultaneous animation activity.
- Suspend off-screen decorative animations.
- Respect prefers-reduced-motion.
- Evaluate native CSS alternatives.
- Ensure animations do not delay access to essential content.
- Maintain smooth interactions on low-end devices.

Animation quality must be evaluated alongside professional appearance, accessibility and resource consumption.

## 21. Responsive Design and Mobile Efficiency

### Identified concerns

The website uses mobile-specific rendering conditions, including reduced 3D functionality.

The effectiveness of these optimizations requires further measurement.

### Required improvements

- Verify all responsive breakpoints.
- Test small mobile screens.
- Test tablets.
- Test desktop and ultrawide displays.
- Test mobile landscape orientation.
- Prevent horizontal overflow.
- Prevent clipped content.
- Improve mobile navigation.
- Optimize touch targets.
- Avoid hover-dependent interactions.
- Reduce unnecessary mobile asset downloads.
- Provide lightweight alternatives to expensive desktop graphics.
- Ensure all professional information remains accessible on mobile.
- Verify behavior during viewport resizing.

## 22. Accessibility Requirements

These are future improvement requirements rather than fully verified Round 1 accessibility defects.

- Use semantic HTML.
- Maintain a logical heading hierarchy.
- Provide accessible names for interactive controls.
- Support keyboard navigation.
- Provide visible focus indicators.
- Maintain sufficient color contrast.
- Provide appropriate alternative text.
- Hide purely decorative graphics from assistive technologies.
- Respect reduced-motion preferences.
- Support browser zoom and text enlargement.
- Provide accessible contact form labels and errors.
- Ensure non-WebGL users can access all essential information.
- Target WCAG 2.2 AA compliance.
- Verify accessibility through automated and manual testing.

## 23. SEO and Professional Discoverability

### Existing foundation

The website includes SEO metadata and Person structured data.

### Required improvements

- Audit page titles and descriptions.
- Verify canonical URLs.
- Verify Open Graph metadata.
- Verify social sharing previews.
- Validate structured data.
- Review robots.txt and sitemap requirements.
- Ensure important content is discoverable by search engines.
- Investigate client-side rendering limitations.
- Evaluate prerendering or static-first architecture if justified.
- Verify production indexing.
- Remove broken links.
- Ensure resume and professional profile links remain accessible.
- Maintain accurate professional information.

## 24. Maintainability and Testing

### Required improvements

- Establish consistent code organization.
- Maintain accurate project documentation.
- Document architecture decisions.
- Document dependency requirements.
- Document deployment procedures.
- Introduce appropriate automated tests.
- Add regression tests for confirmed defects.
- Test navigation and responsive behavior.
- Test contact form validation without sending real messages.
- Test failure of decorative assets.
- Test WebGL fallback behavior.
- Establish automated build verification.
- Establish lint verification.
- Establish security audit checks.
- Establish performance regression checks.
- Establish continuous integration where appropriate.

Do not introduce unnecessary dependencies or testing infrastructure without evaluating maintenance costs.

## 25. Problems and Limitations in the Round 1 Report

| Finding | Required correction or verification |
|---|---|
| Stars geometry NaN | The 5,000-value array with stride 3 is a strong suspect, but the exact error source must be isolated. |
| WebGL context limit | Context limits vary across browsers, GPUs and devices. |
| Security vulnerabilities | Advisory counts do not establish actual exploitability. |
| EmailJS environment variables | VITE_ variables remain publicly accessible after bundling. |
| Mobile performance | Cached mobile measurements cannot be compared directly with first-visit desktop measurements. |
| Network throttling | Some previous throttled tests used warm caches. |
| Dependency count | Reported dependency totals are inconsistent. |
| Deployment | Different source and deployment repositories may be intentional. |
| JavaScript security | Build-time eval warnings do not prove vulnerable runtime execution. |
| Production performance | Actual deployed website headers, latency and caching remain unverified. |

Future agents must not treat these unresolved findings as confirmed facts.

## 26. Proposed Performance Targets

The following targets are preliminary engineering objectives. They must be validated against the final architecture and real-world hosting conditions.

| Metric | Original baseline | Proposed target |
|---|---:|---:|
| Production build | 22.23 MB | Reduce substantially; final budget after architecture selection |
| Initial desktop transfer | 19.8 MiB | 500 KB or less, excluding optional deferred 3D assets |
| Raw JavaScript | 1.203 MB | Reduce substantially |
| LCP | 1.216 s local | 2.5 s or less under representative real-world conditions |
| INP | Not verified | 200 ms or less |
| CLS | Not established here | 0.1 or less |
| FCP | Not established here | 1.8 s or less |
| TTFB | Not verified | 800 ms or less |
| TBT | Not established here | 200 ms or less in representative lab testing |
| Lighthouse Performance | Not verified | 95–100 |
| Lighthouse Accessibility | Not verified | 100 |
| Lighthouse Best Practices | Not verified | 100 |
| Lighthouse SEO | Not verified | 100 |
| Critical exploitable vulnerabilities | Not established | 0 |
| ESLint errors | 109 | 0 |
| ESLint warnings | 27 | 0 unresolved |
| Application console errors | Present | 0 |
| Broken internal links | Not fully verified | 0 |

Lighthouse scores are diagnostic targets, not guarantees of real-world performance or complete accessibility compliance.

Core Web Vitals should ultimately be evaluated using representative field data where available.

## 27. Preliminary Improvement Priorities

### P0 — Critical

- Investigate reported critical security advisories.
- Prevent any confirmed failure that makes essential portfolio content inaccessible.
- Verify authoritative repository and deployment configuration before production changes.

P0 classification must be confirmed using actual impact and exposure.

### P1 — High

- Reduce excessive initial resource transfer.
- Optimize the 15.08 MB computer model.
- Optimize the 2.88 MB Earth model.
- Reduce unnecessary WebGL contexts.
- Correct the NaN geometry error.
- Resolve confirmed WebGL texture defects.
- Address relevant dependency security vulnerabilities.
- Improve contact form security.
- Establish accurate performance benchmarks.
- Improve loading architecture.
- Establish reliable fallback behavior.

### P2 — Medium

- Improve React component architecture.
- Reduce JavaScript bundle size.
- Modernize dependencies safely.
- Resolve lint findings.
- Optimize animations.
- Improve caching.
- Improve responsive behavior.
- Improve accessibility.
- Improve navigation.
- Improve SEO.
- Remove verified unused assets and dependencies.
- Introduce automated regression testing.

### P3 — Low

- Improve naming consistency.
- Improve documentation.
- Remove obsolete comments.
- Refine folder organization.
- Improve minor visual inconsistencies.
- Simplify unnecessary abstractions.

Priorities remain provisional until further investigation establishes actual impact.

## 28. Proposed Implementation Roadmap

Implementation should begin only after sufficient investigation and owner approval.

| Phase | Focus |
|---|---|
| Phase 0 | Complete technical investigation |
| Phase 1 | Security and dependency remediation |
| Phase 2 | Architecture and code organization |
| Phase 3 | Loading performance and latency |
| Phase 4 | React rendering and memory efficiency |
| Phase 5 | Three.js, WebGL and GPU optimization |
| Phase 6 | Design system |
| Phase 7 | UI/UX improvements |
| Phase 8 | Professional content and recruiter experience |
| Phase 9 | Accessibility and responsive design |
| Phase 10 | SEO and discoverability |
| Phase 11 | Contact form security and reliability |
| Phase 12 | Hosting, caching and deployment optimization |
| Phase 13 | Testing and continuous integration |
| Phase 14 | Final technical verification |
| Phase 15 | Approved deployment and post-deployment verification |

The order may change based on subsequent investigation findings.

## 29. Permanent Engineering Principles

Future developers and AI coding agents must follow these principles:

- Security must not be sacrificed for performance.
- Essential functionality must not depend on decorative graphics.
- Optimize based on evidence rather than assumptions.
- Prefer lightweight solutions where functionality is equivalent.
- Avoid unnecessary dependencies.
- Avoid unnecessary architectural complexity.
- Preserve professional content accuracy.
- Maintain responsive and accessible behavior.
- Evaluate performance on both desktop and mobile.
- Measure improvements against the original baseline.
- Verify changes through appropriate regression tests.
- Do not suppress errors instead of correcting root causes.
- Do not fabricate benchmark results.
- Do not expose private credentials.
- Do not perform unnecessary technology migrations.
- Do not remove meaningful features without evaluating alternatives.
- Do not change hosting without understanding the current deployment.
- Do not commit, push or deploy without appropriate authorization.
- Document significant architectural decisions.
- Report unresolved issues and implementation limitations.

## 30. Outstanding Investigation Requirements

The following areas require further investigation:

- Actual vulnerability exploitability.
- Safe dependency upgrade combinations.
- Exact stars geometry error source.
- Exact WebGL texture warning sources.
- WebGL context lifecycle.
- GPU and memory consumption.
- Accurate cold-cache performance.
- Accurate mobile performance.
- Real-world production latency.
- Production caching and compression.
- Hosting configuration.
- Deployment repository relationship.
- EmailJS account security settings.
- Component-level rendering costs.
- Asset optimization feasibility.
- Accessibility compliance.
- Browser compatibility.
- Final visual design direction.
- Final 3D retention strategy.
- Final architecture selection.
- Automated testing requirements.

## 31. Final Round 1 Assessment

The primary optimization opportunity is reducing the website's dependence on expensive decorative 3D functionality.

The desktop computer model, Earth model and Three.js ecosystem account for a substantial portion of the website's resource consumption.

However, performance optimization alone is insufficient.

The website also requires improvements in security, dependency management, runtime reliability, architecture, accessibility, responsive behavior, professional presentation, SEO, deployment and maintainability.

The objective is to transform the existing portfolio into a fast, secure, reliable, resource-efficient and professionally designed website without unnecessarily sacrificing meaningful functionality.

## 32. Document Status

- Source: Investigation Round 1, Questions 1–50.
- Investigation status: Round 1 completed.
- Implementation status: Not started.
- Measurements: Original pre-optimization baseline.
- Recommendations: Proposed, pending further investigation.
- Architecture decisions: Not finalized.
- Visual design decisions: Not finalized.
- Hosting decisions: Not finalized.
- Verification: Based on the OpenCode report and subsequent technical analysis of Round 1.

This document must remain a historical baseline. Subsequent investigation documents should record additional findings and corrections rather than silently overwriting the original measurements.

End of document.