# **Round 6 — Final Analytical Report**

## **Hariom Balang Portfolio Website**

**Recommended filename:** `docs/06_FINAL_IMPLEMENTATION_ROADMAP.md`

I have reviewed the final investigation report covering Questions 251–300. We have now reached the end of the broad technical investigation. The next step should be consolidating the requirements, approving the major engineering decisions and starting controlled implementation.

Investigation progress

# **300 / 300**

# **100%**

Round 1 — Technical audit

Complete

Round 2 — Security and performance

Complete

Round 3 — Architecture and rendering

Complete

Round 4 — UI/UX and professional content

Complete

Round 5 — SEO, testing and deployment

Complete

Round 6 — Final architecture and implementation planning

Complete

Investigation completion does not mean the website has been optimized. No implementation has started, and the proposed architecture and design decisions still require approval.

## **1. Executive assessment**

Investigation questions

# **300**

Reported unique issues

# **61**

Owner decisions

# **20**

Proposed architecture decisions

# **12**

Functional requirements

# **20**

Non-functional requirements

# **17**

The final report provides enough direction to begin project preparation. However, it is not yet a fully executable master specification. Several sections are summaries rather than the detailed engineering contracts requested in Prompt 6.&#x20;

Pasted text(9).txt



## **2. Documentation status**

A significant improvement in Round 6 is that OpenCode successfully located and read all five previous analytical documents.

| Document                         | Lines     | Read completely |
| -------------------------------- | --------- | --------------- |
| 01 — Technical audit             | 927       | Yes             |
| 02 — Security and performance    | 2,314     | Yes             |
| 03 — Architecture and rendering  | 940       | Yes             |
| 04 — UI/UX and content           | 1,521     | Yes             |
| 05 — SEO, testing and deployment | 2,986     | Yes             |
| **Total**                        | **8,688** | **Yes**         |

The documents are stored in:

`D:/projets/hariombalang/docs/`

However, all five documents remain untracked in Git and are absent from the active detached worktree.&#x20;

Pasted text(9).txt



**Main repository**

D:/projets/hariombalang

All five documents available

Documentation synchronization required

**OpenCode worktree**

mighty-rocket · detached HEAD

Documents unavailable inside worktree

### **Required improvement**

All approved project requirements must be version-controlled and available in the active implementation worktree. Every future coding prompt should verify the repository, branch, commit and documentation revision before making changes.

Simply committing documentation to `main` will not automatically update a detached worktree.

## **3. Final issue analysis**

OpenCode reported the following priority distribution:

P0 — Critical

**1**

P1 — High

**28**

P2 — Medium

**23**

P3 — Low

**9**

Reported distribution, not independently reconciled

### **Correction required**

The report contains an issue-count inconsistency. Its category totals add up to 66, while its executive summary states 61 unique issues. Some entries also represent successful checks or missing verification rather than actual defects.

The final master issue register must reconcile these counts and separate defects from enhancements, verification gaps and owner decisions.

| Category             | Listed entries |
| -------------------- | -------------- |
| Reliability          | 8              |
| Performance          | 8              |
| Security             | 8              |
| Accessibility        | 10             |
| SEO                  | 8              |
| Professional content | 10             |
| Architecture         | 7              |
| UI/UX                | 5              |
| Documentation        | 2              |
| **Total**            | **66**         |

This discrepancy does not invalidate the individual technical findings, but it must be corrected before using the issue register to track implementation completion.&#x20;

Pasted text(9).txt



## **4. Current website technical health**

| Area                  | Current assessment                   |
| --------------------- | ------------------------------------ |
| Reliability           | Critical improvement required        |
| Performance           | Major improvement required           |
| Graphics architecture | Major improvement required           |
| Dependency security   | High-priority remediation            |
| Code architecture     | Refactoring required                 |
| Accessibility         | Remediation required                 |
| UI/UX                 | Redesign recommended                 |
| Professional content  | Verification required                |
| SEO                   | Optimization required                |
| Hosting               | Functional, configuration incomplete |
| Automated testing     | Missing                              |
| CI/CD                 | Missing repository quality gates     |
| Documentation         | Prepared, synchronization pending    |

These are qualitative engineering assessments, not measured Lighthouse scores.

# **Part A — Final technical architecture**

