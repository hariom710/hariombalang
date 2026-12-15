# **03 — Architecture and Rendering Improvements**

**Document:** `03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md`\
**Project:** Hariom Balang Portfolio Website\
**Audit coverage:** Questions 101–150\
**Overall investigation progress:** 150/300 questions\
**Status:** Investigation completed; implementation pending\
**Baseline commit:** `7f3a0c9`

Overall audit progress

**50%**

Three of a maximum of six investigation rounds completed.

## **1. Executive summary**

The third investigation establishes that the portfolio's biggest architectural problem is the tight coupling between essential professional content and resource-intensive decorative graphics.

The website requires significant improvements in rendering efficiency, graphics failure isolation, responsive design, accessibility, asset delivery and component organization. However, the findings do not currently justify a complete framework migration or codebase rewrite.

The recommended approach is to retain React and Vite, improve the existing architecture, make 3D graphics optional and independently recoverable, and progressively optimize the website using reproducible benchmarks.

## **2. Current performance baseline**

Desktop initial transfer

# **20.75 MB**

Excessive initial resource loading

Mobile initial transfer

# **4.93 MB**

Significant mobile bandwidth cost

Desktop WebGL contexts

# **16**

Mobile WebGL contexts

# **8**

React commits in first 6 seconds

# **327**

Draw calls in first 6 seconds

# **1,835**

Mobile horizontal overflow

# **36 px**

Animations under reduced-motion

# **58**

These are reported local investigation measurements, not independently verified production metrics.&#x20;

Pasted text(5).txt

Pasted text(5).txt

Pasted text(5).txt

Pasted text(5).txt



## **3. Architectural health assessment**

Qualitative engineering assessment — not Lighthouse scores

Graphics failure resilience

Critical

Asset delivery

Poor

GPU resource efficiency

Poor

Accessibility

Needs major improvement

Responsive design

Needs improvement

Navigation reliability

Needs improvement

Component organization

Acceptable

State management

Good

Measured text contrast

Good

Cross-browser compatibility

Unverified

## **4. Critical failure — 3D graphics can crash the entire website**

**Priority: P0 — fix before other architectural optimizations.**

The investigation confirmed that blocking a required GLTF model or disabling WebGL results in the entire page becoming blank. Both the main heading and contact form disappear.&#x20;

Pasted text(5).txt



Current failure architecture

### **Required remediation**

- Independent React error boundaries around each 3D component.
- WebGL capability detection.
- Static image fallbacks for all important graphics.
- Model and texture loading error handling.
- WebGL context-loss and restoration handling.
- Bounded retries for transient resource failures.
- Essential content rendered independently of optional graphics.
- Graceful degradation for unsupported devices.

**Acceptance criterion:** Every professional section, navigation link, resume link and contact form must remain functional even when every 3D resource fails.

## **5. Recommended frontend architecture**

The architecture should follow progressive enhancement: content first, visual effects second.

| Architecture option                             | Migration risk | Decision                    |
| ----------------------------------------------- | -------------- | --------------------------- |
| Incremental React SPA improvements              | Low            | Recommended now             |
| Rebuild presentation using React/Vite           | Medium         | Consider during UI/UX phase |
| Static-first rendering with interactive islands | High           | Evaluate after optimization |
| Complete framework migration                    | High           | Not currently justified     |

A static-first approach could eventually improve SEO and no-JavaScript resilience, but the investigation has not produced a prototype or measured its benefits.&#x20;

Pasted text(5).txt



## **6. WebGL and GPU optimization**

### **Current WebGL context distribution**

Desktop — 16 contexts

Technology balls

**13**

Desktop computer

**1**

Stars

**1**

Earth

**1**

Mobile — 8 contexts

Proposed desktop architecture — maximum 3 independent contexts

# **81.25% potential reduction**

Assuming technology balls are replaced with static icons.

### **6.1 Individual graphics decisions**

| Graphic          | Current problem                           | Recommended action                          |
| ---------------- | ----------------------------------------- | ------------------------------------------- |
| Desktop computer | 15.08 MB model                            | Retain, compress and lazy-load              |
| Earth            | 2.88 MB and continuous rotation           | Optimize or replace with static visual      |
| Technology balls | 13 independent contexts                   | Replace with premium SVG icons              |
| Stars            | Invalid geometry and continuous rendering | Correct geometry and suspend when invisible |
| Canvas loader    | Multiple loading instances                | Standardize lightweight fallback            |

