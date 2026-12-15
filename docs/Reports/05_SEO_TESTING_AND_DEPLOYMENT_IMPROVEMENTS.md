# **Round 5 — My Analytical Report**

**Recommended filename:** `docs/05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md`

I have reviewed OpenCode's answers to Questions 201–250. This report contains my analysis, corrections, recommended improvements and future implementation requirements—not simply a repetition of OpenCode's answers.

Round 5 has identified several important problems beyond website design and performance, particularly incorrect SEO configuration, inaccessible resume content, missing automated testing and unverified deployment provenance.

## **1. Current production readiness**

OpenCode's heuristic production readiness assessment

# **38.75%**

31 / 80 points

This is a subjective engineering assessment, not a Lighthouse score or measured production reliability.

SEO metadata

2/4

Crawlability

1/4

Indexability controls

1/4

Social sharing

1/4

Link reliability

2/4

Content accuracy

1/4

Resume accessibility

1/4

Testing infrastructure

0/4

Browser verification

1/4

Accessibility

2/4

Performance

1/4

Reliability

1/4

Security

2/4

Hosting and provenance

2/4

Network and CDN

3/4

Caching

2/4

CI/CD and monitoring

0/4

Privacy

3/4

Documentation

2/4

Maintainability

2/4

The website has a functioning foundation, but it is not yet at the production quality level we are targeting. The scorecard also penalizes areas where verification is missing, so it should not be interpreted as proof that those areas are defective.&#x20;

Pasted text(8).txt



## **2. Most important findings**

| Finding                                                               | Priority |
| --------------------------------------------------------------------- | -------- |
| Entire website crashes when optional 3D graphics fail                 | P0       |
| Canonical URL incorrectly points to a GitHub repository               | P1       |
| Resume requires Google Drive authentication in the tested environment | P1       |
| No automated testing infrastructure                                   | P1       |
| Essential content absent from initial HTML                            | P1       |
| Professional information discrepancies                                | P1       |
| Excessive initial resource transfer                                   | P1       |
| Accessibility and navigation defects                                  | P1       |
| Deployment source revision unknown                                    | P1       |
| Previous improvement documents untracked                              | P1       |
| Missing security headers                                              | P2       |
| Inefficient browser caching policy                                    | P2       |
| Missing social sharing image                                          | P2       |
| No documented recovery procedure                                      | P2       |

## **3. Important discovery: Your documentation is not missing**

OpenCode finally identified why previous rounds could not find your improvement documents.

**Main repository**

`D:/projets/hariombalang/`

&#x20;docs/

01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md

02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md

03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md

04_UI_UX_AND_CONTENT_IMPROVEMENTS.md

All four documents exist.

However, docs/ is untracked by Git.

**OpenCode active worktree**

C:/Users/Hp/.local/share/opencode/worktree/77bbfd/mighty-rocket

docs/ — absent

Detached HEAD: 7f3a0c9

All four documents were successfully read from the main repository during Round 5. The problem is Git worktree visibility, not document loss.&#x20;

Pasted text(8).txt



We must resolve this before implementation begins, otherwise future coding agents may ignore thousands of lines of previously established improvement requirements.

## **4. Complete improvement document**

# Hariom Balang Portfolio — SEO, Testing, Deployment and Production Readiness Improvements

**Document:** `05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md`

**Investigation:** Round 5 — Questions 201–250

**Status:** Investigation completed; implementation pending approval.

**Source:** OpenCode Round 5 investigation report and historical findings from Rounds 1–4.

---

# 1. Document purpose

This document establishes the recommended improvements and implementation requirements derived from the fifth technical investigation of the Hariom Balang portfolio website.

The objective is to transform the existing portfolio into a professional, reliable, secure, accessible, search-friendly and maintainable production website.

This document supplements:

- `01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md`
- `02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md`
- `03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md`
- `04_UI_UX_AND_CONTENT_IMPROVEMENTS.md`

Newer verified evidence takes precedence over older assumptions.

This document does not authorize implementation, deployment, dependency installation or changes to professional information.

---

# 2. Executive assessment

The website currently has a functional React/Vite foundation and a publicly accessible Netlify deployment.

However, significant improvements are required in:

- Production reliability.
- Technical SEO.
- Search engine discoverability.
- Professional content accuracy.
- Resume accessibility.
- Automated testing.
- Accessibility.
- Initial loading performance.
- Hosting configuration.
- Browser caching.
- Deployment provenance.
- Security headers.
- Continuous integration.
- Release management.
- Documentation.
- Long-term maintainability.

The most serious confirmed defect remains complete application failure when optional 3D graphics cannot initialize or load.

The website should prioritize professional content availability over decorative visual effects.

A recruiter must be able to access the portfolio, projects, experience, resume and contact information regardless of graphics capability, network quality or animation preferences.

---

# 3. Current technical baseline