## **5. Rendering architecture decision**

The report evaluated four possible architectures.

A — Improve existing React SPA

**35/100**

B — React/Vite with prerendering

**76/100**

C — Static-first / interactive islands

**76/100**

D — Presentation-layer rebuild

**64/100**

OpenCode's weighted decision matrix — estimated architectural suitability, not benchmark results.

### **Recommended architecture**

**React + Vite + build-time prerendering + progressive enhancement.**

I agree with retaining React and Vite as the primary candidate rather than completely rewriting the website.

The existing portfolio is relatively small. A full framework migration would introduce additional complexity without sufficient evidence that it is necessary.

However, the decision matrix compares the current SPA's defects against proposed optimized alternatives. A properly optimized SPA could score significantly better. Therefore, prerendering should be validated through a small technical prototype before committing to the migration.

### **Permanent requirements**

The professional content must remain readable without WebGL. The prerendered version should also expose essential information when JavaScript is disabled. Hydration must not remove otherwise usable static content when an optional component fails.

Prerendering alone does not guarantee partial hydration, smaller bundles or improved performance. These properties must be explicitly implemented and tested.

## **6. Final technology stack**

| Technology                | Recommended decision                         |
| ------------------------- | -------------------------------------------- |
| React                     | Retain and modernize                         |
| Vite                      | Retain and upgrade securely                  |
| Tailwind CSS              | Retain                                       |
| CSS custom properties     | Introduce design tokens                      |
| JavaScript                | Retain initially                             |
| TypeScript                | Optional incremental adoption                |
| Three.js                  | Optional, isolated graphics                  |
| React Three Fiber         | Retain only if needed                        |
| Drei                      | Minimize usage                               |
| Framer Motion             | Minimize or replace simple effects           |
| React Router              | Remove if unnecessary                        |
| React Tilt                | Replace with accessible CSS                  |
| React Icons               | Consider lightweight inline SVG              |
| Typewriter library        | Replace with static identity                 |
| Vertical timeline library | Replace with semantic HTML/CSS               |
| Maath                     | Remove if no longer needed                   |
| EmailJS                   | Retain conditionally                         |
| Node.js test runner       | Introduce                                    |
| Playwright                | Introduce automated regression tests         |
| Lighthouse CI             | Introduce performance verification           |
| GitHub Actions            | Introduce quality gates                      |
| Netlify                   | Retain subject to configuration verification |

### **Important correction regarding versions**

The final report recommends several specific older package versions, including Vite 4.5.x and React 18.3.1.

These must not be treated as permanently approved target versions. Their current security status, support lifecycle, peer dependencies and Node.js compatibility must be checked during implementation.

The goal is a **secure, supported and compatible technology stack**, not merely upgrading to a particular version number.

## **7. Proposed source code structure**

```
hariombalang/
│
├── src/
│   ├── app/
│   ├── content/
│   │   ├── profile.js
│   │   ├── experience.js
│   │   ├── education.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   ├── credentials.js
│   │   └── socialLinks.js
│   │
│   ├── components/
│   │   ├── ui/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── graphics/
│   │   └── feedback/
│   │
│   ├── hooks/
│   ├── utils/
│   ├── styles/
│   ├── seo/
│   ├── validation/
│   ├── assets/
│   └── main.jsx
│
├── public/
├── scripts/
├── tests/
│   ├── unit/
│   ├── component/
│   ├── e2e/
│   ├── accessibility/
│   ├── visual/
│   └── performance/
│
├── docs/
├── .github/
│   └── workflows/
│
├── package.json
├── package-lock.json
├── vite.config.js
├── netlify.toml
└── README.md
```

This is a proposed structure, not a requirement to create every directory immediately.

For a portfolio of this size, unnecessary abstractions and empty directories should be avoided. Each directory should be introduced only when its responsibility is needed.

# **Part B — Performance and graphics**

## **8. Final graphics strategy**

The current graphics architecture remains the largest optimization opportunity.

Existing WebGL context count

# **16**

Desktop

# **8**

Mobile

Proposed graphics budget

# **0–1**

Desktop

# **0**

Mobile default