These recommendations preserve the website's distinctive visual identity while reducing unnecessary resource consumption. Final removal or replacement of existing graphics requires owner approval.&#x20;

Pasted text(5).txt



### **6.2 Frame rendering optimization**

The current application continues performing graphics work even when some canvases are outside the visible viewport.

### **Background rendering measurements**

Draw calls per three-second observation window

Foreground

**434**

Background tab

**50**

Foreground restored

**433**

The reduction is attributed to browser throttling, not application-controlled suspension.

Required improvements include IntersectionObserver-based visibility detection, explicit hidden-tab suspension, demand-based rendering, adaptive pixel density, reduced-motion support and correct disposal of unused graphics resources.

GPU utilization, thermal behavior and actual power consumption remain unmeasured.&#x20;

Pasted text(5).txt



## **7. Asset optimization analysis**

Approximately 90.8% of the reported desktop initial transfer is attributed to 3D resource fetching.

### **Desktop initial network transfer**

# **20.75 MB**

3D resources

**18.84 MB**

Other resources

**1.91 MB**

Pasted text(5).txt

### **7.1 Desktop computer model**

| Metric                     | Current     |
| -------------------------- | ----------- |
| Model size                 | 15.08 MB    |
| Mesh primitives            | 685         |
| Triangles                  | 86,272      |
| Vertices                   | 88,539      |
| Materials                  | 86          |
| Image files                | 51          |
| Texture references         | 54          |
| Largest texture            | 2.93 MB     |
| Largest texture resolution | 3840 × 2160 |

### **Computer model composition**

Textures

**9.29 MB**

Binary geometry

**4.28 MB**

GLTF description

**1.79 MB**

Reported component sizes use inconsistent rounding or units; reconcile exact bytes before benchmarking.

The largest opportunity is texture and material optimization rather than aggressive polygon reduction alone.

Recommended techniques:

- Texture resizing to appropriate display resolutions.
- Material consolidation and texture atlases.
- Meshopt or Draco geometry compression.
- KTX2/Basis texture compression.
- GLB packaging where beneficial.
- Level-of-detail rendering.
- Static fallback for unsupported devices.
- Visual comparison before and after compression.

Decoder download and initialization overhead must be included when comparing compression techniques.&#x20;

Pasted text(5).txt



### **7.2 Earth model**

| Metric     | Current            |
| ---------- | ------------------ |
| Total size | 2.88 MB            |
| Meshes     | 2                  |
| Materials  | 2                  |
| Triangles  | 47,352             |
| Vertices   | 33,091             |
| Textures   | 2                  |
| Animation  | Automatic rotation |

The Earth model is primarily decorative. Replacing it with a static WebP or AVIF image could eliminate most of its transfer and rendering costs on both desktop and mobile.

### **7.3 Other image improvements**

| Asset              | Current issue                 | Improvement                         |
| ------------------ | ----------------------------- | ----------------------------------- |
| Hero PNG           | Approximately 930 KB          | Responsive WebP/AVIF                |
| Project images     | No responsive source sets     | Multiple image resolutions          |
| Certificate images | Some unnecessarily large      | Resize according to display size    |
| Technology SVGs    | WebGL texture warnings        | Render as SVG or rasterize textures |
| SMARTFARM.webp     | Unused 352 KB build asset     | Remove after reference verification |
| Logo               | Large SVG reported previously | Optimize SVG paths                  |

Removing an unused emitted asset reduces deployment size, but does not improve initial network transfer if the browser never requests it.

## **8. JavaScript bundle analysis**

### **Uncompressed JavaScript composition**

# **1.20 MB**

Three.js ecosystem

**879.0 KB**

React vendor

**152.6 KB**

Framer Motion

**96.5 KB**

Application

**74.9 KB**

Three.js-related code represents approximately 73.1% of emitted JavaScript.

| Bundle      | Raw      | Gzip   | Brotli |
| ----------- | -------- | ------ | ------ |
| Three.js    | 879 KB   | 241 KB | 197 KB |
| Vendor      | 153 KB   | 50 KB  | 43 KB  |
| Motion      | 96 KB    | 33 KB  | 29 KB  |
| Application | 75 KB    | 26 KB  | 22 KB  |
| Total JS    | 1,203 KB | 349 KB | 291 KB |