| Metric                              | Current reported value                                                 |
| ----------------------------------- | ---------------------------------------------------------------------- |
| Production hosting                  | Netlify                                                                |
| Production URL                      | [https://hariombalang.netlify.app/](https://hariombalang.netlify.app/) |
| Local Git revision                  | 7f3a0c9                                                                |
| Active worktree                     | Detached HEAD                                                          |
| Build status                        | Successful                                                             |
| Production artifact size            | 23,306,952 bytes                                                       |
| Production artifact size in MiB     | 22.23 MiB                                                              |
| Build output files                  | 104                                                                    |
| Latest Vite build duration          | 22.10 seconds                                                          |
| Latest total build duration         | 29.48 seconds                                                          |
| Desktop cold transfer               | Approximately 20.75 MB                                                 |
| Mobile cold transfer                | Approximately 4.93 MB                                                  |
| Desktop cold median FCP/LCP         | 2.848 seconds                                                          |
| Mobile cold median FCP/LCP          | 2.564 seconds                                                          |
| Throttled desktop FCP               | 4.172 seconds                                                          |
| Throttled mobile FCP                | 4.184 seconds                                                          |
| Desktop WebGL contexts              | 16                                                                     |
| Mobile WebGL contexts               | 8                                                                      |
| Dependency audit entries            | 42                                                                     |
| Production dependency audit entries | 13                                                                     |
| Critical development audit entries  | 2                                                                      |
| Lint errors                         | 109                                                                    |
| Lint warnings                       | 27                                                                     |
| Automated project tests             | None found                                                             |
| CI workflows                        | None found in repository                                               |
| Tested browser                      | Chromium 158                                                           |
| Physical-device testing             | Not performed                                                          |
| Lighthouse scores                   | Unavailable                                                            |
| Field Core Web Vitals               | Unavailable                                                            |
| Search Console data                 | Unavailable                                                            |

Historical performance and security measurements have not all been repeated during Round 5.

These figures must not be presented as current production field measurements.

---

# 4. Production readiness scorecard

OpenCode evaluated 20 areas using a 0–4 scoring system.

| Area                               | Score |
| ---------------------------------- | ----- |
| SEO metadata                       | 2/4   |
| Crawlability                       | 1/4   |
| Indexability controls              | 1/4   |
| Social sharing                     | 1/4   |
| Link reliability                   | 2/4   |
| Content accuracy                   | 1/4   |
| Resume accessibility               | 1/4   |
| Testing infrastructure             | 0/4   |
| Browser compatibility verification | 1/4   |
| Accessibility                      | 2/4   |
| Performance                        | 1/4   |
| Reliability                        | 1/4   |
| Security                           | 2/4   |
| Hosting and provenance             | 2/4   |
| Network and CDN                    | 3/4   |
| Caching                            | 2/4   |
| CI/CD and monitoring               | 0/4   |
| Privacy                            | 3/4   |
| Documentation                      | 2/4   |
| Maintainability                    | 2/4   |
| Total                              | 31/80 |

Reported readiness: 38.75%.

Important limitations:

- This is a heuristic engineering score.
- It is not a measured reliability percentage.
- It is not a Lighthouse score.
- All categories are equally weighted despite different business impacts.
- Missing verification sometimes reduces the score.
- Remote CI/CD and monitoring settings have not been inspected.
- Browser compatibility has not been disproven simply because other browsers were unavailable.

Future readiness assessments should distinguish:

1. Confirmed defects.
2. Missing functionality.
3. Missing verification.
4. Subjective recommendations.
5. Measured outcomes.

A production release should depend on passing essential acceptance criteria, not merely achieving a high aggregate score.

---

# 5. Documentation visibility and Git worktree problem

## Confirmed finding

All four previous improvement documents exist in:

`D:/projets/hariombalang/docs/`

Document lengths reported:

| Document | Lines |
| -------- | ----- |
| Round 1  | 927   |
| Round 2  | 2,314 |
| Round 3  | 940   |
| Round 4  | 1,521 |
| Total    | 5,702 |

OpenCode is working in a separate directory:

`C:/Users/Hp/.local/share/opencode/worktree/77bbfd/mighty-rocket`

The active worktree is detached at commit `7f3a0c9`.

The main repository uses branch `main`.

The documentation directory is untracked in the main repository and absent from the active worktree.

## Required improvements

- Establish the authoritative repository.
- Establish the intended implementation branch.
- Preserve all existing investigation documents.
- Review documentation for sensitive information before tracking it.
- Track approved documentation in Git.
- Ensure the active implementation worktree contains the approved documentation revision.
- Verify documentation availability before every implementation phase.
- Establish a clear README reference to the master requirements.
- Prevent AI coding agents from working against incomplete requirements.

Important: committing documentation in the main repository does not automatically update an existing detached worktree. The implementation worktree must explicitly use a revision containing those documents.

Do not automatically switch branches, commit or merge without owner approval.

## Acceptance criteria

- All approved requirements documents are available in the active implementation worktree.
- Documentation revisions are traceable.
- Coding agents can identify the authoritative requirements.
- No sensitive investigation data is accidentally published.
- No implementation begins with missing requirements.

---

# 6. Canonical URL correction

## Confirmed defect

The canonical URL in `index.html:14` points to:

`https://github.com/hariom710/harry-portfolio.git`

The actual production website is currently:

`https://hariombalang.netlify.app/`

A Git repository URL is not the correct canonical URL for the portfolio page.

## Impact

- Incorrect canonicalization signals.
- Potential search engine confusion.
- Inconsistent social sharing metadata.
- Reduced clarity regarding the preferred website address.

## Required improvements

- Confirm the intended permanent production domain.
- Set the canonical URL to the approved production website.
- Use absolute HTTPS URLs.
- Keep canonical metadata consistent with sitemap URLs.
- Keep Open Graph URLs consistent with the canonical URL.
- Keep structured data URLs consistent.
- Define canonical URLs individually if project pages are introduced.
- Prevent preview deployments from becoming competing canonical versions.

## Acceptance criteria

- Canonical URL points to the correct accessible production page.
- Canonical destination returns the intended content.
- No canonical URL points to a repository or unrelated website.
- Canonical configuration is validated in CI.

Priority: P1.

---

# 7. Search engine crawlability

## Current implementation

The initial HTML contains:

- Page title.
- Meta description.
- Metadata.
- JSON-LD.
- Empty React root.
- JavaScript entry script.

The initial HTML does not contain the complete visible professional content.

The following depend on JavaScript execution:

- Hero content.
- About.
- Experience.
- Projects.
- Education.
- Certifications.
- Navigation.
- Contact information.

With JavaScript disabled, the current website is effectively empty.

Previous investigations also confirmed complete application failure when graphics initialization fails.

## Required improvements

Essential professional content should be available in the initial HTML wherever practical.

This should include:

- Name.
- Primary professional headline.
- Professional summary.
- Experience.
- Featured projects.
- Education.
- Essential navigation.
- Resume link.
- Contact alternatives.

Optional graphics and interactive effects should progressively enhance the page.

The website should not require WebGL to display professional information.

## Architecture options

### Option A — Improved React SPA

Retain client-side rendering and fix metadata, reliability and performance.

Advantages:

- Lowest migration complexity.
- Existing React components remain reusable.
- Minimal architecture changes.

Disadvantages:

- Professional content remains dependent on JavaScript.
- Limited initial HTML completeness.
- Continued rendering dependency for crawlers.

### Option B — React/Vite with build-time prerendering

Generate essential professional content into HTML during the production build.

Advantages:

- Retains existing React ecosystem.
- Improves initial content availability.
- Supports static hosting.
- Reduces dependence on successful client-side rendering.

Disadvantages:

- Additional build complexity.
- Hydration and browser-only component compatibility must be evaluated.
- Requires careful separation of optional graphics.

### Option C — Static-first architecture with interactive components

Render essential content statically and introduce JavaScript only for required interactions.

Advantages:

- Strong initial content availability.
- Potentially smaller JavaScript requirements.
- Suitable for dedicated project pages.
- Reduced dependency on client-side rendering.

Disadvantages:

- Higher migration effort.
- Existing component architecture may require substantial changes.
- Requires new architectural decisions.

## Recommendation

Evaluate Option B and Option C in Round 6.

Do not select a new framework merely because it supports static generation.

The final architecture must be selected based on measured performance, maintenance cost, accessibility, reliability and implementation complexity.

---

# 8. Progressive enhancement and failure isolation

This is a permanent architectural requirement.

The following must never depend on successful graphics initialization:

- Name.
- Professional headline.
- Navigation.
- Experience.
- Project descriptions.
- Resume access.
- Contact information.

Optional visual components must be isolated.

Required mechanisms:

- Localized React error boundaries.
- Static fallbacks.
- Independent graphics loading states.
- Graceful handling of unavailable WebGL.
- Graceful handling of missing models.
- Graceful handling of context loss.
- Reduced-motion alternatives.
- Network failure handling.

Important distinction:

React error boundaries handle certain rendering and lifecycle errors. They do not automatically handle every asynchronous error, event-handler failure or network rejection.

Appropriate error handling is required at each failure boundary.

Priority: P0.

---

# 9. Professional title and metadata strategy

The current page title is:

`Hariom Balang | Full Stack Developer & Software Engineer Portfolio`

The meta description reportedly repeats the name four times and contains numerous keywords.

The website also rotates seven professional roles in the hero section.

This creates inconsistent professional positioning.

## Recommended improvements

- Establish one primary professional identity.
- Establish a limited number of supporting specializations.
- Keep the primary identity consistent across the website.
- Align the page title, hero headline, resume and structured data.
- Remove repetitive keyword stuffing.
- Write descriptions for humans rather than search engine manipulation.
- Avoid unsupported professional titles.

## Proposed positioning

Primary candidate:

Software Engineer — Backend, Full-Stack and Applied Machine Learning.

Supporting capabilities may include:

- C# and ASP.NET Core.
- Python and Django.
- REST APIs.
- SQL databases.
- Full-stack development.
- Applied machine learning.
- Docker and CI/CD.

This is a proposed professional direction, not an approved replacement for the current identity.

## Acceptance criteria

- One consistent primary professional headline.
- Accurate supporting specializations.
- No contradictory professional metadata.
- No fabricated experience or seniority.
- Owner-approved final wording.

---

# 10. Search intent and keyword strategy

Relevant qualitative search categories include:

| Search intent                 | Supporting evidence               |
| ----------------------------- | --------------------------------- |
| Hariom Balang                 | Professional identity             |
| Software Engineer             | Existing professional positioning |
| Backend Developer             | Capgemini experience              |
| .NET Developer                | C# and REST API work              |
| Python Developer              | Python projects and internship    |
| Full-Stack Developer          | Existing web development evidence |
| Applied Machine Learning      | EVOptima and ML projects          |
| EV charging demand prediction | EVOptima project                  |

## Requirements

- Use relevant terminology naturally.
- Include meaningful project descriptions.
- Explain engineering decisions.
- Describe technologies in context.
- Include verified outcomes.
- Avoid repetitive keyword lists.
- Avoid unsupported ranking claims.
- Avoid inventing search volumes.

The existing meta keywords tag should not be treated as an important Google ranking mechanism.

Search engine discoverability should be based on useful, accurate content and technically accessible pages.

---

# 11. Semantic HTML architecture

## Current findings

| Element    | Count |
| ---------- | ----- |
| Header     | 0     |
| Navigation | 1     |
| Main       | 0     |
| Footer     | 1     |
| Sections   | 10    |
| H1         | 1     |
| H2         | 6     |
| H3         | 27    |
| Skip links | 0     |

The heading hierarchy is mostly logical.

However, important semantic landmarks and accessible controls are missing.

## Required improvements

- Introduce a semantic header.
- Introduce a main content landmark.
- Provide a skip-to-content link.
- Give meaningful sections accessible names.
- Use article elements for appropriate standalone project content.
- Use semantic lists for appropriate timelines and grouped information.
- Use native buttons for actions.
- Use native links for navigation.
- Remove inappropriate clickable div elements.
- Preserve meaningful heading hierarchy.

## Important correction

Missing semantic landmarks are primarily accessibility and structural problems.

Adding a main element or article element does not independently guarantee improved search rankings.

Priority: P1.

---

# 12. Structured data improvements

## Current implementation

The website includes JSON-LD Person structured data.

Reported properties include:

- Name.
- Job title.
- Description.
- Education.
- Known technologies.
- Credentials.

No independent schema validation tool was available.

## Required improvements

Evaluate appropriate structured data types:

- Person.
- ProfilePage.
- WebSite.
- CreativeWork.
- SoftwareApplication, where semantically appropriate.

Potential properties:

- Name.
- Approved professional title.
- Canonical URL.
- Approved professional image.
- Verified professional profiles.
- Verified education.
- Verified credentials.
- Relevant projects.

## Restrictions

- Do not add inaccurate employment details.
- Do not describe a former employer as a current employer.
- Do not publish unnecessary personal information.
- Do not include unverified credentials.
- Do not invent structured data merely to obtain search features.
- Do not assume that every valid schema type qualifies for Google rich results.

## Acceptance criteria

- JSON-LD parses successfully.
- Properties are semantically appropriate.
- Structured data matches visible content.
- Structured data uses approved canonical URLs.
- No unsupported professional claims.
- Validation completed using appropriate tools.

---

# 13. Robots.txt and sitemap strategy

## Current findings

- Production robots.txt returns HTTP 404.
- Production sitemap.xml returns HTTP 404.
- Robots metadata permits indexing.
- No X-Robots-Tag restriction was observed.

## Important correction

A missing robots.txt file does not automatically prevent crawling.

A sitemap is also not mandatory for a small single-page portfolio.

These findings represent missing optional infrastructure and configuration opportunities rather than proof of indexing failure.

## Recommended improvements

Introduce a deliberate crawling policy.

If a sitemap is used:

- Include only canonical indexable URLs.
- Use valid XML.
- Use absolute HTTPS URLs.
- Exclude nonexistent pages.
- Exclude preview deployments.
- Exclude duplicate URLs.
- Avoid listing section hash fragments as separate pages.

For a single-page portfolio, one canonical URL is sufficient.

If dedicated project pages are introduced, include their individual canonical URLs.

## Acceptance criteria

- Production crawling policy is intentional.
- Sitemap, if present, contains valid canonical URLs.
- Preview deployment indexing behavior is verified.
- No accidental blocking of essential content.

---

# 14. Search Console and indexing verification

The website contains Google verification metadata and a verification file.

However, this does not establish that:

- A Search Console property is currently active.
- The website is indexed.
- Search Console has accepted the canonical URL.
- Search performance is satisfactory.

## Required future verification

With owner-authorized access:

- Confirm property ownership.
- Inspect the canonical production URL.
- Check indexing status.
- Check Google-selected canonical URL.
- Inspect crawl and rendering results.
- Review indexing errors.
- Review sitemap status.
- Review search impressions.
- Review search queries.
- Review Core Web Vitals availability.

Bing Webmaster Tools may be considered if useful.

Do not introduce unnecessary SEO services.

## Acceptance criteria

- Indexing status is verified rather than assumed.
- Search engine selected canonical is reviewed.
- Important pages are discoverable.
- No fabricated search metrics.

---

# 15. Open Graph and social sharing

## Current findings

Present:

- Open Graph title.
- Description.
- Website type.
- Site name.

Missing:

- Open Graph image.
- Open Graph URL.
- Image dimensions.
- Image alternative text.

The actual appearance of shared links has not been tested on social platforms.

## Required improvements

Create an approved professional social sharing image.

Recommended candidate:

- 1200 × 630 pixels.
- Clear professional name.
- Approved professional headline.
- Minimal visual composition.
- Consistent portfolio branding.
- No excessive technology logos.
- No unsupported achievements.

Use an absolute production image URL.

Add appropriate metadata:

- og:title.
- og:description.
- og:url.
- og:image.
- og:image:width.
- og:image:height.
- og:image:alt.

Test sharing behavior on relevant platforms.

## Important correction

Social sharing scrapers generally depend on metadata rather than visible body content.

Prerendering professional content alone does not automatically fix social previews.

The missing Open Graph image and URL should be corrected independently.

Priority: P2.

---

# 16. Twitter/X metadata and browser identity

Current Twitter metadata specifies a large-image card without an associated image.

The website has an SVG favicon.

No Apple touch icon, web manifest or theme-color metadata was found.

## Recommended improvements

- Add a suitable social sharing image reference.
- Maintain consistent browser identity.
- Optimize favicon assets.
- Provide fallback icon formats if required.
- Evaluate Apple touch icon usefulness.
- Add appropriate theme-color metadata if beneficial.
- Validate favicon availability in production.

## Restrictions

- Do not introduce PWA functionality without a real requirement.
- Do not introduce service workers solely for appearance.
- Do not add unnecessary offline caching complexity.
- Do not create multiple redundant icon formats without a compatibility need.

---

# 17. Internal navigation improvements

## Current findings

- Work navigation points to Experience.
- Projects use a separate works section.
- Skills, credentials and coding profiles lack direct navigation entries.
- Direct hash navigation fails in tested fresh contexts.
- Reloading a hash URL does not restore the intended section.
- Browser back and forward behavior reportedly works.

## Proposed navigation structure

- Home.
- Projects.
- Experience.
- Skills.
- About.
- Contact.
- Resume.

The final number of navigation items must be evaluated against desktop and mobile usability.

Not every section requires a top-level navigation item.

## Required improvements

- Use meaningful destination names.
- Maintain consistent section identifiers.
- Fix direct section navigation.
- Fix reload behavior.
- Support browser history.
- Maintain fixed-header scroll offsets.
- Implement accessible mobile navigation.
- Support keyboard interaction.
- Restore focus appropriately.
- Avoid unnecessary routing dependencies.

## Acceptance criteria

- All navigation destinations exist.
- Direct section URLs work.
- Reload preserves intended navigation behavior.
- Mobile menu is keyboard accessible.
- No ambiguous Work/Experience/Projects mapping.
- No essential content is unreachable.

Priority: P1.

---

# 18. External link reliability

The portfolio contains links to:

- GitHub.
- LinkedIn.
- Coding profiles.
- Google Drive.
- Project repositories.
- Project demonstrations.
- Credential verification.
- Social platforms.

All 19 inspected external anchors reportedly include noopener and noreferrer.

Three window\.open calls lack explicit noopener configuration.

## Required improvements

- Create a centralized external link inventory.
- Validate URL syntax.
- Validate essential link availability.
- Replace generic credential links with specific evidence where available.
- Correct misleading link labels.
- Use native anchors for navigation.
- Ensure safe new-tab behavior.
- Remove links only after confirming they are obsolete.
- Distinguish private repositories from broken repositories.

## Automated validation policy

A link checker must distinguish:

- Successful response.
- Redirect.
- Authentication requirement.
- Rate limit.
- Bot protection.
- Timeout.
- Confirmed missing destination.

Do not classify every HTTP 403 or 429 response as a broken link.

Do not allow unreliable third-party availability checks to unnecessarily block all deployments.

Essential owner-controlled links should receive stricter verification.

---

# 19. Resume accessibility

## Current finding

The resume is hosted through Google Drive.

The tested response displayed a sign-in requirement.

The actual PDF content could not be inspected.

The same URL is used in desktop and mobile navigation.

## Impact

A recruiter may be unable to access the resume without authentication.

This is a significant professional usability problem.

## Required improvements

- Obtain the latest owner-approved resume.
- Verify its factual accuracy.
- Review unnecessary personal information.
- Confirm public publishing permission.
- Provide reliable access without mandatory authentication.
- Use accurate link labels.
- Verify desktop and mobile access.
- Maintain clear resume version management.

## Recommended approach

A publicly accessible, optimized PDF hosted with the portfolio is a strong candidate.

An accessible HTML resume may be added if its maintenance cost is justified.

The final approach requires owner approval.

## Acceptance criteria

- Resume opens in a signed-out browser.
- Resume is accessible on desktop and mobile.
- Correct file type is served.
- Resume is readable and professionally formatted.
- No private information is published without approval.
- Website and resume information are consistent.

Priority: P1.

---

# 20. Professional content accuracy

The investigation identified discrepancies between website content and previously supplied resume information.

| Field                       | Website          | Previously supplied resume |
| --------------------------- | ---------------- | -------------------------- |
| B.Tech CGPA                 | 8.05             | 8.08                       |
| HSC                         | 88%              | 88.20%                     |
| SSC                         | 94%              | 91.67%                     |
| Capgemini dates             | Jan 2026–Present | Jan–May 2026               |
| B.Tech dates                | 2022–2026        | Nov 2022–Jun 2026          |
| Patent status               | Filed            | Published                  |
| EVOptima R²                 | Not displayed    | 0.92                       |
| Workforce Management System | Not displayed    | Included                   |
| Crypto project              | Python/SQLite    | Flask also mentioned       |

## Important distinction

Not all these entries are confirmed contradictions.

For example:

- Rounded HSC marks may be consistent with the exact percentage.
- Year-only education dates may be consistent with month-specific dates.
- A project may use both Flask and SQLite.
- Missing project information is not necessarily inaccurate information.

However, the CGPA, SSC percentage, employment dates and patent status require explicit verification.

## Required improvements

- Establish an authoritative professional content source.
- Verify academic records.
- Verify employment dates.
- Verify project technologies.
- Verify patent publication status.
- Verify project metrics.
- Verify current professional availability.
- Align website, resume and structured data.

No disputed value should be changed automatically.

Priority: P1.

---

# 21. Project evidence and case study verification

The existing portfolio displays:

- EVOptima.
- GloriousSafari.
- Crypto Manager.

The public repository contents were not independently inspected during Round 5.

The Workforce Management System project is absent from the current website.

## Required improvements

For every featured project, establish:

- Accurate project title.
- Problem statement.
- Project purpose.
- Personal contribution.
- Technology stack.
- Architecture.
- Engineering decisions.
- Challenges.
- Testing approach.
- Verified results.
- Screenshots.
- Repository availability.
- Demonstration availability.
- Project limitations.

## Evidence requirements

For machine learning metrics:

- Identify the evaluation metric.
- Identify the dataset.
- Identify the evaluation methodology.
- Identify train/test separation.
- Avoid misleading comparisons.
- Publish results only when supporting evidence exists.

For patent-related claims:

- Verify the official status.
- Distinguish filed, published and granted.
- Verify the owner's role.
- Use accurate terminology.

Do not invent technical achievements to make the portfolio more impressive.

---

# 22. Credential and achievement architecture

The website displays eight credential cards.

Most credential links reportedly point to a generic Google Drive folder.

The Oracle credential has a specific badge URL.

## Required improvements

Separate credential categories:

- Professional certification.
- Course completion.
- Training.
- Internship.
- Workshop.
- Participation.
- Competition.
- Achievement.

Avoid describing every completed course as a professional certification.

## Proposed data structure

Each credential should support:

- Unique identifier.
- Title.
- Issuer.
- Credential category.
- Issue date.
- Optional expiration date.
- Optional public credential identifier.
- Verification URL.
- Evidence asset.
- Verification status.
- Relevant skills.
- Display priority.

## Evidence status

- Verified.
- Owner-reported.
- Pending verification.
- Expired, where applicable.

Do not publish private credential identifiers without approval.

---

# 23. Centralized professional content

Professional information is currently distributed across:

- constants/index.js.
- About.jsx.
- CodingProfiles.jsx.
- index.html.
- README.
- Individual components.

This increases the likelihood of conflicting information.

## Required improvements

Establish one authoritative content layer.

Suggested categories:

- Profile.
- Professional identity.
- Experience.
- Education.
- Projects.
- Skills.
- Credentials.
- Coding profiles.
- Social links.
- Resume metadata.
- Contact configuration.
- SEO metadata.

Generate or derive repeated professional metadata from the authoritative content where practical.

Keep content separate from presentation components.

Do not create unnecessary databases or content management systems for a small static portfolio.

---

# 24. Automated content validation

Introduce lightweight validation to prevent avoidable content errors.

## Required checks

- Required fields.
- Unique identifiers.
- Valid URL syntax.
- Allowed URL protocols.
- Valid dates.
- Consistent date ranges.
- Existing image references.
- Appropriate alternative text.
- Required project evidence fields.
- Consistent professional identity.
- Correct canonical URLs.
- Missing resume references.
- Credential classification.
- Stale availability information.

## Recommended implementation

Evaluate a lightweight Node.js validation script before introducing additional libraries.

TypeScript or schema-validation libraries may be considered if justified by the final architecture.

Important: repeated URLs are not automatically invalid. For example, the same resume URL can legitimately appear in multiple navigation locations.

Validation should detect unintended duplication, not prohibit all repetition.

---

# 25. Current testing infrastructure

The existing package scripts include:

- dev.
- build.
- preview.
- lint.
- deploy.

No project test script was found.

No automated unit, integration or end-to-end test suite was found.

Playwright MCP has been used for investigations, but this is not equivalent to a maintained project test suite.

## Required improvements

Establish a layered testing architecture:

1. Static analysis.
2. Content validation.
3. Unit tests.
4. Component tests.
5. Integration tests.
6. End-to-end tests.
7. Accessibility tests.
8. Visual regression tests.
9. Performance regression tests.
10. Security regression checks.

Do not introduce every available testing framework.

Select the smallest practical toolset that provides reliable coverage.

Priority: P1.

---

# 26. Unit testing requirements

Suitable unit-test targets include:

- Contact form validation.
- URL validation.
- Content validation.
- Navigation mapping.
- Date formatting.
- Credential classification.
- Responsive decision logic.
- Graphics capability detection.
- Motion preference logic.
- Asset selection.
- Error-state selection.

## Recommended tool evaluation

- Node.js built-in test runner for pure logic.
- Vitest if component and Vite integration justify it.
- Other frameworks only when necessary.

Prefer simple, deterministic tests.

Avoid testing implementation details that do not affect observable behavior.

---

# 27. Component and integration testing

Required component coverage:

- Desktop navigation.
- Mobile navigation.
- Hero.
- Project cards.
- Project case studies.
- Experience.
- Skills.
- Credentials.
- Resume action.
- Contact form.
- Graphics fallbacks.
- Error boundaries.
- Footer.

## Contact testing

Mock the contact service.

Test:

- Empty submission.
- Invalid email.
- Whitespace-only values.
- Excessive input length.
- Duplicate submission.
- Loading state.
- Successful response.
- Failed response.
- Timeout.
- Retry behavior.
- Form reset behavior.

No automated test may send real contact messages.

## Graphics testing

Mock unavailable graphics capabilities and failed asset loading.

Verify that the rest of the website remains usable.

---

# 28. End-to-end testing requirements

Required user journeys:

1. First website visit.
2. Navigate to projects.
3. Navigate to experience.
4. Navigate to skills.
5. Open resume.
6. Open project repository.
7. Read project case study.
8. Open and close mobile navigation.
9. Navigate using keyboard only.
10. Validate contact form.
11. Mock successful contact submission.
12. Mock failed contact submission.
13. Use browser back and forward.
14. Open direct section URL.
15. Reload section URL.
16. Enable reduced motion.
17. Disable WebGL.
18. Use slow network.
19. Simulate missing image.
20. Open unknown URL.

Add regression tests for confirmed defects from previous investigation rounds.

Critical user journeys must pass before production release.

---

# 29. Browser compatibility strategy

## Current verification

Only Chromium 158 has been tested.

The following remain unverified:

- Firefox.
- Microsoft Edge.
- Safari.
- iOS Safari.
- Android Chrome.
- WebKit automation.

## Required future testing

- Chromium.
- Firefox.
- WebKit.
- Actual Safari where available.
- Actual Android Chrome where available.
- Edge smoke testing where practical.

## Important distinctions

- Chromium automation is not proof of complete Chrome or Edge compatibility.
- WebKit automation is not equivalent to testing every Safari version.
- Browser emulation is not equivalent to physical-device testing.

Test supported browsers based on realistic visitor needs.

Do not introduce excessive compatibility complexity for obsolete browsers without a clear requirement.

---

# 30. Responsive and physical-device testing

Historical emulation results:

| Viewport    | Horizontal overflow | WebGL contexts |
| ----------- | ------------------- | -------------- |
| 320 × 568   | 36 px               | 8              |
| 360 × 800   | 36 px               | 8              |
| 390 × 844   | 36 px               | 8              |
| 414 × 896   | 36 px               | 8              |
| 768 × 1024  | None reported       | 8              |
| 1024 × 768  | None reported       | 16             |
| 1280 × 720  | None reported       | 16             |
| 1440 × 900  | None reported       | 16             |
| 1920 × 1080 | None reported       | 16             |
| 2560 × 1440 | None reported       | 16             |

The mobile overflow was attributed to EducationCard animation transforms in About.jsx.

## Required improvements

- Fix the underlying overflow source.
- Do not merely hide overflow globally.
- Test portrait and landscape layouts.
- Test text enlargement.
- Test browser zoom.
- Test touch interaction.
- Test high-DPR displays.
- Test low-performance hardware.
- Test physical mobile devices where available.

## Acceptance criteria

- No unintended horizontal scrolling.
- Essential content remains readable.
- Interactive controls remain accessible.
- Layout does not depend on animation completion.
- Mobile navigation remains usable.
- No overlapping essential content.

---

# 31. Accessibility testing strategy

Confirmed or historically observed issues include:

- Missing main and header landmarks.
- Missing skip link.
- Unnamed icon controls.
- Unnamed hero scroll link.
- Non-keyboard-accessible clickable elements.
- Mobile menu Escape behavior failure.
- Inadequate focus management.
- Blocking alert-based form feedback.
- Reduced-motion preference not adequately respected.
- Mobile horizontal overflow.

Selected measured contrast ratios passed AA thresholds.

This does not establish that all website colors satisfy WCAG requirements.

## Required testing

- Automated accessibility checks.
- Manual keyboard walkthrough.
- Focus order verification.
- Focus visibility verification.
- Screen-reader testing.
- Form error announcement testing.
- Text enlargement.
- Zoom and reflow.
- Touch target testing.
- Reduced-motion testing.
- Graphics-independent content testing.

## Target

WCAG 2.2 AA.

Do not claim compliance solely from a Lighthouse or automated accessibility score.

Priority: P1.

---

# 32. Visual regression testing

Create approved screenshot baselines after the redesigned interface is stable.

Recommended viewports:

- 1440 × 900.
- 1024 × 768.
- 768 × 1024.
- 390 × 844.
- 320 × 568.

Capture:

- Hero.
- Navigation.
- About.
- Experience.
- Projects.
- Skills.
- Contact.
- Footer.
- Mobile menu.
- Loading states.
- Error states.
- Reduced-motion states.

## Deterministic testing

- Disable unnecessary animation during baseline capture.
- Wait for required fonts and images.
- Stabilize dynamic dates.
- Mock nondeterministic content.
- Use static graphics fallbacks where appropriate.
- Use consistent browser versions and device settings.

Do not rely solely on networkidle as proof that the page is visually ready.

Use explicit readiness conditions.

Pixel-difference tolerances must be calibrated against actual rendering variability.

---

# 33. Performance regression testing

## Historical baseline

| Metric                 | Reported value |
| ---------------------- | -------------- |
| Desktop cold FCP/LCP   | 2,848 ms       |
| Mobile cold FCP/LCP    | 2,564 ms       |
| Desktop throttled FCP  | 4,172 ms       |
| Mobile throttled FCP   | 4,184 ms       |
| Desktop cold transfer  | 20.75 MB       |
| Mobile cold transfer   | 4.93 MB        |
| Desktop WebGL contexts | 16             |
| Mobile WebGL contexts  | 8              |

Unavailable:

- Official TBT.
- Valid INP measurement.
- Speed Index.
- Lighthouse scores.
- Production field Core Web Vitals.

## Required methodology

- Define test browser and version.
- Define viewport.
- Define CPU throttling.
- Define network throttling.
- Define cache state.
- Define resource measurement scope.
- Register observers before navigation.
- Perform repeated measurements.
- Report median and variability.
- Separate cold and warm measurements.
- Separate local and production environments.

Measure content readiness separately from optional graphics readiness.

Do not treat model download completion as proof of rendered visual readiness.

---

# 34. Performance budgets

Proposed targets:

| Metric                           | Target       |
| -------------------------------- | ------------ |
| Lighthouse Performance           | ≥95          |
| Lighthouse Accessibility         | ≥95          |
| Lighthouse SEO                   | Aim for 100  |
| Lighthouse Best Practices        | Aim for 100  |
| LCP                              | ≤2.5 seconds |
| INP                              | ≤200 ms      |
| CLS                              | ≤0.1         |
| FCP                              | ≤1.8 seconds |
| TTFB                             | ≤800 ms      |
| TBT                              | ≤200 ms      |
| Initial core compressed transfer | ≤500 KB      |

## Measurement requirements

The initial transfer budget must define:

- Included HTML.
- Included JavaScript.
- Included CSS.
- Included fonts.
- Included critical images.
- Excluded optional deferred resources.
- Measurement time boundary.
- Cache state.

The current 20.75 MB desktop total transfer cannot be directly compared with a future 500 KB core-only budget without measuring the same resource scope.

Maintain a separate budget for optional graphics and total session transfer.

Field Core Web Vitals should be evaluated at the appropriate 75th percentile when sufficient field data becomes available.

---

# 35. Failure injection and resilience

Previously confirmed failures:

- Blocking the hero model can blank the entire page.
- Disabling WebGL can blank the entire page.
- Invalid star geometry generates errors.
- WebGL texture warnings occur.

Not yet tested comprehensively:

- Optional JavaScript chunk failure.
- Font failure.
- Project image failure.
- Contact service timeout.
- Contact service outage.
- Offline transition.
- Partial asset failure.

## Required improvements

Every optional subsystem must have a failure strategy.

| Failure                     | Expected behavior                        |
| --------------------------- | ---------------------------------------- |
| WebGL unavailable           | Static visual fallback                   |
| Hero model unavailable      | Hero text remains visible                |
| Earth model unavailable     | Contact section remains usable           |
| Project image unavailable   | Meaningful image fallback                |
| Font unavailable            | Readable fallback typography             |
| Contact service unavailable | Accessible error and contact alternative |
| Slow network                | Essential content loads first            |
| Optional chunk failure      | Remaining website stays usable           |

## Acceptance criteria

Zero whole-page failures caused by optional features.

Priority: P0.

---

# 36. Security regression testing

Historical audit:

- 42 vulnerable package entries.
- Approximately 79 advisory references.
- 13 production dependency entries.
- 10 high production entries.
- 3 moderate production entries.
- 2 critical development dependency entries.

No production exploitation was demonstrated.

## Required improvements

- Re-audit dependencies during implementation.
- Separate production and development findings.
- Review actual advisory applicability.
- Prioritize reachable vulnerabilities.
- Verify package provenance.
- Review lockfile changes.
- Scan for private credentials.
- Validate contact form behavior.
- Validate external URL handling.
- Review unsafe HTML rendering.
- Validate production security headers.
- Test CSP compatibility.

Do not assume that zero critical production audit entries proves the website is secure.

Do not blindly apply forced dependency upgrades.

---

# 37. Production build artifact improvements

Latest build:

- 104 files.
- 23,306,952 bytes.
- 22.10 seconds reported by Vite.
- 29.48 seconds total wall time.

JavaScript composition:

| Chunk       | Raw size  | Gzip size |
| ----------- | --------- | --------- |
| Application | 74.90 KB  | 25.92 KB  |
| Motion      | 96.47 KB  | 32.59 KB  |
| Vendor      | 152.62 KB | 49.50 KB  |
| Three.js    | 879.01 KB | 240.87 KB |
| CSS         | 33.06 KB  | 7.14 KB   |

Warnings:

- Large JavaScript chunk.
- Outdated caniuse-lite data.
- Bundled eval-related warnings.
- Unused SMARTFARM image emitted.

## Required improvements

- Reduce unnecessary production artifacts.
- Remove confirmed unused assets.
- Reduce initial JavaScript.
- Separate optional graphics dependencies.
- Improve code splitting.
- Validate production asset paths.
- Avoid shipping development-only files.
- Verify no private credentials are included.
- Maintain reproducible build outputs.

Do not remove assets merely because they appear unused without verifying all references.

---

# 38. Hosting architecture

## Current confirmed hosting

Production website:

`https://hariombalang.netlify.app/`

Observed:

- Netlify Edge delivery.
- HTTPS.
- HSTS.
- Brotli compression on sampled JavaScript.
- CDN cache hits.
- ETag support.

Repository deployment script points to a different GitHub repository through gh-pages.

No Netlify configuration file was found.

## Unknown

- Connected Netlify source repository.
- Production branch.
- Actual remote build command.
- Publish directory.
- Remote Node version.
- Preview deployment configuration.
- Deployment approval settings.
- Environment configuration.

## Required improvements

- Identify the authoritative production hosting platform.
- Identify the authoritative source repository.
- Verify production branch.
- Document build command.
- Document publish directory.
- Document runtime versions.
- Document preview behavior.
- Establish controlled production releases.

Netlify is the recommended candidate because it currently serves the website.

Final hosting selection requires owner confirmation.

Do not remove GitHub Pages configuration until its purpose is verified.

---

# 39. Deployment provenance

## Confirmed mismatch

Local entry bundle:

`index-e35aece5.js`

Production entry bundle:

`index-848b4e4c.js`

Several other asset hashes match.

The production deployment cannot currently be mapped to a verified source revision.

## Possible explanations

- Different source commit.
- Different environment configuration.
- Different build environment.
- Different build tool version.
- Different local file state.
- Older deployment.

The exact cause is unknown.

## Required improvements

Introduce lightweight deployment provenance.

Potential metadata:

- Git commit identifier.
- Build timestamp.
- Release identifier.
- Deployment identifier.
- Build environment version.

Expose only non-sensitive information.

Maintain a release log linking:

- Approved commit.
- Build artifact.
- Deployment.
- Verification results.
- Previous known-good deployment.

## Acceptance criteria

Every production release can be traced to an approved source revision.

Priority: P1.

---

# 40. DNS, HTTPS and TLS

Round 5 observed:

- Successful DNS resolution.
- IPv4 and IPv6 records.
- Netlify wildcard certificate.
- Successful certificate verification.
- TLS 1.3 connection.
- HSTS enabled.

## Required future verification

- HTTP-to-HTTPS redirect.
- Certificate hostname coverage.
- Certificate expiration.
- Custom domain configuration, if applicable.
- DNS ownership.
- Canonical domain consistency.

Do not infer worldwide TLS behavior from one successful connection.

## Custom domain

A professional custom domain may improve memorability and branding.

However, it is not required for website quality or search indexing.

A custom domain introduces:

- Registration cost.
- Renewal responsibility.
- DNS configuration.
- Migration considerations.

The owner must decide whether to retain the Netlify subdomain or use a custom domain.

---

# 41. CDN and compression

Production delivery already benefits from Netlify Edge caching.

Sampled Three.js chunk:

| Measurement          | Value               |
| -------------------- | ------------------- |
| Raw size             | 879,010 bytes       |
| Brotli transfer size | 229,387 bytes       |
| Reduction            | Approximately 73.9% |

This is a positive infrastructure finding.

However, compression does not eliminate:

- JavaScript parsing cost.
- JavaScript execution cost.
- Memory allocation.
- GPU initialization.
- Rendering complexity.
- Model asset downloads.

## Required improvements

- Preserve supported compression.
- Reduce unnecessary code before compression.
- Optimize images and models independently.
- Verify representative asset response headers.
- Avoid introducing another CDN without a demonstrated requirement.

---

# 42. Browser caching strategy

## Current finding

Sampled production HTML and fingerprinted assets use:

`Cache-Control: public,max-age=0,must-revalidate`

This allows storage but generally requires revalidation before reuse.

The CDN can still maintain its own longer edge-cache lifetime.

Browser caching and CDN caching are different mechanisms.

## Proposed caching policy

| Resource                  | Proposed policy                |
| ------------------------- | ------------------------------ |
| HTML                      | Revalidate or short freshness  |
| Content-hashed JavaScript | Long immutable caching         |
| Content-hashed CSS        | Long immutable caching         |
| Content-hashed images     | Long immutable caching         |
| Versioned models          | Long immutable caching         |
| Unversioned models        | Moderate TTL with revalidation |
| Mutable resume PDF        | Revalidation or versioned URL  |
| Robots.txt                | Short or moderate TTL          |
| Sitemap                   | Short or moderate TTL          |

For immutable content-hashed assets, evaluate:

`Cache-Control: public,max-age=31536000,immutable`

## Restrictions

- Never apply immutable caching indiscriminately.
- Do not use long immutable caching for mutable HTML.
- Do not use immutable caching for unversioned model paths.
- Verify hosting deployment invalidation behavior.
- Preserve reliable content updates.

Priority: P2.

---

# 43. Production network latency

Observed production HTML request durations:

- 558 ms.
- 127 ms.
- 130 ms.

Median: 130 ms.

Sampled Three.js request:

- 1,415 ms total.
- 229,387 bytes Brotli transfer.

## Important limitations

These are total request durations.

They are not isolated TTFB measurements.

DNS lookup, TCP connection and TLS negotiation were not separately timed.

The test used a single network environment.

## Required improvements

Future production benchmarks should measure:

- DNS lookup.
- TCP connection.
- TLS negotiation.
- Redirect time.
- TTFB.
- Download duration.
- Total request duration.
- Transfer size.
- Protocol.
- Cache state.

Use a small number of ordinary requests.

Do not perform production stress testing without authorization.

---

# 44. Production security headers

## Current observed protections

- HTTPS.
- HSTS.

## Missing from sampled responses

- Content-Security-Policy.
- Content-Security-Policy-Report-Only.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- Explicit frame restrictions.

Other cross-origin isolation headers were also absent.

Their absence is not automatically a defect because their necessity depends on the application.

## Required improvements

Evaluate:

- X-Content-Type-Options: nosniff.
- Appropriate Referrer-Policy.
- Restricted unused browser permissions.
- Appropriate frame restrictions.
- Content Security Policy.

Do not add incompatible headers merely to improve a security scanner score.

Test actual application behavior after every security-header change.

---

# 45. Content Security Policy strategy

The website currently uses:

- Local JavaScript.
- Google Fonts.
- EmailJS.
- Three.js.
- WebGL.
- Inline style behavior.

Bundled dependencies contain eval-related build warnings.

## Required rollout

Phase A:

- Inventory actual resource destinations.
- Inventory scripts.
- Inventory inline styles.
- Inventory workers and blob URLs.
- Inventory network connections.
- Inspect JSON-LD and other inline script elements.

Phase B:

- Develop a candidate policy.
- Test in Report-Only mode.
- Review actual violations.

Phase C:

- Remove unnecessary policy exceptions.
- Verify contact functionality.
- Verify graphics.
- Verify fonts.
- Verify project content.
- Verify structured data.

Phase D:

- Enforce the approved policy.
- Repeat regression testing.

## Important corrections

Bundled eval warnings do not prove that unsafe-eval is required.

The page also contains an inline JSON-LD script element. The report's statement that no inline scripts exist is therefore imprecise. Executable inline scripts and non-executable structured data must be distinguished during CSP evaluation.

Do not introduce unsafe-inline or unsafe-eval without demonstrated necessity.

---

# 46. Contact service and privacy

Current contact implementation uses EmailJS.

The service receives:

- Name.
- Email.
- Message.
- Relevant service identifiers.
- Recipient configuration.

EmailJS dashboard settings remain unverified.

## Required improvements

- Validate and trim input.
- Enforce appropriate field lengths.
- Prevent duplicate submissions.
- Provide accessible loading feedback.
- Provide accessible success feedback.
- Provide accessible error feedback.
- Handle request failures.
- Provide a contact alternative.
- Verify provider-side abuse prevention.
- Verify service limits.
- Verify authorized origins where supported.
- Minimize unnecessary personal information.

Client-side validation alone cannot prevent direct abuse of a public contact endpoint.

## Public identifiers

EmailJS public identifiers are not equivalent to private API secrets.

Moving public identifiers into Vite environment variables does not make them confidential.

Rotate or replace identifiers only when justified by compromise, abuse or provider-specific requirements.

Do not automatically rotate intentionally public identifiers as a generic security response.

---

# 47. Third-party service minimization

Current identified third-party services:

| Service          | Trigger                |
| ---------------- | ---------------------- |
| Google Fonts     | Automatic page loading |
| EmailJS          | Contact submission     |
| Google Drive     | User opens link        |
| GitHub           | User opens link        |
| Social platforms | User opens link        |
| Coding platforms | User opens link        |
| Oracle badge     | User opens link        |

No visitor analytics or browser storage usage was found in the inspected implementation.

## Required improvements

- Maintain an accurate third-party service inventory.
- Minimize automatic third-party requests.
- Evaluate self-hosted fonts.
- Verify font licensing.
- Avoid unnecessary remote scripts.
- Avoid unnecessary embedded content.
- Document contact data transmission.
- Preserve visitor privacy.

A third-party link does not necessarily transmit visitor information before the visitor opens it.

Do not introduce tracking without owner approval.

---

# 48. Continuous integration architecture

No CI workflow was found in the inspected repository.

Remote build checks remain unverified.

## Recommended CI pipeline

### Pull request checks

- Reproducible dependency installation.
- Static analysis.
- Content validation.
- Unit tests.
- Component tests.
- Production build.
- Build artifact validation.
- Dependency security audit.
- Essential link validation.

### Release candidate checks

- End-to-end tests.
- Accessibility checks.
- Visual regression checks.
- Performance budgets.
- Failure injection.
- Production preview smoke tests.
- Owner approval.

### Scheduled maintenance checks

- Dependency advisories.
- Outdated dependencies.
- External link availability.
- Content freshness.
- Periodic performance measurements.

## Requirements

- Use npm ci with the approved lockfile.
- Pin or document the Node version.
- Keep CI permissions minimal.
- Do not expose credentials.
- Retain useful failure artifacts.
- Avoid unnecessarily expensive workflows.
- Do not automatically deploy failed builds.

Priority: P1.

---

# 49. Quality gates

## Development completion

Required:

- Successful build.
- No newly introduced lint errors.
- Relevant tests pass.
- Relevant content validation passes.

## Pull request approval

Required:

- Automated checks pass.
- No unresolved critical regressions.
- Dependency changes reviewed.
- Security findings evaluated.
- Documentation updated where necessary.

## Production release

Required:

- Critical end-to-end journeys pass.
- Graphics failure does not blank the website.
- Resume is accessible.
- Essential links work.
- Accessibility acceptance criteria satisfied.
- Performance budgets evaluated.
- Production configuration verified.
- Owner approval obtained.
- Rollback path available.

## Coverage policy

Do not require arbitrary 100% global code coverage.

Prioritize:

- Critical user journeys.
- Confirmed regression defects.
- Input validation.
- Navigation.
- Error recovery.
- Content integrity.
- Essential interactive controls.

Code coverage is currently unmeasured, not a verified numerical 0% coverage result.

---

# 50. Controlled deployment workflow

Proposed workflow:

Approved requirements\
→ Implementation branch\
→ Automated checks\
→ Code review\
→ Preview deployment\
→ Preview verification\
→ Owner approval\
→ Production promotion\
→ Post-deployment verification\
→ Release documentation.

The exact workflow must be adapted to verified Netlify settings.

## Permanent requirements

- No production deployment without owner approval.
- No deployment from an unidentified source revision.
- No automatic deployment of failed builds.
- No unreviewed changes to DNS.
- No unreviewed hosting configuration changes.
- No publishing of unapproved resume or professional information.
- No deployment without a recovery strategy.

Verify whether merging to the production branch automatically triggers deployment before defining the approval sequence.

---

# 51. Dependency maintenance policy

Current project uses npm and a committed lockfile.

Historical investigation identified:

- 25 direct dependencies.
- Duplicate maath versions.
- Duplicate fflate versions.
- Multiple security advisories.
- Dependency lifecycle scripts.

## Required improvements

- Preserve reproducible dependency installation.
- Review lockfile changes.
- Review dependency licenses.
- Review package maintenance.
- Review dependency size.
- Review browser compatibility.
- Review transitive dependencies.
- Remove unnecessary packages.
- Stage major upgrades.
- Re-run tests after upgrades.
- Document accepted security risks.

Security remediation deadlines should depend on severity, exploitability, exposure and available fixes.

Do not automatically apply every semver-compatible update without regression testing.

Automated dependency update tools are optional.

---

# 52. Error monitoring and observability

Current application lacks comprehensive error boundaries and documented monitoring.

## Required minimum

- Localized React error boundaries.
- Explicit asynchronous error handling.
- Graphics failure handling.
- Contact failure handling.
- Useful development diagnostics.
- Build failure visibility.
- Production smoke testing.

## Optional monitoring

- Basic production uptime monitoring.
- Privacy-conscious aggregate error reporting.
- Hosting-provided operational statistics.

Do not introduce a large monitoring SDK merely because the website currently lacks one.

A personal portfolio should use the minimum monitoring infrastructure necessary for reliable operation.

Do not transmit visitor messages, resume information or other sensitive content through diagnostic logs.

---

# 53. Analytics and Core Web Vitals monitoring

Current implementation has no identified visitor analytics or Real User Monitoring.

This is not automatically a defect.

## Recommended minimum

- Search Console verification.
- Periodic synthetic performance tests.
- Production uptime verification.
- Deployment health checks.
- Existing hosting statistics where useful.

If sufficient public field performance data becomes available, review it before considering a new RUM service.

## Restrictions

- No unnecessary tracking cookies.
- No fingerprinting.
- No collection of personal visitor information without a clear purpose.
- No contact-message content in analytics.
- No analytics service without owner approval.
- No fabricated visitor counts.
- No fabricated conversion rates.

Analytics must serve a defined business or operational requirement.

---

# 54. Documentation and developer experience

Recommended final documentation structure:

```
README.md

docs/
  01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md
  02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md
  03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md
  04_UI_UX_AND_CONTENT_IMPROVEMENTS.md
  05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md
  06_FINAL_IMPLEMENTATION_ROADMAP.md
  MASTER_PROJECT_REQUIREMENTS.md
```

Additional documentation may be introduced only where useful:

- Architecture guide.
- Design system guide.
- Content maintenance guide.
- Testing guide.
- Deployment guide.
- Security guide.
- Recovery guide.

Avoid creating excessive documentation that duplicates the same requirements.

## Documentation requirements

- Clearly identify authoritative requirements.
- Distinguish historical audit findings from current implementation.
- Record approved architecture decisions.
- Record implementation progress.
- Record unresolved risks.
- Keep documentation available in the active worktree.
- Update documentation when requirements change.

---

# 55. Backup and disaster recovery

Currently available recovery mechanisms reportedly include:

- Local Git history.
- Configured remote repository.
- Source assets.
- Lockfile.
- Reproducible build command.

Not verified:

- Remote repository access.
- Netlify deployment history.
- Previous known-good deployment identifiers.
- Resume source backup.
- EmailJS configuration backup.
- Credential evidence backup.
- DNS configuration records.

## Required recovery plans

| Incident                       | Proposed recovery                           |
| ------------------------------ | ------------------------------------------- |
| Failed deployment              | Restore verified previous deployment        |
| Broken build                   | Revert approved source revision and rebuild |
| Accidental deletion            | Restore from Git or approved backup         |
| Incorrect professional content | Restore verified content                    |
| Dependency regression          | Revert dependency and lockfile changes      |
| Contact service outage         | Display contact alternative                 |
| Hosting failure                | Verify hosting status and recovery options  |
| Domain failure                 | Restore verified DNS configuration          |
| Credential compromise          | Revoke or rotate affected credentials       |

## Acceptance criteria

- Recovery procedures are documented.
- Previous known-good deployment is identifiable.
- Source and content backups are verified.
- Recovery does not depend on undocumented knowledge.
- Rollback procedure is tested safely before relying on it.

---

# 56. Corrections to OpenCode's Round 5 conclusions

The following distinctions must be preserved in future implementation.

| Report conclusion                                       | Analytical correction                                            |
| ------------------------------------------------------- | ---------------------------------------------------------------- |
| Missing robots.txt is an SEO defect                     | A 404 robots.txt does not normally prevent crawling              |
| Missing sitemap prevents indexing                       | A sitemap is optional for a small website                        |
| Hash fragments can be sitemap entries                   | Section hashes should not be listed as separate canonical pages  |
| Prerendering automatically improves social sharing      | Social metadata is the primary requirement for social scrapers   |
| Static-first architecture guarantees better performance | Performance benefits must be measured                            |
| All resume differences are contradictions               | Some differences reflect rounding, detail or missing information |
| Google Drive response proves universal inaccessibility  | Signed-out browser verification is required                      |
| No tests means measured 0% coverage                     | Coverage is unmeasured                                           |
| No CI configuration means no remote CI/CD               | Remote account settings remain unknown                           |
| Chromium-only testing means poor compatibility          | Other browser compatibility remains unverified                   |
| Warm HTTP duration represents TTFB                      | Total duration and TTFB are different metrics                    |
| Short long tasks imply TBT passes                       | Official TBT requires the correct measurement window             |
| FCP indicates Lighthouse score failure                  | A Lighthouse score cannot be derived from FCP alone              |
| SEO score 100 is easily guaranteed                      | Actual Lighthouse testing is required                            |
| No critical production audit entries means secure       | Security requires broader verification                           |
| Public EmailJS identifiers should be rotated            | Rotation requires a justified security or operational reason     |
| No inline scripts exist                                 | JSON-LD is an inline non-executable script element               |
| Commit docs to fix existing worktree                    | Active worktree must use a revision containing the documents     |
| Netlify rollback is available                           | Account access and rollback capability must be verified          |
| 38.75% production readiness is objective                | It is a heuristic score with equal category weights              |

These corrections prevent unnecessary work, misleading acceptance criteria and incorrect technical assumptions.

---

# 57. Consolidated priority register

## P0 — Critical reliability

- Prevent complete website failure caused by graphics.
- Isolate optional visual components.
- Preserve essential professional content.
- Establish reliable error recovery.

## P1 — High impact

- Resolve documentation worktree visibility.
- Verify authoritative repository and branch.
- Fix canonical URL.
- Resolve resume accessibility.
- Verify professional content.
- Fix essential navigation.
- Fix mobile overflow.
- Fix accessibility defects.
- Reduce initial loading cost.
- Resolve high-priority dependency risks.
- Establish automated testing.
- Establish deployment provenance.
- Establish essential CI quality gates.
- Verify contact abuse prevention.

## P2 — Important improvements

- Improve structured data.
- Improve social sharing.
- Establish deliberate sitemap and crawling policies.
- Improve browser caching.
- Add appropriate security headers.
- Establish content validation.
- Improve credential verification.
- Establish visual regression testing.
- Establish recovery documentation.
- Improve font delivery.
- Improve browser compatibility verification.

## P3 — Optional refinements

- Additional browser identity assets.
- Optional custom domain.
- Optional aggregate analytics.
- Optional uptime monitoring service.
- Additional credential presentation refinements.
- Additional project discovery features.
- Optional HTML resume.
- Additional automation where justified.

Priorities may be revised after Round 6 architecture decisions.

---

# 58. Recommended implementation dependency order

## Stage 0 — Project preparation

- Resolve Git worktree and documentation issues.
- Verify authoritative repository.
- Establish implementation branch.
- Confirm approved requirements.
- Preserve baseline evidence.
- Establish initial testing capability.

## Stage 1 — Critical reliability

- Graphics failure isolation.
- Static fallbacks.
- Error boundaries.
- Invalid geometry correction.
- Essential content preservation.

## Stage 2 — Security and dependency foundation

- Re-audit dependencies.
- Resolve prioritized security findings.
- Modernize dependencies carefully.
- Establish reproducible builds.
- Fix lint configuration and genuine defects.

## Stage 3 — Architecture and performance

- Implement approved rendering architecture.
- Separate essential and optional content.
- Optimize assets.
- Reduce JavaScript.
- Optimize graphics.
- Establish performance budgets.

## Stage 4 — Professional content and UI/UX

- Verify professional information.
- Establish centralized content.
- Implement approved visual direction.
- Improve project case studies.
- Fix resume access.
- Improve navigation.
- Improve accessibility.

## Stage 5 — SEO and production configuration

- Correct canonical metadata.
- Improve structured data.
- Improve social sharing.
- Establish crawling policy.
- Configure appropriate caching.
- Configure security headers.
- Verify contact service.

## Stage 6 — Quality assurance and release preparation

- Complete regression tests.
- Complete browser verification.
- Complete accessibility verification.
- Complete performance verification.
- Establish CI quality gates.
- Establish deployment provenance.
- Establish recovery procedure.

## Stage 7 — Controlled production release

- Owner approval.
- Verified preview deployment.
- Production promotion.
- Post-deployment verification.
- Release documentation.

Testing must be introduced throughout implementation rather than postponed entirely until Stage 6.

This sequence is a proposed dependency order, not the final approved implementation roadmap.

---

# 59. Outstanding owner decisions

Before implementation, confirm:

1. Primary professional identity.
2. Target job roles.
3. Final visual design direction.
4. Final rendering architecture.
5. Which 3D effects should remain.
6. Whether dedicated project pages are required.
7. Correct academic information.
8. Correct Capgemini employment dates.
9. Verified patent status.
10. Verified EVOptima results.
11. Workforce Management System inclusion.
12. Approved resume version.
13. Resume publishing permission.
14. Credential publishing permission.
15. Authoritative source repository.
16. Production hosting platform.
17. Production branch.
18. Custom domain preference.
19. Contact service strategy.
20. Analytics and monitoring preference.
21. Dependency modernization scope.
22. Testing framework approval.
23. Documentation tracking approval.
24. Production release approval process.

Do not make irreversible decisions on behalf of the owner.

---

# 60. Remaining unverified evidence

The following remain unavailable or insufficiently verified:

- Search Console property and indexing data.
- Actual production field Core Web Vitals.
- Lighthouse scores.
- Official TBT measurements.
- Valid INP measurements.
- Isolated production TTFB.
- Production DNS/TCP/TLS timing breakdown.
- Public project repository contents.
- Actual resume PDF contents.
- Signed-out resume access across environments.
- EmailJS dashboard security settings.
- Production source commit.
- Netlify build configuration.
- Netlify deployment history.
- Netlify rollback capability.
- Firefox compatibility.
- Safari compatibility.
- WebKit compatibility.
- Physical-device behavior.
- Real screen-reader behavior.
- Complete WCAG compliance.
- Final CSP compatibility.
- Actual social sharing previews.
- Verified remote repository visibility.
- Complete backup availability.

These must remain explicitly marked as unverified.

Do not invent values to complete the investigation.

---

# 61. Permanent production acceptance criteria

The completed portfolio should satisfy the following requirements.

## Reliability

- No complete page failure from optional graphics.
- Essential professional content remains available.
- Graceful handling of failed resources.
- Reliable navigation.
- Reliable contact feedback.
- Reliable resume access.

## Performance

- Measured initial resource budget.
- Optimized JavaScript.
- Optimized images.
- Optimized optional graphics.
- Appropriate lazy loading.
- Appropriate caching.
- Documented performance benchmarks.
- No unsupported performance claims.

## Security

- No exposed private credentials.
- Prioritized dependency risks resolved or documented.
- Appropriate production security headers.
- Verified contact abuse controls.
- Safe external navigation.
- Reproducible dependency installation.

## Accessibility

- Target WCAG 2.2 AA.
- Semantic landmarks.
- Accessible control names.
- Keyboard operability.
- Visible focus.
- Appropriate reduced-motion support.
- Accessible contact feedback.
- No unintended mobile overflow.
- Manual accessibility verification.

## Professional credibility

- Accurate education.
- Accurate employment.
- Verified project claims.
- Accurate patent terminology.
- Accessible resume.
- Clear professional positioning.
- Verified credentials where possible.

## SEO

- Correct canonical URL.
- Accurate metadata.
- Appropriate structured data.
- Deliberate crawling policy.
- Valid sitemap where applicable.
- Correct social sharing metadata.
- Accessible professional content.
- No unsupported ranking promises.

## Maintainability

- Centralized professional content.
- Reusable components.
- Clear architecture.
- Minimal necessary dependencies.
- Automated regression checks.
- Documented deployment.
- Traceable production releases.
- Documented recovery.
- Authoritative requirements available to coding agents.

---

# 62. Final assessment

The website has several positive foundations:

- Functional React/Vite build.
- Existing professional content.
- Netlify production hosting.
- HTTPS.
- HSTS.
- CDN edge delivery.
- Brotli compression.
- Existing metadata.
- Existing structured data.
- Mostly safe external anchors.
- No identified visitor tracking.

However, these strengths do not compensate for the critical graphics-related reliability failure, inaccurate canonical configuration, inaccessible resume in the tested environment, excessive resource loading, missing automated testing and unverified deployment provenance.

The final website must prioritize:

1. Reliability.
2. Professional credibility.
3. Accessibility.
4. Performance.
5. Security.
6. Professional UI/UX.
7. Search discoverability.
8. Maintainability.
9. Controlled deployment.

Round 6 should consolidate the findings from all five investigation rounds, resolve architectural decisions and produce the final implementation roadmap.

Do not repeat already completed investigations without a clear reason.

Do not begin implementation until the final requirements and implementation sequence are approved.

---

# 63. Investigation status

Questions 201–250: Completed.

Total investigation progress: 250/300 questions.

Round 5 analytical improvement document: Prepared.

Source modifications: None performed by the reviewing assistant.

Dependency modifications: None performed by the reviewing assistant.

Production deployment: None performed.

Round 6: Pending.

Final implementation roadmap: Pending.

Master project requirements: Pending.

All recommendations in this document remain proposed until approved by the owner.

End of document.

## **5. My assessment of the remaining work**

We now have enough information to identify most major technical and professional problems. Round 6 should be different from the previous rounds. Instead of repeatedly discovering problems, it should consolidate the evidence, resolve architecture decisions and establish the exact implementation sequence.

Investigation progress

# **250 / 300**

# **83.3%**

**01 — Technical audit**

Completed

**02 — Security and performance**

Completed

**03 — Architecture and rendering**

Completed

**04 — UI/UX and professional content**

Completed

**05 — SEO, testing and deployment**

Completed

**06 — Final implementation roadmap**

Pending

## **6. Final documentation structure**

&#x20;**docs/**

01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md

02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md

03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md

04_UI_UX_AND_CONTENT_IMPROVEMENTS.md

05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md

Save now

06_FINAL_IMPLEMENTATION_ROADMAP.md

Pending

MASTER_PROJECT_REQUIREMENTS.md

Pending

**Important limitations:** I reviewed OpenCode's supplied report rather than independently accessing your local repository or production administration accounts. I have corrected several technical assumptions in its report and proposed priorities and architecture candidates, but those decisions are not yet approved. No source code, dependencies or production settings have been changed by me.

The next step is **Prompt 6 — Questions 251–300**, followed by the consolidated master requirements and phased implementation roadmap.