| Graphics subsystem | Current cost                     | Recommended approach                  |
| ------------------ | -------------------------------- | ------------------------------------- |
| Desktop computer   | \~15.08 MB                       | Optimize and defer                    |
| Earth              | \~2.88 MB                        | Static visual or optional interaction |
| Technology balls   | 13 desktop contexts              | Lightweight technology icons          |
| Animated stars     | Continuous rendering             | Static or lightweight CSS background  |
| Tilt effects       | Extra dependency and interaction | CSS microinteractions                 |
| Loading animations | Potential content delay          | Scoped loading states                 |

### **My preferred approach**

Keep one signature visual that gives the portfolio a distinctive identity, but remove the requirement for every visitor to download and render it.

The computer model could remain as an optional premium desktop experience. Mobile visitors should receive a carefully designed static alternative.

The report calls the computer's 685 primitives meshes in one section. These are not necessarily equivalent. Geometry and draw-call measurements must be reconciled before optimizing the model.

Graphics replacement and removal require your approval.

## **9. Performance improvement targets**

Historical cold-cache total transfer

# **20.75 MB**

Desktop

20.75 MB

Mobile

4.93 MB

Proposed initial core transfer budget

# **≤500 KB**

Excludes optional graphics loaded after the defined initial measurement window.

The 500 KB target is reasonable as an engineering budget, but it cannot be directly compared with the previous total-session transfer measurements to claim an achieved percentage improvement.

### **Proposed resource budgets**

| Resource                      | Target         |
| ----------------------------- | -------------- |
| Initial compressed JavaScript | ≤120 KB        |
| Initial compressed CSS        | ≤10 KB         |
| Initial fonts                 | ≤100 KB        |
| Critical image                | ≤150 KB        |
| Initial core transfer         | ≤500 KB        |
| Optional deferred graphics    | ≤2 MB proposed |
| Initial WebGL contexts        | 0 preferred    |
| Optional desktop contexts     | ≤1             |

The remaining core budget accommodates HTML, essential icons and other critical resources.

## **10. Interactive performance budget planner**

This calculator can help evaluate the proposed resource budgets before implementation.

Estimated initial transfer

# **400 KB**

Within budget

JavaScript

120 KB

CSS

10 KB

Fonts

80 KB

Images

150 KB

HTML and other resources

40 KB

Remaining budget

**100 KB**

Reset proposed budgetPlanning calculator only. Values are not measured build results.

## **11. Final performance acceptance criteria**

| Metric                | Historical result | Target             |
| --------------------- | ----------------- | ------------------ |
| Desktop FCP           | 2.848 s           | ≤1.8 s             |
| Mobile FCP            | 2.564 s           | ≤1.8 s             |
| Desktop LCP           | 2.848 s           | ≤2.5 s             |
| Mobile LCP            | 2.564 s           | ≤2.5 s             |
| Throttled desktop FCP | 4.172 s           | Improve and verify |
| Throttled mobile FCP  | 4.184 s           | Improve and verify |
| CLS                   | 0–0.007           | ≤0.1               |
| INP                   | Unmeasured        | ≤200 ms            |
| TBT                   | Unmeasured        | ≤200 ms            |
| Production TTFB       | Unverified        | ≤800 ms            |

First Contentful Paint — historical baseline vs target

Desktop cold

2.85 s

Mobile cold

2.56 s

Desktop throttled

4.17 s

Mobile throttled

4.18 s

Target

1.80 s

These targets must be evaluated using consistent browser, cache, network, CPU and viewport conditions.

Core Web Vitals field assessment should use the appropriate 75th-percentile measurements when sufficient real-world data is available. Synthetic laboratory medians are useful for regression testing but are not equivalent to field compliance.

# **Part C — Reliability and security**

## **12. Highest-priority reliability defect**

The most serious confirmed defect remains the whole-page failure when graphics cannot initialize.

**Current architecture**

Website

3D graphics failure

**Entire page blank**

**Proposed architecture**

Website

Isolated error boundary

**Content + fallback**

### **Mandatory failure recovery requirements**

| Failure                   | Expected behavior                      |
| ------------------------- | -------------------------------------- |
| WebGL unsupported         | Display static visual                  |
| 3D model missing          | Display poster image                   |
| Graphics context lost     | Isolate failure and recover safely     |
| Optional JS chunk fails   | Preserve essential content             |
| Image unavailable         | Preserve layout and alternative text   |
| Font unavailable          | Use system font fallback               |
| Contact request fails     | Accessible error and retry             |
| Invalid professional data | Reject build or omit unverified claim  |
| Unknown route             | Useful 404 page                        |
| Deployment fails          | Preserve or restore known-good release |