All four JavaScript chunks currently load eagerly. Existing manual chunk separation does not provide true lazy loading.&#x20;

Pasted text(5).txt



### **8.1 Proposed resource loading sequence**

1. **Critical resources**

   HTML, essential CSS, navigation, hero text and core React runtime.
2. **Professional content**

   Education, experience, projects, certificates, skills and contact form.
3. **Visible images**

   Responsive images required for the current viewport.
4. **Optional enhancements**

   Deferred animations, interactive graphics and 3D engine.
5. **Below-fold resources**

   Earth model, background effects and remaining images loaded when necessary.

The implementation must ensure that optional components do not block essential content rendering.

## **9. Potential bandwidth improvement**

The following calculator illustrates the impact of deferring 3D resources and optimizing remaining assets. These are hypothetical scenarios, not measured post-implementation results.

### **Initial transfer optimization simulator**

3D resources deferred from initial load

**100%**

Other resource size reduction

**50%**

Current transfer

# **20.75 MB**

Estimated initial transfer

# **0.95 MB**

## **95.4% potential reduction**

Deferred resources may still download later in the session. This calculation does not predict LCP or total session bandwidth.

## **10. React component engineering**

### **10.1 Component complexity**

About.jsx

295 lines

Contact.jsx

141 lines

CodingProfiles.jsx

115 lines

Certificates.jsx

112 lines

Works.jsx

109 lines

Navbar.jsx

108 lines

Computers.jsx

101 lines

Stars.jsx

68 lines

`About.jsx` is the strongest candidate for decomposition because it combines multiple distinct sections, data, hover state and animation logic. File length alone should not determine refactoring decisions.

### **10.2 Proposed directory organization**

```
src/
├── app/
│   └── App.jsx
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── ui/
│   ├── feedback/
│   └── graphics/
├── sections/
│   ├── Hero/
│   ├── About/
│   ├── Education/
│   ├── Experience/
│   ├── Skills/
│   ├── Projects/
│   ├── Certificates/
│   ├── CodingProfiles/
│   └── Contact/
├── hooks/
├── config/
├── data/
├── assets/
├── styles/
├── utils/
└── main.jsx
```

This is a proposed organizational structure, not a requirement to move every existing file.

| Proposed reusable element | Responsibility                       |
| ------------------------- | ------------------------------------ |
| Section                   | Semantic layout and anchors          |
| SectionHeading            | Consistent heading hierarchy         |
| ExternalLink              | Secure and accessible external links |
| ErrorBoundary             | Component failure isolation          |
| GraphicsFallback          | Static graphics alternatives         |
| useMediaQuery             | Responsive state                     |
| useReducedMotion          | Motion preference handling           |
| useVisibility             | Viewport visibility                  |
| usePageVisibility         | Background-tab suspension            |
| useWebGLSupport           | Graphics capability detection        |

### **10.3 State management**

The existing local React state is sufficient for this portfolio.

There is no demonstrated requirement for Redux, Zustand, MobX or another application-level state management dependency.

### **10.4 Rendering optimization**

| Investigation phase    | React commits added | Draw calls added |
| ---------------------- | ------------------- | ---------------- |
| Initial six seconds    | 327                 | 1,835            |
| Scroll to bottom       | 41                  | 1,691            |
| Form typing phase      | 65                  | 2,151            |
| Resize to mobile       | 46                  | 945              |
| Resize back to desktop | 23                  | 2,910            |
| Total                  | 502                 | 9,532            |

The counts include independent R3F rendering roots and unrelated activity. They cannot be interpreted as exact individual component render counts.

Memoization should only be introduced where profiling demonstrates meaningful improvements. Updating Navbar or Contact state does not automatically cause unrelated sibling components to rerender, so blanket `React.memo` usage is not justified.&#x20;

Pasted text(5).txt



## **11. Responsive design improvements**

### **Viewport testing results**

| **Resolution** | **Overflow** | **Contexts** |
| -------------- | ------------ | ------------ |
| 320 × 568      | +36 px       | 8            |
| 360 × 800      | +36 px       | 8            |
| 390 × 844      | +36 px       | 8            |
| 414 × 896      | +36 px       | 8            |
| 768 × 1024     | None         | 8            |
| 1024 × 768     | None         | 16           |
| 1280 × 720     | None         | 16           |
| 1440 × 900     | None         | 16           |
| 1920 × 1080    | None         | 16           |
| 2560 × 1440    | None         | 16           |
| 844 × 390      | None         | 16           |

