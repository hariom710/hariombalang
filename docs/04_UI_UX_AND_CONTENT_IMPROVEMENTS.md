# **Round 4 — Complete Analytical Report**

## **Hariom Balang Portfolio: UI/UX, Design System and Professional Content Improvements**

**Recommended documentation filename:**

`docs/04_UI_UX_AND_CONTENT_IMPROVEMENTS.md`

I have reviewed OpenCode's answers to Questions 151–200. This report contains my independent assessment, corrections, recommended improvements, proposed design direction and future implementation requirements rather than simply repeating OpenCode's answers.

The most important conclusion is that your portfolio needs more than performance optimization. It needs a stronger professional identity, original visual design and better evidence of your engineering capabilities.

Your website should communicate **what you can build**, rather than primarily demonstrating animated frontend effects.

## **1. Overall investigation progress**

Questions completed

# **200 / 300**

Investigation progress

# **66.7%**

Round 1 — Technical audit

Completed

Round 2 — Security and performance

Completed

Round 3 — Architecture and rendering

Completed

Round 4 — UI/UX and professional content

Completed

Round 5 — SEO, testing and deployment

Pending

Round 6 — Final implementation roadmap

Pending

## **2. Critical problem with project documentation**

**All three previous improvement documents were unavailable to OpenCode.**

OpenCode reported that the `docs/` directory did not exist in its active repository worktree. It relied on previous conversation reports instead.&#x20;

Pasted text(7).txt



This is an important workflow problem because the purpose of our documentation is to preserve investigation findings independently of AI conversation memory.

Before Prompt 5, ensure that the following structure exists inside the actual project worktree used by OpenCode:

&#x20;Portfolio project

&#x20;docs

01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md

02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md

03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md

04_UI_UX_AND_CONTENT_IMPROVEMENTS.md

If the files are saved in your main repository but OpenCode is operating in a separate worktree, it may not see those documents. Verify the active working directory before proceeding.

## **3. Current portfolio quality assessment**

OpenCode evaluated 15 recruiter-experience criteria using a heuristic scale of 0–4.

Reported recruiter experience score

# **34/60**

# **56.7%**

This is a subjective audit score, not a measured recruiter satisfaction or hiring probability.

First impression

3/4

Professional identity

2/4

Content clarity

2/4

Navigation

2/4

Project discoverability

2/4

Experience presentation

3/4

Skill credibility

2/4

Resume accessibility

3/4

Contact accessibility

2/4

Mobile usability

2/4

Visual consistency

3/4

Accessibility

2/4

Performance perception

2/4

Originality

2/4

Trustworthiness

2/4

Source: Round 4 recruiter scorecard.&#x20;

Pasted text(7).txt



I would reassess resume accessibility because the PDF could not be retrieved during testing. A prominent resume button is not sufficient if visitors cannot open the document.

The existing website has a good visual foundation, but professional communication, project credibility and accessibility are significantly weaker than they should be.

## **4. Combined technical and design baseline**

| Parameter                                | Reported current condition |
| ---------------------------------------- | -------------------------- |
| Production build                         | 22.23 MB                   |
| Cold desktop transfer                    | 20.75 MB                   |
| Cold mobile transfer                     | 4.93 MB                    |
| Desktop WebGL contexts                   | 16                         |
| Mobile WebGL contexts                    | 8                          |
| Hero background                          | 930 KB                     |
| Mobile horizontal overflow               | 36 px                      |
| Rotating professional roles              | 7                          |
| Technology balls                         | 13                         |
| Project cards                            | 3                          |
| Certificate cards                        | 8                          |
| Observed animations under reduced-motion | 58                         |
| Recruiter experience score               | 56.7%                      |

These are historical measurements from the investigation rounds, not measurements of an improved website. Round 4 reinforces that visual design decisions are directly contributing to technical problems.

## **5. Complete visual design assessment**

The current website has several strengths worth preserving:

- Strong first impression through large typography.
- Consistent dark visual identity.
- Real project screenshots.
- Extensive professional content.
- Recognizable technology branding.
- Interactive visual elements.

However, its design places too much emphasis on decoration rather than professional evidence.

| Existing element             | Recommended improvement                       | Priority |
| ---------------------------- | --------------------------------------------- | -------- |
| Large animated computer      | Replace or significantly optimize             | High     |
| Purple wave background       | Lightweight original background               | Medium   |
| Typewriter headline          | Static professional specialization            | High     |
| Floating technology balls    | Evidence-based skill categories               | High     |
| Animated experience timeline | Clean professional experience layout          | Medium   |
| Rotating gradient borders    | Consistent surface and border system          | Medium   |
| Stars background             | Remove or replace with lightweight decoration | Medium   |
| Earth contact model          | Static or optional interactive visual         | Medium   |
| Project cards                | Detailed engineering case studies             | High     |
| Certificate cards            | Compact categorized credentials               | Medium   |
| Scroll reveal animations     | Immediately readable content                  | High     |
| Navigation                   | Clear section destinations                    | High     |

The audit also observed content temporarily remaining nearly invisible during scroll animations, becoming fully visible after approximately 2.5 seconds. This is unnecessary friction for visitors scanning the website quickly.&#x20;

Pasted text(7).txt