The report proposes a cached offline shell. That would require a defined caching mechanism and potentially additional infrastructure. Since a PWA is excluded from the proposed scope, full offline availability should not become an implicit requirement.

## **13. Final security strategy**

Audit entries

# **42**

Production entries

# **13**

Critical dev entries

# **2**

The historical audit counts are not proof of 42 exploitable vulnerabilities. Nevertheless, the outdated dependency tree represents a legitimate maintenance and supply-chain concern.

| Security area       | Required action                             |
| ------------------- | ------------------------------------------- |
| Dependencies        | Staged upgrades and repeated audits         |
| Build environment   | Reproducible installation                   |
| Contact abuse       | Verify provider-side controls               |
| Form validation     | Length, format and submission validation    |
| External links      | Safe navigation behavior                    |
| Private credentials | Prevent inclusion in client bundles         |
| CSP                 | Test in report-only mode before enforcement |
| Security headers    | Configure and verify production responses   |
| Deployment          | Traceable approved revision                 |
| CI permissions      | Minimum necessary access                    |

### **Security implementation rules**

Do not use uncontrolled `npm audit fix --force`, blindly accept all major upgrades, disable security checks to make CI pass or treat public EmailJS identifiers as private secrets.

Client-side rate limiting alone cannot prevent direct abuse of a public contact service. Provider-side protections must be verified.

## **14. Privacy requirements**

The website should remain a lightweight professional portfolio without unnecessary data collection.

| Feature                     | Proposed decision                     |
| --------------------------- | ------------------------------------- |
| Visitor analytics           | Disabled unless approved              |
| Tracking cookies            | Not required                          |
| Browser fingerprinting      | Not required                          |
| Database                    | Not required                          |
| User accounts               | Not required                          |
| External fonts              | Prefer self-hosting                   |
| Contact form                | Collect minimum necessary information |
| Error monitoring            | Optional, privacy-conscious           |
| Uptime monitoring           | Optional                              |
| External professional links | User-initiated                        |

There is no demonstrated requirement for a custom backend, authentication system or database.

# **Part D — UI/UX and professional content**

## **15. Final visual design direction**

OpenCode recommends an **evidence-first premium engineering portfolio**.

I agree with the professional positioning, but I would not permanently approve the proposed navy-and-blue color scheme without reviewing design alternatives.

The website should communicate technical capability through typography, composition, project evidence and thoughtful interactions rather than relying primarily on 3D decoration.

### **Proposed design concept**

**HB.**

Projects

Experience

Contact

SOFTWARE ENGINEERING PORTFOLIO

# **Hariom Balang**

## **Building reliable software and intelligent systems.**

Backend development · Full-stack engineering · Applied machine learning

Explore projects ↗

View résumé

Featured engineering work

EVOptima

Applied machine learning

Crypto Manager

Software and data engineering

Conceptual layout preview. Decorative graphics are illustrative, not actual project results.

The final design must use genuine project screenshots, verified professional information and original visual assets.

## **16. Proposed design system**

**Candidate color palette**

Background

\#0B1020

Surface

\#141B2E

Primary text

\#F8FAFC

Muted text

\#94A3B8

Accent

\#2563EB

Focus

\#60A5FA

Success

\#22C55E

Error

\#F87171

**Typography hierarchy**

# **Engineering excellence.**

## **Featured projects**

**Project architecture**

Readable descriptions, technical evidence and clear navigation.

**Spacing scale**

4

8

12

16

24

32

48

64

96

| Design property  | Proposed requirement              |
| ---------------- | --------------------------------- |
| Typography       | Consistent responsive hierarchy   |
| Content width    | Approximately 1120–1200 px        |
| Grid             | Responsive 12-column where useful |
| Border radius    | Consistent token system           |
| Shadows          | Restrained and purposeful         |
| Animation        | Primarily 150–250 ms interactions |
| Focus indicators | Clearly visible                   |
| Touch targets    | 44 px design goal                 |
| Mobile layout    | Content-first                     |
| Reduced motion   | Supported throughout              |