### **11.1 Mobile overflow defect**

The primary identified cause is the EducationCard horizontal animation offset.

The correct fix is breakpoint-aware animation offsets and appropriate component-level layout constraints, rather than globally hiding horizontal overflow and concealing the underlying defect.

### **11.2 Responsive remediation register**

| Area         | Required improvement                          |
| ------------ | --------------------------------------------- |
| Education    | Remove overflowing mobile transforms          |
| Hero         | Improve short-height and landscape layouts    |
| Navbar       | Semantic mobile menu button                   |
| Projects     | Flexible card sizing                          |
| Certificates | Responsive image dimensions                   |
| Contact      | Constrain Earth canvas on ultrawide displays  |
| Technology   | Avoid unnecessary canvas recreation           |
| Touch        | Improve target sizes and interaction behavior |
| Orientation  | Preserve state across breakpoint changes      |
| Zoom         | Verify real browser zoom and text enlargement |

The viewport investigation was performed in Chromium, not on physical mobile devices.&#x20;

Pasted text(5).txt



## **12. Navigation reliability**

| Function                      | Current result |
| ----------------------------- | -------------- |
| In-page anchor navigation     | Pass           |
| Direct `/#contact` URL        | Fail           |
| Direct `/#about` URL          | Fail           |
| Direct `/#works` URL          | Fail           |
| Reload with URL hash          | Fail           |
| Browser back navigation       | Pass           |
| Mobile menu opening           | Pass           |
| Escape to close menu          | Fail           |
| Keyboard-operated mobile menu | Fail           |
| Navigation without WebGL      | Fail           |

Direct hash navigation fails because target elements are inserted after the browser's initial scrolling attempt.

Required remediation includes reliable post-mount hash navigation, correct fixed-header offsets, meaningful navigation labels, active-section tracking and accessible mobile menu interactions.

The existing Work link also points to Experience instead of Projects. The desired naming and section structure should be finalized during the UI/UX phase.&#x20;

Pasted text(5).txt



## **13. Accessibility improvements**

### **13.1 Semantic structure**

| Element             | Current count | Required         |
| ------------------- | ------------- | ---------------- |
| Header landmark     | 0             | Add              |
| Navigation landmark | 1             | Retain           |
| Main landmark       | 0             | Add              |
| Footer landmark     | 1             | Retain           |
| H1                  | 1             | Retain           |
| H2                  | 6             | Verify hierarchy |
| H3                  | 27            | Verify hierarchy |
| Skip link           | 0             | Add              |

### **13.2 Color contrast**

WCAG AA normal-text threshold: 4.5:1

Body text

16.11:1

Section subtitle

8.50:1

Timeline text

15.31:1

Certificate description

8.50:1

Submit button

5.36:1

Navigation

8.50:1

Input text

18.28:1

All seven measured color combinations pass AA. Gradient text, placeholders and interaction states remain unverified.

### **13.3 Reduced-motion accessibility**

Current running CSS animations

# **58**

Target unnecessary animations

# **0**

When reduced-motion preferences are enabled, the website should disable unnecessary motion across CSS animations, Framer Motion, Typewriter, floating technology graphics, rotating Earth, stars, tilt effects and animated gradient borders.

Essential content must remain visible even when reveal animations are disabled.

### **13.4 Accessibility remediation matrix**

| Defect                                           | Priority |
| ------------------------------------------------ | -------- |
| Mobile menu inaccessible by keyboard             | P1       |
| Missing main landmark and skip link              | P1       |
| Reduced-motion preference ignored                | P1       |
| Horizontal overflow at small widths              | P1       |
| Unnamed social links                             | P2       |
| Inaccessible project icon controls               | P2       |
| Unnamed hero scroll link                         | P2       |
| Missing form status announcements                | P2       |
| Non-semantic experience timeline                 | P3       |
| Decorative emoji exposed to assistive technology | P3       |

Target WCAG 2.2 AA compliance, supported by automated and manual testing. A Lighthouse accessibility score of 100 alone is not sufficient to demonstrate compliance.&#x20;

Pasted text(5).txt



## **14. Typography and CSS optimization**

The website currently uses remote Google Fonts, six WOFF2 font resources, Tailwind CSS and approximately 446 lines of custom CSS.