## **6. Personal branding improvement**

### **Current problem**

Your portfolio currently attempts to represent seven professional identities simultaneously.

Django Developer

Ethical Hacker

Python Developer

.NET Developer

ML Engineer

Cloud & DevOps Engineer

Learner

This makes it difficult for recruiters to immediately understand your primary specialization.

You can have multiple technical capabilities without presenting each capability as a separate professional identity.

### **Recommended professional positioning**

Primary identity

# **Software Engineer**

Backend Systems · Full-Stack Development · Applied Machine Learning

Supporting capabilities

Python

C# / .NET

Django

React

Angular

SQL

Machine Learning

Cloud & DevOps

This positioning is broad enough for software engineering opportunities while retaining your ML and backend experience.

Based on your previously shared resume, you also have experience with ASP.NET Core, Angular, React, TypeScript, Entity Framework, Azure DevOps and other technologies that are not adequately represented in the existing portfolio. These should be reconciled against the latest resume before publication.

Ethical hacking can remain a supporting interest or training credential rather than a primary professional title.

## **7. Recommended visual design direction**

The investigation proposed five possible directions.

[Blue Portfolio Site | Built with Blink](https://images.openai.com/static-rsc-4/kVi6uGeq7fwkmY5PNB4DxNKvBUNwQFgeetmOuj5ZbLsMaf1SLmelcCoMoqsZHbDkqpjkuovAnik63tgqUlpLWxvg-NYu3YtZkuFKm-IgKeDjzLSWhgd8W2V6WBYQRx1jHBi_JExEN4PhbfidaIlRC1kXAh581IXMyWnwdbmb03Y?purpose=inline)

**A. Premium minimalist engineering**

Clean typography, generous spacing, strong professional hierarchy and minimal decoration.

Performance: Excellent · Complexity: Low–Medium

[Swissfolio | Astro](https://images.openai.com/static-rsc-4/dBkpfS-a8VPMiOPIPNk6yAvUNMeO-Jr-8PItIbLwkrbpsk0AKDzDbVhV-6zILMs7Eh2t0HfRSWx5WObEjeRhj09_LGbm5MgmmmROeEOUn5fhNp9LfehvAvByMjlwbi0ytwmPPfx-y7w9OwZwejF7jqjKuzL2wCD-umnfqlIcMbQ?purpose=inline)

**B. Modern editorial**

Distinctive layouts, strong storytelling and sophisticated project presentations.

Performance: Excellent · Complexity: Medium

[Once UI: The agentic design system](https://images.openai.com/static-rsc-4/ualbOrYmryuEKdClOiSau1ld32NnZfAe92Ftl9mBs-lsCfYldRnsKOQYDMNTVExHWRQMqc7fFAw_HncMQ2MD5xeWSqPyiBPoHLLkyRSQphLDODFyQQSpBR5U9oLxtOEmTpZecV4ptWQ0Duo_Pw9KNWlSlOxAhPR1251Q8WujyOs?purpose=inline)

**C. Technical engineering**

Architecture diagrams, technical case studies, structured skills and engineering evidence.

Performance: Excellent · Complexity: Medium

[Software Engineer - Brandon](https://images.openai.com/static-rsc-4/W1JiM8U20TS5O89912MzoXbT1VZvXVHmq-O0pUZRU4WurWLPvrffSWH_8r78MF4colLFxmsB31BlzQF_iRPLwgxommj0-Okn30E6haS0sMQyxSbgL6yEYARVhn6M547iJnjfwZhOOpac8NHpy0t7hzghhkuceNODlYCyczZ_8fU?purpose=inline)

**D. Refined interactive 3D**

A single signature interactive experience rather than multiple independent 3D scenes.

Performance: Conditional · Complexity: High

[Hexo Theme Researcher - Best Tailwind Themes](https://images.openai.com/static-rsc-4/lFz5uc_RRHtMWbmYsdWmvQ-hs4PIpJN2zpH_x-vEN46_IXBgoW5GzDTaYNEsBGU0AU8RdWW4htT29bAVWwJjICRpa-lvho2YGEu4WCm019JT0_hkuWLHhZn7CwSx93FSDbxa98Q3BCZwLvg4_6514BAS_zrnv1Fq_SV-XdFYHaE?purpose=inline)

**E. Research and innovation**

Strong emphasis on ML experiments, methodology, research outcomes and patents.

Performance: Excellent · Complexity: Low–Medium

These images are visual references, not designs of your actual website.

### **Design comparison**

| Criteria                | Minimalist | Editorial | Engineering | Interactive 3D | Research  |
| ----------------------- | ---------- | --------- | ----------- | -------------- | --------- |
| Recruiter suitability   | Excellent  | High      | Excellent   | Medium         | High      |
| Originality potential   | High       | Excellent | High        | Excellent      | High      |
| Performance potential   | Excellent  | Excellent | Excellent   | Medium         | Excellent |
| Accessibility potential | Excellent  | High      | High        | Medium         | Excellent |
| Technical credibility   | High       | High      | Excellent   | Medium         | Excellent |
| Maintenance simplicity  | Excellent  | High      | High        | Low            | High      |
| Mobile suitability      | Excellent  | High      | High        | Medium         | Excellent |

**My recommendation is an Evidence-First Engineering Portfolio**, combining premium minimalist presentation with technical case studies.

It should feel like an original, professionally designed engineering website rather than a modified developer portfolio template.

The final visual identity remains subject to your approval.

## **8. Proposed website information architecture**

### **Current structure**

Navigation

Hero

About + Education

Experience

3D Technology Balls

Projects

Certificates

Coding Profiles

Contact + 3D Earth

Footer

The strongest evidence of your engineering capabilities — projects and professional experience — competes with long introductory content and decorative graphics.

### **Recommended structure**

**Navigation**

Clear destinations and resume access

**Professional Hero**

Name, specialization and primary actions

**Professional Highlights**

Verified experience, education and achievements

**Featured Projects**

Engineering case studies and real evidence

**Professional Experience**

Employment, internships and contributions

**Technical Skills**

Categorized skills linked to evidence

**About Me**

Concise professional introduction

**Education**

Academic qualifications

**Achievements & Certifications**

Verified professional credentials

**Coding & Professional Profiles**

GitHub, LinkedIn and coding platforms

**Contact**

Reliable communication options

**Footer**

Essential links and copyright

This structure is proposed rather than finalized. Experience-first and project-first arrangements should both be evaluated before implementation.

## **9. Hero section improvement**

The existing hero has a large greeting, animated professional roles and an expensive 3D computer model.

The new hero should communicate your identity even when JavaScript animations, WebGL or optional graphics fail.

**HB.**

Projects

Experience

Contact

SOFTWARE ENGINEER

# **Hariom Balang.**

## **Building software with engineering and applied machine learning.**

Backend systems, full-stack applications and data-driven solutions.

Explore projects

View résumé

B.Tech

Computer Technology

Capgemini

Trainee Analyst experience

Applied ML

Engineering projects

Conceptual wireframe only. Final wording, layout and palette require approval.

### **Implementation requirements**

The hero must contain a static H1, static specialization, concise introduction, accessible resume action and project navigation. It must remain fully readable with graphics disabled and must not wait for optional assets to finish loading.

Avoid continuously rotating professional titles, excessive empty space on mobile, generic stock images and decorative assets that dominate the first screen.

## **10. Design system architecture**

The current design uses hardcoded colors, inconsistent spacing, numerous gradient effects and repeated style definitions.

A centralized design system should become the foundation of the redesign.

### **Proposed color system**

**Background**

Primary page background

\#0B1020

**Surface**

Cards and raised sections

\#141B2E

**Primary text**

Headings and important content

\#F8FAFC

**Secondary text**

Body content

\#CBD5E1

**Muted text**

Supporting information

\#94A3B8

**Accent**

Primary interactive actions

\#2563EB

**Focus**

Keyboard focus indicators

\#60A5FA

**Border**

Subtle separation

\#334155

**Success**

Successful operations

\#22C55E

**Error**

Validation and error feedback

\#F87171

This is a candidate palette, not an approved color system. Every actual foreground/background combination must undergo contrast testing.

### **Typography system**

| Element          | Proposed size | Line height |
| ---------------- | ------------- | ----------- |
| Display headline | 48–72 px      | 1.05        |
| H1               | 36–56 px      | 1.1         |
| H2               | 28–40 px      | 1.15        |
| H3               | 20–24 px      | 1.25        |
| Body             | 16–18 px      | 1.6         |
| Caption          | 14 px         | 1.4         |
| Technical labels | 13–14 px      | 1.5         |

Font candidates include Inter, Archivo, Space Grotesk, Geist and system fonts.

Prefer a single primary font family, with an optional monospace font for technical labels. Avoid loading unnecessary weights.

### **Spacing system**

4 px

8 px

12 px

16 px

24 px

32 px

48 px

64 px

96 px

Use consistent spacing tokens rather than unrelated component-specific measurements.

### **Proposed architecture**

```
src/
├── components/
│   ├── ui/
│   │   ├── Button.jsx
│   │   ├── Link.jsx
│   │   ├── Card.jsx
│   │   ├── Badge.jsx
│   │   ├── Icon.jsx
│   │   └── SectionHeading.jsx
│   ├── layout/
│   └── sections/
├── content/
├── styles/
│   ├── tokens.css
│   ├── typography.css
│   ├── motion.css
│   └── globals.css
└── utils/
```

The directory structure is illustrative. Final architecture should be consolidated with Round 3 recommendations before implementation.

No heavy UI component library should be introduced without a demonstrated requirement.

## **11. Professional content discrepancies**

This is one of the most important findings from my analysis.

OpenCode could not retrieve your Google Drive resume because it encountered a sign-in page. Therefore, it could not verify resume-to-website consistency.&#x20;

Pasted text(7).txt



However, your previously shared resume information contains several differences from the website.

| Information                 | Current website  | Previously shared resume |
| --------------------------- | ---------------- | ------------------------ |
| B.Tech CGPA                 | 8.05             | 8.08                     |
| HSC percentage              | 88%              | 88.20%                   |
| SSC percentage              | 94%              | 91.67%                   |
| Capgemini dates             | Jan 2026–Present | Jan–May 2026             |
| B.Tech dates                | 2022–2026        | Nov 2022–Jun 2026        |
| Patent status               | Filed            | Described as published   |
| EV prediction R²            | Not specified    | 0.92                     |
| Workforce Management System | Missing          | Included                 |
| Crypto project framework    | Python/SQLite    | Flask also mentioned     |

These discrepancies must be verified against your current resume and supporting documents. Neither version should automatically be treated as authoritative.

Incorrect professional information can damage credibility more than a visually imperfect website.

## **12. Centralized professional content architecture**

Currently, professional information is scattered across JSX components, constants, README, metadata and structured data.

The name alone appears in multiple locations, and professional role descriptions differ between the hero, service cards and SEO metadata.&#x20;

Pasted text(7).txt



I recommend creating a single structured content source.

```
src/content/
├── profile.js
├── experience.js
├── education.js
├── projects.js
├── skills.js
├── achievements.js
├── certifications.js
└── socialLinks.js
```

For example:

```
export const profile = {
  name: "Hariom Balang",
  headline: "Software Engineer",
  specializations: [
    "Backend Development",
    "Full-Stack Development",
    "Applied Machine Learning"
  ],
  summary: "",
  resumeUrl: "",
  availability: "",
  socialLinks: {}
};
```

The values above are illustrative. Professional facts should be populated only after confirmation.

The content system should support consistent date formatting, reusable technology identifiers, optional project evidence, credential verification links and build-time validation.

Avoid duplicating personal information manually in multiple components.

## **13. Professional experience improvements**

### **Capgemini**

This should be a prominent professional experience entry.

The current website documents C#, .NET, REST APIs, T-SQL, Git, Docker, CI/CD and Agile collaboration.

Your previously shared resume contains additional technologies and engineering practices that should be verified and incorporated where appropriate.

Recommended experience structure:

```
Capgemini
Trainee Analyst
Verified employment dates

Role overview

Key engineering contributions
• Backend development
• API implementation
• Database integration
• Application architecture
• Development workflows

Technologies used
```

Do not publish confidential client information, internal source code or invented business impact metrics.

### **Other professional experiences**

| Organization               | Recommended presentation                                               |
| -------------------------- | ---------------------------------------------------------------------- |
| Infosys Springboard        | Python development internship                                          |
| SmartBridge                | Salesforce development internship                                      |
| ISRO / IIRS                | Technical training, subject to certificate verification                |
| Microsoft / Edunet / AICTE | Internship or structured training, according to official documentation |

Separate professional employment from internships, courses and training programs without diminishing legitimate achievements.

## **14. Technical skills presentation**

The existing 13 independent 3D technology balls are expensive and provide limited professional context.

Replace them with categorized, readable skills linked to actual experience and projects.

**Programming languages**

Python

C#

Java

C++

JavaScript

TypeScript

SQL

**Backend engineering**

ASP.NET Core

Django

Flask

REST APIs

Entity Framework

JWT

**Frontend engineering**

React

Angular

HTML

CSS

Tailwind CSS

**Databases**

SQL Server

SQLite

MongoDB

**AI and machine learning**

scikit-learn

Pandas

NumPy

XGBoost

Random Forest

NLP

**Cloud and DevOps**

Git

Docker

Azure DevOps

CI/CD

Linux

**Computer science fundamentals**

DSA

OOP

DBMS

Operating Systems

Computer Networks

This is a candidate taxonomy derived from your website and previously shared resume. Individual skills must be confirmed before publication.

### **Evidence mapping**

| Skill              | Supporting evidence to present                    |
| ------------------ | ------------------------------------------------- |
| C# / .NET          | Capgemini experience                              |
| Django             | EVOptima                                          |
| Python             | EVOptima and Crypto Manager                       |
| Machine learning   | EV charging demand prediction                     |
| SQL                | Database-backed applications                      |
| Salesforce         | SmartBridge internship                            |
| Clean Architecture | Workforce Management System, pending verification |
| React              | Portfolio and other verified applications         |

Do not introduce arbitrary proficiency percentages, skill progress bars or unsupported expert-level claims.

## **15. Project portfolio strategy**

The project section should become one of the most important parts of the website.

**EVOptima — EV Charging Demand Prediction**

Recommended featured project. Demonstrates machine learning, predictive modeling, application integration and potential research innovation.

Priority: High · Additional evidence required

**Workforce Management System**

Potential featured software engineering project demonstrating application architecture, APIs and enterprise development.

Priority: High · Owner verification required

**Crypto Portfolio Management**

Demonstrates Python development, financial data analysis, risk calculations and application functionality.

Priority: High · Case study required

**GloriousSafari**

Supporting frontend project demonstrating HTML, CSS, JavaScript and responsive web development.

Priority: Medium · Supporting project

**Smart Farm-to-Market Management System**

Potential supporting Salesforce project if sufficient evidence and sharing permission are available.

Priority: Medium · Owner approval required

OpenCode found three currently displayed projects, an unused SmartFarm asset and no Workforce Management System evidence within the portfolio repository. That does not establish that the Workforce project does not exist elsewhere.&#x20;

Pasted text(7).txt



## **16. Engineering case study architecture**

Instead of presenting every project as a small image, paragraph and technology tags, introduce structured technical case studies.

Every featured project should contain:

| Section         | Required information                 |
| --------------- | ------------------------------------ |
| Overview        | What the project does                |
| Problem         | Why the project was developed        |
| Objectives      | Intended functionality               |
| Contribution    | Your actual role                     |
| Architecture    | Major system components              |
| Technology      | Tools and engineering choices        |
| Implementation  | Important technical details          |
| Challenges      | Problems encountered                 |
| Testing         | How functionality was validated      |
| Results         | Verified outcomes                    |
| Limitations     | Known restrictions                   |
| Visual evidence | Actual screenshots                   |
| Source code     | Repository where available           |
| Demonstration   | Working demo or recorded walkthrough |
| Lessons learned | Engineering insights                 |

Case studies should serve both recruiters who want a quick overview and technical interviewers who want deeper evidence.

### **EVOptima case study requirements**

Historical EV charging data

Data preprocessing and feature engineering

XGBoost

Random Forest

Linear Regression

Model evaluation

Django application integration

Prediction dashboard

Proposed conceptual architecture. The actual project repository must confirm the precise data flow and implementation.

The following evidence is still needed:

- Dataset source and size.
- Feature engineering methodology.
- Training and testing methodology.
- Verified model performance.
- Actual system architecture.
- Patent application or publication details.
- Deployment and demonstration status.

The reported R² of 0.92 should not be published without verifying the underlying evaluation.

## **17. Project image optimization**

| Existing asset              | Reported size |
| --------------------------- | ------------- |
| EVOptima screenshot         | 335 KB        |
| GloriousSafari screenshot   | 289 KB        |
| Crypto Manager screenshot   | 344 KB        |
| Unused SmartFarm screenshot | 352 KB        |
| **Total**                   | **1,320 KB**  |

The screenshots are useful professional evidence, but their delivery can be improved.

Requirements include responsive image variants, WebP or AVIF where appropriate, explicit dimensions, lazy loading below the fold, meaningful alternative text and consistent image presentation.

Do not force every screenshot into the same crop if doing so hides important application functionality.

Provide enlarged views or dedicated case study images when necessary. Never generate fake application screenshots.

## **18. Patent and achievement presentation**

Your patent-related achievement could be a major differentiator, but the exact legal status must be established.

| Status                | Meaning                        |
| --------------------- | ------------------------------ |
| Application filed     | Patent application submitted   |
| Application published | Application publicly published |
| Patent granted        | Patent officially granted      |

These are different statuses and must not be used interchangeably.

The current website states that a patent was filed, while the previous resume describes a published patent-related achievement. The investigation found no supporting application number or document in the website repository.

Once verified, the achievement should receive a prominent but accurate presentation, potentially including its title, application number, publication date, official record and your documented contribution.

## **19. Certifications and education improvements**

Eight large certification cards currently occupy considerable page space.

Recommended credential hierarchy:

| Category                     | Examples                                                   |
| ---------------------------- | ---------------------------------------------------------- |
| Professional certifications  | Oracle OCI AI Foundations, applicable verified credentials |
| Technical skill credentials  | HackerRank Python                                          |
| Specialized training         | ISRO/IIRS, SmartBridge                                     |
| Course completion            | Udemy, Infosys Springboard, EC-Council EHE                 |
| Extracurricular achievements | Kho-Kho participation                                      |

Exact classifications must follow the issuing organization's documentation.

The education section should prioritize your B.Tech qualification, with school-level qualifications grouped into a more compact presentation.

Use expandable sections where appropriate, but do not hide important professional evidence.

## **20. Navigation improvements**

The current navigation contains a confirmed destination mismatch:

```
Work → #work → Experience
Projects → #works
```

Visitors expecting projects may instead reach professional experience.

Recommended primary navigation:

```
Home
Projects
Experience
Skills
Contact
Résumé
```

Education, certifications and other sections can remain discoverable through the page structure without overcrowding the primary navigation.

Implementation requirements:

- Correct anchor destinations.
- Direct hash navigation.
- Browser back and forward support.
- Active-section indication.
- Sticky-header offset handling.
- Keyboard-accessible mobile navigation.
- Escape-key dismissal.
- Visible keyboard focus.
- Correct focus restoration.
- Reduced-motion-compatible scrolling.

## **21. Resume experience**

The resume link is one of the most important professional actions on the website.

The current Google Drive document could not be accessed during OpenCode's investigation.

| Approach                    | Reliability                        | Recommendation          |
| --------------------------- | ---------------------------------- | ----------------------- |
| Restricted Google Drive PDF | Low for unauthenticated visitors   | Avoid                   |
| Public Google Drive PDF     | Dependent on sharing configuration | Acceptable              |
| Locally hosted PDF          | High when properly deployed        | Preferred candidate     |
| Dedicated HTML resume       | Accessible and searchable          | Optional                |
| PDF + HTML resume           | High convenience                   | Strong long-term option |

My preference is a verified, privacy-reviewed PDF hosted alongside the website, provided you approve making its contents public.

The resume should be accessible without requiring a Google account. If a button says "Download résumé," it should actually initiate a download or clearly explain the viewing behavior.

Do not publish unnecessary personal information.

## **22. Motion design system**

The current website uses numerous continuous animations, including rotating borders, floating technology balls, stars, typewriter text, tilt effects and section reveals.

The investigation reports 58 running animations despite reduced-motion preferences.&#x20;

Pasted text(7).txt



### **Proposed motion tokens**

| Interaction            | Proposed duration |
| ---------------------- | ----------------- |
| Button press           | 80–120 ms         |
| Hover feedback         | 150–200 ms        |
| Color transition       | 150–200 ms        |
| Card interaction       | 150–250 ms        |
| Menu transition        | 200–300 ms        |
| Dialog transition      | 200–300 ms        |
| Optional hero entrance | 250–400 ms        |

Motion should communicate feedback, hierarchy or changes in state.

Remove unnecessary continuous animation, avoid hiding content until it enters the viewport and disable nonessential motion when the visitor requests reduced motion.

A loading indicator may remain where necessary, but it should have an accessible status and a suitable reduced-motion alternative.

## **23. 3D design and rendering strategy**

I recommend evaluating each existing 3D element independently rather than removing all 3D graphics without consideration.

| 3D component     | Current         | Recommended candidate           |
| ---------------- | --------------- | ------------------------------- |
| Hero computer    | 1 context       | Optional optimized scene        |
| Technology balls | 13 contexts     | Static SVG icons or text        |
| Stars            | 1 context       | CSS or static background        |
| Earth            | 1 context       | Static visual or optional scene |
| **Total**        | **16 contexts** | **0–1 preferred**               |

### **Potential WebGL context reduction**

Current

**16**

Candidate

**1**

# **93.75% fewer contexts**

Illustrative reduction if the proposed one-context architecture is implemented. This is not a measured GPU or memory improvement.

If you retain 3D, it should be a distinctive signature feature that is lazy-loaded, failure-isolated and unnecessary for accessing professional information.

The final 3D retention decision remains yours.

## **24. Responsive design requirements**

The existing mobile layout has a confirmed 36-pixel horizontal overflow problem. Important content must not be hidden on mobile merely to reduce complexity.

| Viewport width | Proposed layout                         |
| -------------- | --------------------------------------- |
| 320–374 px     | Compact single-column                   |
| 375–479 px     | Standard mobile                         |
| 480–767 px     | Large mobile                            |
| 768–1023 px    | Tablet                                  |
| 1024–1279 px   | Small desktop                           |
| 1280–1919 px   | Standard desktop                        |
| 1920–2560+ px  | Wide desktop with capped content widths |

**Mobile**

Single column

**Tablet**

Two columns

**Desktop**

Flexible grid

Test portrait and landscape orientation, browser zoom, large text, touch interactions and ultrawide layouts. Avoid using `overflow-x: hidden` as the only solution to layout defects.

## **25. Accessibility improvement requirements**

Target WCAG 2.2 AA, with actual accessibility testing rather than relying exclusively on automated scores.

**Implementation acceptance checklist**

0/16

Semantic page landmarks

Logical heading hierarchy

Skip-to-content link

Keyboard-accessible navigation

Accessible mobile menu

Accessible project links

Meaningful image alternative text

Visible focus indicators

Verified text contrast

Adequate touch target sizes

Reduced-motion support

Accessible contact form errors

Accessible loading and success states

Responsive text and zoom support

Graphics-independent content

Manual screen-reader testing

A 44 × 44 CSS-pixel target is a useful project design goal. It should not be incorrectly described as the universal WCAG 2.2 AA minimum; the AA target-size criterion generally specifies 24 × 24 CSS pixels, subject to exceptions.

## **26. Contact experience improvements**

The current contact form uses EmailJS, alert-based feedback and an animated Earth model.

The improved contact experience should be simpler and more reliable.

# **Let's connect.**

For software engineering opportunities, technical discussions and professional collaboration.

&#x20;Email

&#x20;LinkedIn

&#x20;GitHub

Name

Your name

Email

Your email address

Message

Your message

Send message

Static contact design concept, not a functioning submission form.

The implementation must include client-side validation, verified remote abuse controls, duplicate submission prevention, accessible status messages, error recovery, timeout handling and an alternative communication method.

Publishing a direct email address requires your approval because it may increase spam exposure.

## **27. Professional profiles and social links**

The existing coding profile section includes GitHub, LeetCode, CodeChef and Codeforces.

A compact professional profile section should prioritize:

| Platform   | Purpose                  |
| ---------- | ------------------------ |
| GitHub     | Engineering repositories |
| LinkedIn   | Professional identity    |
| LeetCode   | Problem-solving profile  |
| CodeChef   | Competitive programming  |
| Codeforces | Algorithmic programming  |

The Facebook icon currently linking to Instagram is a confirmed implementation defect and should be corrected.&#x20;

Pasted text(7).txt



Avoid adding live coding statistics widgets unless their professional value outweighs external dependencies, privacy implications and loading costs.

## **28. Performance-conscious design budgets**

Design quality must not undermine the performance improvements established in previous rounds.

| Metric                                  | Proposed acceptance target   |
| --------------------------------------- | ---------------------------- |
| Lighthouse Performance                  | ≥95 under defined conditions |
| Lighthouse Accessibility                | ≥95, aim for 100             |
| Lighthouse SEO                          | Aim for 100                  |
| Lighthouse Best Practices               | Aim for 100                  |
| LCP                                     | ≤2.5 seconds                 |
| INP                                     | ≤200 ms                      |
| CLS                                     | ≤0.1                         |
| FCP                                     | ≤1.8 seconds                 |
| TTFB                                    | ≤800 ms                      |
| TBT                                     | ≤200 ms                      |
| Core initial compressed transfer        | ≤500 KB                      |
| Horizontal overflow                     | 0 px                         |
| Unhandled application errors            | 0                            |
| Broken essential links                  | 0                            |
| Critical graphics-related page failures | 0                            |

These are proposed engineering targets, not achieved results or guarantees.

### **Potential transfer reduction**

Current historical cold transfer versus proposed core transfer budget

Desktop

20.75 MB

Mobile

4.93 MB

Core target

0.5 MB

The historical values include optional graphics, while the proposed core budget excludes deferred optional content. They are not directly equivalent measurement scopes.

Round 5 must establish a consistent benchmark methodology before finalizing these budgets.

## **29. Corrections and limitations in OpenCode's Round 4 report**

The report is useful, but several conclusions require correction or qualification before becoming implementation requirements.

| Finding                          | My assessment                                                                                         |
| -------------------------------- | ----------------------------------------------------------------------------------------------------- |
| All 50 questions answered        | Yes, but several answers are less detailed than requested.                                            |
| All 75 appendices completed      | Mostly references to question answers, not independent detailed appendices.                           |
| Recruiter score of 57%           | Heuristic assessment, not actual recruiter testing.                                                   |
| Resume accessibility 3/4         | Potentially overstated because the document was inaccessible during testing.                          |
| Current Capgemini employment     | Conflicts with previously shared resume dates; verify.                                                |
| Patent filing unsupported        | Unverified within the repository, not necessarily false.                                              |
| R² performance unsupported       | No metric found in the portfolio repository; underlying project evidence may exist.                   |
| Template origin                  | Structural similarity does not prove plagiarism or licensing violations.                              |
| Gradient rendering costs         | Specific effects were not individually benchmarked.                                                   |
| System fonts similar to Inter    | System fonts can avoid downloads, but Inter itself is not universally installed.                      |
| Nine font weights loaded         | Requested weights and actual transferred font files are different measurements.                       |
| No new routes allowed            | The investigation prohibited implementation; future case study routes are not permanently prohibited. |
| In-page details best for SEO     | Not universally true; dedicated pages may be better for substantial case studies.                     |
| All animations must stop         | Nonessential motion should stop; necessary status feedback can remain accessible.                     |
| Maximum four WebGL contexts      | Proposed budget, not a universal browser safety threshold.                                            |
| Resume download button           | Must not promise downloading if the destination only opens a Drive viewer.                            |
| 44 px accessibility requirement  | Good design target, not the universal AA minimum.                                                     |
| No raw hex values                | Useful design-system rule, but legitimate brand assets and token definitions require exceptions.      |
| FCP/LCP ≤1.5 seconds on 4G       | Stretch target requiring a precisely defined test environment.                                        |
| Professional profile credibility | Links and source claims do not establish independent verification.                                    |

These corrections should be preserved in the improvement documentation so that future coding agents do not treat every recommendation as an established technical fact.

## **30. Prioritized improvement register**

### **P0 — Critical**

| ID     | Improvement                                                           |
| ------ | --------------------------------------------------------------------- |
| UI-001 | Prevent complete website failure when graphics fail                   |
| UI-002 | Ensure professional content remains available without WebGL           |
| UI-003 | Resolve any confirmed exploitable production security vulnerabilities |

### **P1 — High priority**

| ID     | Improvement                                              |
| ------ | -------------------------------------------------------- |
| UI-004 | Correct inaccurate professional information              |
| UI-005 | Verify and repair resume accessibility                   |
| UI-006 | Fix mobile horizontal overflow                           |
| UI-007 | Correct navigation and hash behavior                     |
| UI-008 | Establish a static professional identity                 |
| UI-009 | Introduce semantic landmarks and accessible controls     |
| UI-010 | Respect reduced-motion preferences                       |
| UI-011 | Reduce initial resource loading                          |
| UI-012 | Replace expensive technology-ball presentation           |
| UI-013 | Establish reliable contact functionality                 |
| UI-014 | Ensure content is visible without waiting for animations |

### **P2 — Medium priority**

| ID     | Improvement                                 |
| ------ | ------------------------------------------- |
| UI-015 | Establish an original visual identity       |
| UI-016 | Implement centralized design tokens         |
| UI-017 | Introduce reusable UI primitives            |
| UI-018 | Create featured project case studies        |
| UI-019 | Centralize professional content             |
| UI-020 | Categorize technical skills                 |
| UI-021 | Improve experience presentation             |
| UI-022 | Optimize fonts and images                   |
| UI-023 | Verify patent and certification information |
| UI-024 | Establish visual regression testing         |
| UI-025 | Improve responsive layout composition       |
| UI-026 | Simplify animation and interaction effects  |

### **P3 — Low priority**

| ID     | Improvement                                        |
| ------ | -------------------------------------------------- |
| UI-027 | Correct footer icon mismatch                       |
| UI-028 | Normalize capitalization and punctuation           |
| UI-029 | Improve extracurricular achievement presentation   |
| UI-030 | Remove unused decorative assets after verification |
| UI-031 | Refine optional microinteractions                  |
| UI-032 | Normalize nonessential visual details              |

These priorities are my proposed classifications. They must be merged with the technical risk registers from Rounds 1–3 rather than implemented as an independent workstream.

## **31. Decisions requiring your approval**

### **Portfolio design preferences**

Primary career positioning

Software Engineer — broad engineering profile

Backend / .NET Engineer

Full-Stack Engineer

Machine Learning Engineer

Decide later

Visual direction

Evidence-first premium engineering

Modern editorial

Pure minimalist

Refined interactive 3D

Research and innovation

Appearance

Premium dark

Premium light

Light and dark modes

Decide later

3D graphics

Remove all 3D graphics

Retain one optimized signature scene

Retain multiple optimized scenes

Decide after investigation

Submit design preferences

You can leave these decisions until Round 6 if you prefer.

## **32. Proposed permanent design requirements**

The final portfolio should follow these principles:

- Professional content takes priority over decorative effects.
- The design must be original and distinctive.
- All professional claims must be accurate and verifiable.
- Core functionality must remain independent of optional graphics.
- Mobile visitors must receive the same essential information as desktop visitors.
- Performance must be considered during design, not only after implementation.
- Accessibility must be built into every reusable component.
- Motion must be purposeful and respect visitor preferences.
- Real engineering evidence should replace generic marketing statements.
- No unnecessary dependencies or external services.
- No fake project screenshots, testimonials, statistics or achievements.
- No unnecessary visitor tracking.
- Content should be maintainable through centralized data.
- Every major redesign must undergo regression testing.
- No deployment without your approval.

## **33. Remaining investigations**

Round 5 should focus primarily on:

| Investigation         | Purpose                                       |
| --------------------- | --------------------------------------------- |
| SEO architecture      | Search visibility and discoverability         |
| Metadata              | Consistent professional identity              |
| Structured data       | Accurate Person and project information       |
| Search indexing       | Robots, sitemap and canonical configuration   |
| Link verification     | Resume, GitHub, certificates and demos        |
| Browser compatibility | Chromium, Firefox and WebKit where available  |
| Automated testing     | Unit, integration and end-to-end coverage     |
| Visual regression     | Responsive design stability                   |
| CI/CD                 | Automated quality and security checks         |
| Netlify hosting       | Build configuration and deployment provenance |
| Caching               | Efficient resource delivery                   |
| Security headers      | Production hardening                          |
| Network latency       | Production DNS, TLS and request timing        |
| Monitoring            | Privacy-conscious reliability monitoring      |
| Maintainability       | Documentation and future content updates      |

Round 6 should consolidate all findings, resolve conflicting recommendations, establish final architecture, confirm design decisions and produce the complete implementation roadmap.

## **34. Final analytical assessment**

### **Portfolio transformation strategy**

Current emphasis

**Animation-driven portfolio**

Multiple 3D scenes, decorative effects and scattered professional identity.

Proposed emphasis

**Evidence-driven portfolio**

Original design, technical credibility, professional storytelling and high performance.

Professional identity

Required

Engineering credibility

Required

Original visual design

Required

Performance and latency

Required

Accessibility

Required

Security and reliability

Required

Responsive experience

Required

Long-term maintainability

Required

The website already contains a considerable amount of useful professional material. The objective is not to discard everything and start from nothing. It is to retain valuable content and functionality while replacing inefficient, generic or unreliable presentation patterns.

My preferred direction is a premium, evidence-first engineering portfolio that presents you as a software engineer with full-stack, backend and applied machine learning capabilities.

## **35. Documentation and investigation status**

| Document                                        | Status                   |
| ----------------------------------------------- | ------------------------ |
| `01_TECHNICAL_AUDIT_AND_IMPROVEMENTS.md`        | Analysis completed       |
| `02_SECURITY_AND_PERFORMANCE_IMPROVEMENTS.md`   | Analysis completed       |
| `03_ARCHITECTURE_AND_RENDERING_IMPROVEMENTS.md` | Analysis completed       |
| `04_UI_UX_AND_CONTENT_IMPROVEMENTS.md`          | Analysis completed above |
| `05_SEO_TESTING_AND_DEPLOYMENT_IMPROVEMENTS.md` | Pending                  |
| `06_FINAL_IMPLEMENTATION_ROADMAP.md`            | Pending                  |
| `MASTER_PROJECT_REQUIREMENTS.md`                | Pending consolidation    |

# **200 / 300**

**66.7%**

Investigation rounds completed

# **4 / 6**

Implementation progress

# **0%**

**Important limitations:** OpenCode could not access the previous three documentation files or the current resume. Only Chromium was tested, five screenshots were reported, and no real recruiter testing, physical-device testing or independent patent verification occurred. I reviewed the supplied report rather than independently executing the portfolio repository. The design mockups, priorities, architecture proposals and performance targets in this analysis are recommendations, not approved or implemented changes.

No source files have been modified by me. Prompt 5 has not been started.

Save this analytical report as `04_UI_UX_AND_CONTENT_IMPROVEMENTS.md` before proceeding to the next investigation.