All color combinations and component states must be contrast-tested before final approval.

## **17. Final website structure**

**1. Header**

Navigation and résumé access

**2. Hero**

Name, professional identity and primary actions

**3. Professional highlights**

Verified experience, education and achievements

**4. Featured projects**

Engineering case studies and technical evidence

**5. Experience**

Professional responsibilities and contributions

**6. Technical skills**

Categorized, evidence-linked capabilities

**7. Education**

Degree and academic background

**8. Credentials**

Relevant certificates and verification links

**9. Coding profiles**

GitHub and programming platforms

**10. Contact**

Accessible form and alternative contact method

**11. Footer**

Professional links and copyright

The proposed navigation should contain a small number of clear labels, with the résumé as a distinct action.

The report recommends no more than five navigation labels but later lists six labels plus the résumé. This needs to be reconciled in the final navigation design.

## **18. Professional identity recommendation**

**Primary identity:** Software Engineer

Supporting specializations could include backend development, full-stack engineering and applied machine learning.

This is preferable to continuously rotating seven different job titles because it establishes a stable professional identity while retaining the breadth of Hariom's skills.

The exact headline and target job roles require approval.

## **19. Professional content verification**

The final report identifies several unresolved discrepancies.

| Information                 | Website / historical value | Alternative value       |
| --------------------------- | -------------------------- | ----------------------- |
| B.Tech CGPA                 | 8.05                       | 8.08                    |
| HSC                         | 88%                        | 88.20%                  |
| SSC                         | 94%                        | 91.67%                  |
| Capgemini experience        | Jan 2026–Present           | Jan–May 2026            |
| B.Tech dates                | 2022–2026                  | Nov 2022–June 2026      |
| Patent                      | Filed                      | Published               |
| EVOptima result             | Not established            | R² 0.92 claimed         |
| Workforce Management System | Absent                     | Proposed project        |
| Crypto project              | Python/SQLite              | Flask and related stack |

These differences must be resolved using authoritative information. They must not be automatically corrected based on assumptions.

The résumé also reportedly requires authentication, creating a direct obstacle for recruiters. A publicly accessible, privacy-reviewed résumé is recommended.&#x20;

Pasted text(9).txt



## **20. Project case study requirements**

The final website should prioritize engineering evidence over generic project descriptions.

Each major project should include the problem, solution, personal contribution, technology stack, architecture, implementation challenges, testing, verified results, screenshots, repository or demonstration links, limitations and lessons learned.

| Project                     | Proposed placement                   |
| --------------------------- | ------------------------------------ |
| EVOptima                    | Featured                             |
| Workforce Management System | Featured candidate, pending evidence |
| Crypto Manager              | Featured or supporting               |
| GloriousSafari              | Supporting frontend project          |
| Smart Farm                  | Optional, pending verification       |

OpenCode selected EVOptima and Crypto Manager as the two main case studies. I would also evaluate the Workforce Management System before finalizing this decision because it may provide stronger full-stack and enterprise engineering evidence.

# **Part E — Accessibility, SEO and testing**

## **21. Final accessibility requirements**

The website should target WCAG 2.2 AA with automated and manual verification.

| Requirement         | Acceptance condition                           |
| ------------------- | ---------------------------------------------- |
| Semantic structure  | Appropriate landmarks and headings             |
| Keyboard navigation | All essential controls operable                |
| Skip navigation     | Available and functional                       |
| Mobile menu         | Accessible button, state and Escape behavior   |
| Accessible names    | All meaningful controls named                  |
| Focus               | Visible and logically ordered                  |
| Contrast            | Meets applicable WCAG thresholds               |
| Touch targets       | 44 px design goal                              |
| Reduced motion      | Nonessential motion disabled                   |
| Zoom and reflow     | Usable at required zoom levels                 |
| Forms               | Labels, validation and accessible feedback     |
| Decorative graphics | Hidden appropriately from assistive technology |
| Screen readers      | Manual verification required                   |

The report occasionally describes the absence of landmarks as an automatic accessibility failure. Individual WCAG conformance findings require evaluation against the applicable success criteria.

A high Lighthouse Accessibility score alone is insufficient to demonstrate WCAG compliance.

## **22. Final SEO strategy**