| Area           | Recommended improvement                           |
| -------------- | ------------------------------------------------- |
| Remote fonts   | Self-host appropriately licensed fonts            |
| Font weights   | Reduce unnecessary variants                       |
| Critical font  | Selective preload                                 |
| Font fallback  | Metric-compatible system fonts                    |
| Inline styling | CSS classes and custom properties where practical |
| Animation CSS  | Centralized motion preferences                    |
| Unused CSS     | Measure coverage before removal                   |
| Layout         | Consistent spacing and sizing tokens              |
| Colors         | Centralized semantic design tokens                |

The reported Google Fonts stylesheet took approximately 356 ms during one investigation. The actual improvement from self-hosting must be measured rather than assumed.&#x20;

Pasted text(5).txt



## **15. Cross-browser compatibility**

| Browser or environment         | Verification    |
| ------------------------------ | --------------- |
| Chromium test environment      | Tested          |
| Google Chrome stable           | Pending         |
| Microsoft Edge                 | Pending         |
| Firefox                        | Pending         |
| Safari                         | Pending         |
| iOS Safari                     | Pending         |
| Android Chrome                 | Pending         |
| Physical low-end mobile device | Pending         |
| WebGL disabled                 | Tested — failed |
| Reduced-motion enabled         | Tested — failed |
| NVDA screen reader             | Pending         |
| VoiceOver                      | Pending         |

Particular attention should be given to SVG texture decoding, WebGL context management, CSS masks, compressed texture support, touch interactions and graphics fallback behavior.

## **16. Proposed implementation targets**

These are engineering acceptance targets, not achieved results.

| Metric                                | Reported baseline | Target                  |
| ------------------------------------- | ----------------- | ----------------------- |
| Desktop initial transfer              | 20.75 MB          | ≤500 KB core experience |
| Mobile initial transfer               | 4.93 MB           | ≤500 KB core experience |
| Desktop WebGL contexts                | 16                | ≤3                      |
| Mobile WebGL contexts                 | 8                 | 0 by default            |
| LCP, cold desktop                     | 2.85 s            | ≤2.5 s                  |
| FCP                                   | 2.85 s reported   | ≤1.8 s                  |
| INP                                   | Unverified        | ≤200 ms                 |
| CLS                                   | 0–0.007 reported  | ≤0.1                    |
| TBT                                   | Unverified        | ≤200 ms                 |
| Mobile horizontal overflow            | 36 px             | 0 px                    |
| Unnecessary reduced-motion animations | 58                | 0                       |
| Whole-page graphics failures          | Reproduced        | 0                       |
| Direct hash navigation                | Failing           | All tests pass          |
| Accessibility                         | Incomplete        | WCAG 2.2 AA target      |
| Lighthouse performance                | Unverified        | 95–100                  |
| Lighthouse accessibility              | Unverified        | 100                     |
| Lighthouse best practices             | Unverified        | 100                     |
| Lighthouse SEO                        | Unverified        | 100                     |

The core transfer budget excludes explicitly deferred optional 3D resources. Both initial and full-session transfer must be reported separately.

## **17. Engineering risk register**

| ID      | Risk                                        | Priority | Status                  |
| ------- | ------------------------------------------- | -------- | ----------------------- |
| ARC-001 | Entire website blank after graphics failure | P0       | Confirmed               |
| ARC-002 | Invalid Stars geometry                      | P1       | Previously reproduced   |
| ARC-003 | Excessive WebGL contexts                    | P1       | Confirmed               |
| ARC-004 | Eager 3D resource loading                   | P1       | Confirmed               |
| ARC-005 | Mobile horizontal overflow                  | P1       | Confirmed               |
| ARC-006 | Reduced-motion preference ignored           | P1       | Confirmed               |
| ARC-007 | Inaccessible mobile navigation              | P1       | Confirmed               |
| ARC-008 | Missing semantic landmarks                  | P1       | Confirmed               |
| ARC-009 | Off-screen rendering                        | P2       | Reported; retest needed |
| ARC-010 | SVG texture warnings                        | P2       | Previously reproduced   |
| ARC-011 | Direct hash navigation failure              | P2       | Confirmed               |
| ARC-012 | Large model textures                        | P2       | Confirmed               |
| ARC-013 | Remote font dependency                      | P2       | Confirmed               |
| ARC-014 | Unnamed interactive controls                | P2       | Confirmed               |
| ARC-015 | Oversized component responsibilities        | P3       | Source assessment       |
| ARC-016 | Unused assets and components                | P3       | Confirmed               |
| ARC-017 | Cross-browser incompatibilities             | P2       | Unverified risk         |
| ARC-018 | GPU memory and power consumption            | P2       | Unverified risk         |