| SEO area             | Required improvement                    |
| -------------------- | --------------------------------------- |
| Canonical URL        | Point to approved production URL        |
| Page title           | Clear professional identity             |
| Meta description     | Accurate professional summary           |
| Open Graph           | Complete social metadata                |
| Social preview image | Original professional asset             |
| Structured data      | Accurate Person/ProfilePage information |
| Initial HTML         | Essential professional content          |
| Sitemap              | Valid if adopted                        |
| Robots policy        | Deliberate crawling configuration       |
| Project URLs         | Shareable if dedicated pages approved   |
| Preview deployments  | Prevent unintended indexing             |
| Search Console       | Owner verification                      |
| Résumé               | Public accessibility                    |
| Internal navigation  | Correct and functional                  |

The missing robots.txt and sitemap.xml are configuration opportunities, not evidence that the website cannot be indexed.

No search ranking guarantees should be included in the requirements.

## **23. Final testing architecture**

Proposed testing layers, not a prescribed test-count ratio.

Testing should begin during the first reliability phase, not after the redesign is complete.

| Test category           | Proposed tool                         |
| ----------------------- | ------------------------------------- |
| Pure logic              | Node.js test runner                   |
| Content validation      | Node.js validation scripts            |
| React components        | Suitable component test environment   |
| End-to-end              | Playwright                            |
| Failure injection       | Playwright                            |
| Accessibility           | axe and manual verification           |
| Visual regression       | Playwright screenshots                |
| Performance             | Lighthouse CI and browser diagnostics |
| Security                | npm audit and targeted checks         |
| Production verification | Automated smoke tests                 |

### **Missing deliverable in Round 6**

The report claims to define acceptance tests AT-001 through AT-040, but it provides only a summary of test categories rather than 40 individually specified test cases.

Similarly, the Architecture Decision Records are listed but not fully written with their individual trade-offs and verification requirements.

These details should be completed when preparing the master requirements and individual implementation phase prompts.&#x20;

Pasted text(9).txt

Pasted text(9).txt



## **24. Browser verification requirements**

| Browser or device   | Current verification                 |
| ------------------- | ------------------------------------ |
| Chromium            | Tested                               |
| Chrome stable       | Separate verification pending        |
| Microsoft Edge      | Pending                              |
| Firefox             | Pending                              |
| WebKit              | Pending                              |
| Safari macOS        | Pending                              |
| Android Chrome      | Physical-device verification pending |
| iOS Safari          | Physical-device verification pending |
| Real screen readers | Pending                              |

Playwright WebKit testing is valuable but does not completely replace actual Safari or iOS device verification.

## **25. CI/CD architecture**

1

**Approved source changes**

Implementation branch

2

**Reproducible installation**

npm ci

3

**Static quality checks**

Lint and content validation

4

**Automated tests**

Unit, component and regression tests

5

**Production build**

Artifact and bundle validation

6

**Security checks**

Dependency and configuration review

7

**Browser verification**

E2E, accessibility and performance

8

**Preview verification**

Production-like environment

9

**Owner approval**

Mandatory deployment gate

10

**Production release**

Approved revision only

11

**Post-deployment verification**

Smoke tests and rollback readiness

A critical consideration is Netlify's existing automatic deployment behavior. If merging to a particular branch triggers production deployment, the approval gate must occur before that merge.

Repository CI checks alone cannot guarantee controlled deployment without verifying the actual Netlify configuration.

# **Part F — Final implementation roadmap**

## **26. Revised implementation phases**

OpenCode proposed eight broad phases. I recommend dividing these into 16 smaller implementation phases because security migration, architecture changes, graphics optimization and visual redesign have different regression risks.

This is my proposed refinement, not an approved implementation decision.

00

**Phase 00 — Project preparation**

Documentation, branch, owner decisions and baseline

Pending

01

**Phase 01 — Critical reliability**

Error boundaries, fallbacks and graphics failure isolation

Pending

02

**Phase 02 — Testing foundation**

Regression tests and reproducible diagnostics

Pending

03

**Phase 03 — Security and dependencies**

Supported versions, audit remediation and safe links

Pending

04

**Phase 04 — Architecture modernization**

Source structure, content modules and routing

Pending

05

**Phase 05 — Rendering architecture**

Prerender prototype, validation and migration

Pending

06

**Phase 06 — Loading and latency optimization**

Code splitting, critical path, fonts and images

Pending

07

**Phase 07 — Graphics and resource optimization**

3D models, WebGL, memory and animation

Pending

08

**Phase 08 — Design system**

Approved visual direction, tokens and reusable UI

Pending

09

**Phase 09 — Complete UI/UX implementation**

Responsive professional presentation

Pending

10

**Phase 10 — Professional content and case studies**

Verified facts, projects, credentials and résumé

Pending

11

**Phase 11 — Accessibility and contact reliability**

Keyboard, forms, reduced motion and manual checks

Pending

12

**Phase 12 — SEO and discoverability**

Metadata, structured data and social previews

Pending

13

**Phase 13 — Hosting and CI/CD**

Caching, headers, quality gates and deployment provenance

Pending

14

**Phase 14 — Final quality assurance**

Full browser, security, accessibility and performance audit

Pending

15

**Phase 15 — Controlled production release**

Owner approval, deployment, smoke tests and recovery

Pending

Some phases can be combined after inspecting the actual implementation complexity. Testing, accessibility and security must also run continuously throughout the roadmap rather than being deferred to their dedicated phases.

## **27. Phase acceptance gates**

| Phase | Mandatory exit condition                                 |
| ----- | -------------------------------------------------------- |
| 00    | Correct branch, approved scope and visible documentation |
| 01    | No whole-page graphics failures in tested scenarios      |
| 02    | Critical regression tests reproducible                   |
| 03    | Security risks remediated or explicitly documented       |
| 04    | Maintainable architecture and centralized content        |
| 05    | Rendering approach validated                             |
| 06    | Initial loading budgets verified                         |
| 07    | Graphics resource budgets verified                       |
| 08    | Visual direction approved                                |
| 09    | Responsive UI implemented                                |
| 10    | Professional content owner-verified                      |
| 11    | Critical accessibility and contact checks pass           |
| 12    | SEO metadata and indexing configuration validated        |
| 13    | CI and production configuration verified                 |
| 14    | All release-blocking checks pass                         |
| 15    | Approved deployment and post-release checks pass         |

No phase should be declared complete solely because the coding agent reports that it finished writing code.

## **28. Permanent coding-agent workflow**

Every future implementation prompt must enforce the following contract.

Read the master project requirements.

Read the current phase requirements.

Verify repository, branch, worktree and Git status.

Verify previous phase completion.

Implement only the approved scope.

Preserve unrelated functionality.

Avoid unnecessary dependencies.

Run required tests and diagnostics.

Measure relevant before-and-after results.

Report actual changes and remaining defects.

Report blockers and unverified claims.

Stop at the current phase boundary.

Each implementation prompt will continue to end with:

`Give me full report what you done after this prompt.`

# **Part G — Owner decisions**

## **29. Recommended final decisions**

There are 20 outstanding owner decisions in the OpenCode report. Not all require immediate resolution. For example, the custom domain and optional monitoring can be decided later.

The following decisions are the most important before architectural implementation.

### **Architecture and product decisions**

0/10 selected

1\. Rendering architectureChoose an option

Recommended: React/Vite + prerendering

2\. Professional identityChoose an option

Recommended: Software Engineer

3\. 3D graphicsChoose an option

Recommended: One optimized optional 3D scene

4\. Visual directionChoose an option

Recommended: Explore designs before choosing

5\. Project presentationChoose an option

Recommended: Homepage + dedicated case studies

6\. RésuméChoose an option

Recommended: Public privacy-reviewed PDF

7\. HostingChoose an option

Recommended: Retain Netlify

8\. Contact serviceChoose an option

Recommended: Retain EmailJS after verification

9\. AnalyticsChoose an option

Recommended: No visitor tracking

10\. Dependency modernizationChoose an option

Recommended: Staged secure modernization

Select all recommended optionsSubmit decisionsSubmitting records your selections for review. It does not modify the website or authorize deployment.

Professional facts, patent status, project metrics and credential evidence must be verified separately.

# **Part H — Final report corrections and limitations**

## **30. Problems in the Round 6 report**

The final report is useful, but the following corrections must be carried into the master requirements.