## **18. Recommended implementation order**

**1**

Stage 1

**Failure isolation**

Error boundaries, static fallbacks, capability detection and context recovery.

**2**

Stage 2

**Correctness and accessibility**

Stars geometry, mobile overflow, semantic controls, reduced-motion and deep links.

**3**

Stage 3

**Resource loading**

Dynamic imports, visibility-based mounting and critical resource prioritization.

**4**

Stage 4

**Graphics efficiency**

Reduce context count, suspend invisible scenes and optimize frame loops.

**5**

Stage 5

**Asset compression**

Optimize models, textures, images, SVGs and fonts.

**6**

Stage 6

**Component architecture**

Extract reusable primitives and simplify component responsibilities.

**7**

Stage 7

**Regression verification**

Performance, accessibility, cross-browser, failure simulation and visual comparison.

## **19. Regression testing requirements**

### **Implementation acceptance checklist**

0/16

Website remains functional when WebGL is disabled

Website remains functional when GLTF requests fail

Website recovers from graphics context loss

No horizontal overflow at 320–2560 px

Mobile menu supports keyboard and Escape

All direct section URLs navigate correctly

Reduced-motion preferences are respected

Off-screen graphics stop unnecessary rendering

Hidden-tab graphics are suspended

All interactive controls have accessible names

Contact form works with intercepted test requests

No unexpected console or network errors

Cold and warm performance benchmarks are recorded

Chromium, Firefox and WebKit tests pass

Physical mobile and screen-reader tests completed

Visual quality preserved after asset compression

## **20. Decisions requiring owner approval**

| Decision             | My recommendation                            |
| -------------------- | -------------------------------------------- |
| React/Vite migration | Retain existing framework                    |
| Desktop computer     | Retain and optimize                          |
| Technology balls     | Replace with lightweight premium icons       |
| Earth model          | Replace with optimized static visual         |
| Stars                | Retain only as lightweight decorative effect |
| Animation philosophy | Subtle, purposeful and accessible            |
| Font delivery        | Self-host                                    |
| State management     | Keep local React state                       |
| Complete rewrite     | Avoid unless later evidence justifies it     |
| Static prerendering  | Evaluate during SEO investigation            |

These are recommendations made without explicit design approval. They should not be treated as authorized implementation changes.

## **21. Investigation limitations and report corrections**

The following limitations must remain documented:

- Previous audit documents were missing from the OpenCode worktree.
- The investigation used previous conversation reports instead.
- React Profiler did not provide per-component rendering attribution.
- Direct Three.js `renderer.info` statistics were unavailable.
- GPU utilization, power consumption and thermal behavior were not measured.
- Real screen-reader and physical-device testing were unavailable.
- Only Chromium was tested.
- The computer rendering report contains conflicting observations about whether it becomes idle or continues drawing. This requires controlled retesting.
- Sixteen WebGL contexts do not imply sixteen active rendering passes every frame.
- Some model size totals and percentages use inconsistent units or denominators.
- Proposed optimization savings have not been experimentally validated.
- No production deployment or source-code changes were performed.

The original investigation explicitly confirms that the working tree remained clean and no files were modified.&#x20;

Pasted text(5).txt



## **22. Final assessment**

The website's existing technology stack is capable of supporting a high-quality, performant professional portfolio. Its primary weakness is not React or Vite, but how decorative graphics, animations and assets are integrated into the application.

The future architecture should prioritize:

**Reliability → Performance → Accessibility → Maintainability → Visual quality**

The portfolio must communicate Hariom's professional qualifications immediately, regardless of network speed, graphics capability or device performance.

### **Overall investigation roadmap**

01 — Initial technical audit

Investigation completed

02 — Security and dependency analysis

Investigation completed

03 — Architecture and rendering improvements

Investigation completed

04 — UI/UX and design system analysis

Recommended next investigation

05 — SEO, hosting and quality engineering

Pending, if required

06 — Final investigation and implementation planning

Pending, if required

**Round 3 conclusion:** Investigation accepted with the documented limitations. Implementation is not yet approved. This analytical report is provided in chat; the actual `03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md` file has not been written into your repository.