| Report problem                               | Required correction                                                   |
| -------------------------------------------- | --------------------------------------------------------------------- |
| 61 issues reported, 66 category entries      | Reconcile the issue register                                          |
| Positive checks counted as defects           | Separate successful checks and actual defects                         |
| Architecture scores treated as definitive    | Validate with a prototype                                             |
| Older package versions recommended           | Check current support and security                                    |
| 685 meshes stated                            | Distinguish primitives, meshes and draw calls                         |
| Acceptance test catalogue summarized         | Write actual individual test specifications                           |
| ADRs summarized                              | Write complete decision records                                       |
| Master requirements summarized               | Produce standalone authoritative document                             |
| Five-label navigation inconsistent           | Finalize navigation hierarchy                                         |
| Offline cached shell assumed                 | Define scope without introducing unnecessary PWA                      |
| All animations disabled in some requirements | Disable nonessential motion appropriately                             |
| Performance budgets use different scopes     | Establish consistent measurement definitions                          |
| 85 appendices mostly cross-references        | Expand missing engineering details                                    |
| Planning declared complete                   | Treat as preliminary until decisions and specifications are finalized |

The report does not justify another 50-question investigation. These remaining details can be resolved during documentation consolidation and phase-specific preparation.

## **31. External verification still required**

The following remain unavailable or incomplete:

- Netlify dashboard configuration and production source revision.
- EmailJS provider-side abuse controls.
- Search Console indexing and field performance data.
- Actual Lighthouse measurements.
- INP and TBT measurements.
- Physical mobile-device testing.
- Real screen-reader testing.
- Non-Chromium browser testing.
- Project repository and achievement verification.
- Final owner-approved professional content.

These limitations were acknowledged in the final OpenCode report.&#x20;

Pasted text(9).txt



# **Part I — Final documentation**

## **32. Required documentation structure**

**docs/**

01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md

Saved

02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md

Saved

03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md

Saved

04_UI_UX_AND_CONTENT_IMPROVEMENTS.md

Saved

05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md

Saved

06_FINAL_IMPLEMENTATION_ROADMAP.md

Current report

MASTER_PROJECT_REQUIREMENTS.md

Next

### **Documentation authority**

| Document                    | Purpose                                             |
| --------------------------- | --------------------------------------------------- |
| Documents 01–05             | Historical findings and improvement recommendations |
| Document 06                 | Consolidated final analysis and roadmap             |
| Master project requirements | Authoritative approved requirements                 |
| Future phase documents      | Exact implementation scope and acceptance criteria  |
| Future completion reports   | Evidence of actual implementation                   |

When documents conflict, approved master requirements should take precedence over historical recommendations.

Historical evidence should still be preserved.

## **33. Final project status**

Technical investigation

Prepared

Architecture and roadmap proposal

Prepared

Final owner approvals

Pending

Implementation

Pending

Final production verification

Pending

Workflow status, not an overall website quality score.

## **34. Final definition of done**

**Release readiness checklist**

0/16

All approved functional requirements implemented

All release-blocking defects resolved

No whole-page graphics failures

Performance budgets measured and satisfied

No unresolved release-blocking security findings

Professional information verified

Résumé publicly accessible

Critical accessibility requirements verified

Supported browser tests passing

Automated regression tests passing

SEO and social metadata validated

Production deployment traceable

Rollback procedure verified

Owner approves visual design

Owner explicitly approves deployment

Post-deployment verification passes

Manual planning checklist. Checking an item does not independently verify it.

## **35. Final recommendation**

**Do not send Prompt 7.** The 300-question investigation is sufficient.

The correct next sequence is:

1

Save this final analytical report as document 06.

2

Approve the major architecture and product decisions.

3

Prepare MASTER_PROJECT_REQUIREMENTS.md.

4

Synchronize all approved documentation with the implementation worktree.

5

Execute Phase 00 — Project Preparation.

6

Review the Phase 00 completion report.

7

Execute Phase 01 — Critical Reliability.

8

Continue one approved phase at a time.

The objective is not simply to make the portfolio look better. It is to create a fast, reliable, secure, accessible, original and professionally credible website that can be maintained for years.

**Final status:** I have analyzed the supplied Round 6 report, identified its inconsistencies and refined the proposed implementation roadmap. I have not independently accessed the source repository, modified any website files or approved any architectural changes on your behalf. All proposed decisions remain subject to your approval.