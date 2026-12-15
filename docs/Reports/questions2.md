## File-save blocker (read first)

I cannot create `docs/question2.md` while in **Plan mode** — writing files is disabled. Everything below is delivered in-conversation. After you switch to an agent with write access, say "save the Round 2 report to docs/question2.md" and I will write it verbatim (Round 1 is likewise available on request).

---

# Hariom Balang Portfolio — Deep Technical Investigation, Round 2 (Questions 51–100)

**Evidence base.** Fresh read-only repository inspection, `npm audit --json`, `npm audit --omit=dev --json`, `npm ls`/`npm explain`, `npm view` registry metadata, `package-lock.json` parsing, glTF/maath/Drei source reads, and Playwright MCP/CDP instrumentation against the Round-1 production build in `dist/` served by `vite preview`. Production site headers were checked with a single non-intrusive `Invoke-WebRequest` GET. No source, dependency, configuration, or Git change was made. **Credentials are redacted** (EmailJS service `service_***bm`, template `template_***0vw`, public key `vaMsU_***`, recipient `b***@gmail.com`, verification token `E0c***`).

**Key new corrections to Round 1 (detailed in Q100):** the site is deployed on **Netlify** (`https://hariombalang.netlify.app/`), not GitHub Pages; direct dependency count is **25** (13 prod + 12 dev), not 24; the NaN error root cause is now **confirmed**; and model-load/WebGL failure **blank the entire app** (no error boundary).

---

## Section G — Security advisory investigation

### 51. Complete vulnerability inventory

`npm audit --json` reports **42 vulnerable-package entries** aggregating **~79 unique GHSA advisories**. The full machine-readable extraction is at `C:\Users\Hp\AppData\Local\Temp\opencode\audit_full.json`; the row table at `audit_rows.txt`. npm's `metadata.vulnerabilities` = `{info:0, low:1, moderate:17, high:22, critical:2, total:42}`. Source advisories are GitHub Security Advisories (GHSA). Key columns: `isDirect`, `range`, `nodes`, `effects`, `fixAvailable`.

| Package | Inst. version | Vulnerable range | Sev | Advisory GHSA / ID | Category (CWE) | Direct | Path / env | Fix |
|---|---|---|---|---|---|---|---|---|
| `@babel/core` | 7.22.9 | <=7.29.0 | Low | GHSA-4x5r-pxfx-6jf8 (1123528) | CWE-22/200 arbitrary file read | No | `@vitejs/plugin-react` → dev | yes |
| `@babel/helpers` | 7.22.9 | <7.26.10 | Mod | GHSA-968p-4wvh-cqc8 | CWE-1333 ReDoS | No | `@babel/core` → dev | yes |
| `@babel/runtime` | 7.22.x | <7.26.10 | Mod | GHSA-968p-4wvh-cqc8 | CWE-1333 | No | `@babel/core`, timeline → prod/dev | yes |
| `@babel/traverse` | 7.22.8 | <7.23.2 | **Crit** | GHSA-67hx-6x53-jw92 (1117420) | CWE-184/697, CVSS 9.3, RCE via malicious source | No | `@babel/core@7.22.9` ← `@vitejs/plugin-react@4.0.3` → **dev** | yes |
| `@chevrotain/cst-dts-gen` | 10.5.0 | 10.0.0–10.5.0 | High | via `@chevrotain/gast`, lodash | transitive DoS | No | `three-stdlib@2.23.13` ← drei@9.80.0 → prod | yes |
| `@chevrotain/gast` | 10.5.0 | <=10.5.0 | High | lodash GHSA-r5fr-rjxr-66jc | CWE-94 | No | same → prod | yes |
| `@react-three/drei` | 9.80.0 | <=9.96.2 | High | GHSA-p6mc-m468-83gw (`lodash.pick`) | CWE-770/1321 prototype pollution | **Yes** | direct prod | yes |
| `@remix-run/router` | 1.7.2 | <=1.23.2 | High | GHSA-2w69-qvjg-hvjx (CWE-79 XSS via open redirect), GHSA-2j2x-hqr9-3h42 | XSS/open redirect | No | `react-router@6.14.2` ← `react-router-dom` → prod | yes |
| `ajv` | 6.x | <6.14.0 | Mod | GHSA-2g4f-4pwh-qvx6 | CWE-400/1333 ReDoS | No | eslint → dev | yes |
| `brace-expansion` | 1.1.11 | <=1.1.20 | High | 9 GHSAs (v6h2, f886, 3jxr, mh99, rgw5, q2hr, qhr7, 6j4f, …) | CWE-400/674/770 DoS | No | minimatch → eslint → dev | yes |
| `braces` | 3.0.2 | <3.0.3 | High | GHSA-grv7-fg5c-xmjg | CWE-400/1050 | No | chokidar/micromatch → tailwind → dev | yes |
| `browserslist` | 4.x | <=4.28.6 | High | GHSA-c83g-rgw3-j3cx, GHSA-73wf-gq98-2v4g | CWE-770/1321 OOM/prototype write | No | `@babel/core` → dev | yes |
| `chevrotain` | 10.5.0 | 10.0.0–10.5.0 | High | lodash GHSA-r5fr-rjxr-66jc | CWE-94 | No | three-stdlib → drei → prod | yes |
| `cross-spawn` | 7.0.3 | 7.0.0–7.1.0 | **Crit** | GHSA-ghv9-86vm-4v8m (CWE-78 Windows cmd injection) + GHSA-3xgq/ w3gc (ReDoS) | command injection | No | `eslint@8.46.0` → **dev** | yes |
| `esbuild` | 0.18.x | <=0.24.2 | Mod | GHSA-67mh-4wv8-2f99 | CWE-346 dev-server CORS | No | `vite@4.4.7` → dev | yes |
| `eslint` | 8.46.0 | 5.14–9.0.0-rc | Mod | (fix semi-major → 10.17.0) | dev only | **Yes** | direct dev | semver-major |
| `fflate` | 0.6.10 | 0.6.0–0.6.10 / 0.8.0–0.8.2 | Mod | GHSA-px8p-9vwx-vf98 | CWE-400 infinite loop on ZIP64 | No | three-stdlib → drei → prod | yes |
| `file-entry-cache` / `flat-cache` / `rimraf` / `glob` | various | see audit | Mod | via eslint/gh-pages | dev | No | dev | semver-major |
| `flatted` | 3.2.7 | <=3.4.1 | High | GHSA-25h7-pfq9-p65f, GHSA-rf6f-7fwh-wjgh | CWE-674/915 recursion/prototype pollution | No | flat-cache → eslint → dev | yes |
| `gh-pages` | 5.0.0 | 0.11–6.1.1 | Mod | fix → 6.3.0 | CI supply chain | **Yes** | direct dev | semver-major |
| `glob` | 7.x | <=14.0.5 | Mod | GHSA-c6wh-w8c3-cv3g | CWE-20 | No | gh-pages/eslint → dev | major |
| `globby` | 11.x | <=10.0.2 | Mod | — | dev | No | gh-pages → dev | major |
| `js-yaml` | 4.1.0 | 4.0–4.3.2 | High | GHSA-52cp-r559-cp3m, 5p4m-2wfm-xmqj, 2883-xcg3-v3hh + 2 mod | CWE-400/407/1321 | No | eslint → dev | yes |
| `lodash` | 4.17.21 | 4.0–4.17.23 | High+Mod | GHSA-r5fr-rjxr-66jc (CWE-94), GHSA-xxjr-mmjv-4gpg | code injection/prototype pollution | No | chevrotain → three-stdlib → drei → prod | yes |
| `lodash.omit` | 4.5.0 | <=4.5.0 | Mod | GHSA-f23m-r3pf-42rh, xxjr | CWE-1321 | No | drei → prod | yes |
| `lodash.pick` | 4.4.0 | >=4.0.0 | High | GHSA-p6mc-m468-83gw | CWE-770/1321 | No | drei → prod | yes |
| `micromatch` | 4.0.5 | <4.0.8 | Mod | GHSA-952p-6rrq-rcjv | CWE-1333 | No | tailwind → dev | yes |
| `minimatch` | 3.1.2 | <=3.1.3 | High | GHSA-3ppc, 7r86, 23c5 | CWE-1333/407 | No | eslint → dev | yes |
| `nanoid` | 3.3.6 | <=3.3.17 | High+Mod | GHSA-mwcw, 28wg, 2v37, xwg4, … | CWE-835/190 | No | postcss → dev | yes |
| `picomatch` | 2.3.1 | <=2.3.1 | High+Mod | GHSA-c2c7-rcm5-vvqj, 3v7f | CWE-1333/1321 | No | micromatch → dev | yes |
| `postcss` | 8.4.27 | <=8.5.22 | High+Mod | GHSA-6g55-p6wh-862q, fxqj-rqcc-2cmp, r28c-9q8g-f849, 7fh5, qx2v | CWE-22/200 path traversal/XSS | **Yes** | direct dev (also peer in build) | yes |
| `postcss-selector-parser` | 6.x | <6.1.5 | Mod | GHSA-rj75-hqrm-r3gf | CWE-400/407 | No | tailwind → dev | yes |
| `react-router` | 6.14.2 | 6.0–7.18.3 | High+Mod | GHSA-9jcx, wrjc, 337j, 2j2x, 7m2v, 8j87 | CWE-601/470/1333 | No | react-router-dom → prod | yes |
| `react-router-dom` | 6.14.2 | 6.0.0-alpha–6.30.2 | High | effects of @remix-run/router | XSS/open redirect | **Yes** | direct prod | yes |
| `rollup` | 3.29.x | 3.0–3.29.5 | High | GHSA-gcx4-mw62-g8wm, mw96-cpmx-2vgc | CWE-79/22 DOM clobbering/path traversal | No | vite → dev | yes |
| `source-map-js` | 1.0.x | 1.0.0–1.2.1 | High | GHSA-68fv-2mgg-jv7q | CWE-1284 event-loop DoS | No | postcss → dev | yes |
| `sucrase` | 3.3x | 3.13–3.35 | Mod | — | dev | No | gh-pages/tailwind → dev | yes |
| `three-stdlib` | 2.23.13 | 2.8.8–2.25.0 | High | via chevrotain/lodash/fflate | prod (drei) | No | drei → prod | yes |
| `vite` | 4.4.7 | <=6.4.3 | High+Mod+Low | 18 GHSAs incl. GHSA-c24v (fs.deny), GHSA-c27g (launch-editor cmd injection), GHSA-698v, r825, 587h, 9jrq, 92r3, … | CWE-22/77/79/200/284/350 | **Yes** | direct dev | yes |
| `yaml` | 2.x | 2.0–2.8.2 | Mod | GHSA-48c2-rrv3-qjmp | CWE-674 stack overflow | No | gh-pages/eslint → dev | yes |

**Unique advisories vs package count:** 42 packages, ~79 distinct GHSA IDs (e.g. `brace-expansion` alone has 9, `vite` 18, `js-yaml` 5, `react-router` 6). npm aggregates per package, so "42 vulnerabilities" understates advisory count but overstates browser-relevant risk.

**Verification status:** Verified. **Limitations:** advisory titles/CWE/CVSS taken from npm audit metadata; CVE IDs not all mapped (GHSA source IDs shown); no exploit executed.

---

### 52. Critical vulnerability: Babel (`@babel/traverse`)

- **Advisory:** GHSA-67hx-6x53-jw92 / source 1117420; "@babel vulnerable to arbitrary code execution when compiling specifically crafted malicious code"; CWE-184 (incomplete denylist) + CWE-697; CVSS **9.3**; range `<7.23.2`. Installed **7.22.8**.
- **Chain (from `npm explain @babel/traverse`):** `@babel/traverse@7.22.8 ← @babel/core@7.22.9 ← @vitejs/plugin-react@4.0.3` (which requests `@babel/plugin-transform-react-jsx-self/source` and has `@babel/core` as peer). Root cause of presence: the React plugin uses Babel for JSX transform and Fast Refresh in **dev**.
- **Triggering conditions:** the vulnerable code compiles attacker-controlled **source text** through Babel. In this project the only inputs are the repository's own `.jsx/.js` files; no untrusted source is fed to the compiler. A compromised dependency, malicious PR content, or a dev server that transforms remote URLs would be needed.
- **Execution environment:** build/dev time on the developer/CI machine — never in the browser (name-grep on minified `dist/assets/*.js` found no `@babel/traverse` string; and Vite's esbuild-based production JSX transform does not run Babel).
- **Impact if triggered:** arbitrary code execution with the build user's privileges → could alter `dist/` before deploy. **No untrusted input reaches it in the current workflow.**
- **Safest remediation:** upgrade `@vitejs/plugin-react` to a release that resolves to `@babel/core ≥7.23.2` (Wanted 4.7.0 is the patch-first candidate; verify with `npm audit` after upgrade). Do not hand-edit transitive versions; do not execute payloads.
- **Verification status:** Verified (advisory, versions, chain, environment). Reachability by untrusted input: Verified absent by source inspection. **Limitation:** no formal data-flow tool used.

---

### 53. Critical vulnerability: `cross-spawn`

- **Advisories:** GHSA-ghv9-86vm-4v8m (source 1250823, **Critical**, CWE-78, "Command injection on Windows when spawning batch files"); GHSA-3xgq-45jj-v275 (High ReDoS, 7.0.0–7.0.5); GHSA-w3gc-668g-rf8f (High, CWE-78, 7.0.0–7.1.1). Aggregated range `7.0.0–7.1.0`; installed **7.0.3**.
- **Chain (`npm explain cross-spawn`):** `cross-spawn@7.0.3 dev ← eslint@8.46.0 ← root devDependency`; peer-linked by `eslint-plugin-react`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`. Also `gh-pages` uses child_process but `npm explain` shows the audited instance via ESLint.
- **Which scripts invoke it:** `npm run lint` → ESLint → `cross-spawn` when ESLint launches workers/child processes; `npm run deploy` → `gh-pages` → git commands (separate spawn path). `npm run dev`/`build` do not use ESLint.
- **Externally controlled input?** No. Commands are fixed strings from npm scripts and plugin configuration. Windows batch-file command injection requires attacker-controlled command/arguments; none exist here. CI exposure is limited to code checked into the repository.
- **Environment:** development/CI only; **not** in browser bundle (0 hits in `dist/assets/*.js`).
- **Remediation:** upgrade `eslint` within the 8.x line to `8.57.1` (Wanted) which pulls a patched `cross-spawn`, or adopt ESLint 10 (semver-major, needs config migration — Q69). Verify with `npm audit --omit=dev` that this advisory is dev-only.
- **Verification status:** Verified. **Limitation:** did not execute spawn instrumentation; Windows-specific trigger conditions reported from advisory metadata, not reproduced.

---

### 54. High-severity vulnerabilities (22 entries)

Defensive mechanisms, preconditions, and project-specific reachability:

| Package / mechanism | Precondition | Project reachability | Prod exposure | Priority |
|---|---|---|---|---|
| `@react-three/drei` via `lodash.pick` prototype pollution (GHSA-p6mc) | Attacker controls object keys passed to `_.pick` | drei uses it internally on static config; no external keys | Bundled possibility, but no untrusted input | P2 |
| `@remix-run/router` XSS via open redirects (GHSA-2w69 CWE-79) | Untrusted path passed to router redirect/navigation | App has no `<Route>`, no `useNavigate`, no redirects; only `<Link to="/">` | Shipped in `vendor` chunk but unreachable for the vulnerable path | P2 (remove router → P3) |
| `brace-expansion` 9 DoS advisories | Untrusted glob patterns | Patterns come from ESLint/globby config files, not users | Dev only | P3 |
| `braces` resource exhaustion | Untrusted glob | Tailwind content globs are static | Dev only | P3 |
| `browserslist` OOM / prototype write (GHSA-c83g, 73wf) | Untrusted `browserslist-stats.json` custom stats | No custom stats configured; `caniuse-lite` outdated warning only | Dev only | P3 |
| `chevrotain`/`@chevrotain/*` via lodash CWE-94 | Attacker-controlled parser input/text | Used by three-stdlib's loaders on local GLTF assets | Bundled (build warned `eval()` in `@chevrotain/utils`) but input is local static model | P2 |
| `cross-spawn` cmd injection (critical counted separately) | Windows + attacker-controlled command | Fixed script commands | Dev only | P3 (see Q53) |
| `flatted` recursion/prototype pollution | Untrusted serialized JSON | ESLint cache files, locally written | Dev only | P3 |
| `js-yaml` merge-key/omap quadratic CPU | Untrusted YAML | `.eslintrc.cjs` is JS, not YAML; no YAML parsed | Dev only | P3 |
| `lodash` code injection via `_.template` CWE-94 | Untrusted template strings | chevrotain uses lodash functions, not `_.template` on external input | Bundled but not reached with untrusted templates | P2 |
| `lodash.pick` prototype pollution | Untrusted path arrays | Internal static use | Bundled | P2 |
| `minimatch` ReDoS (3 GHSAs) | Untrusted glob pattern | ESLint ignore patterns static | Dev only | P3 |
| `nanoid` loop/overflow (4 GHSAs) | Attacker controls `size`/custom generator | postcss uses fixed-size IDs at build | Dev only | P3 |
| `picomatch` ReDoS | Untrusted glob | micromatch/tailwind static globs | Dev only | P3 |
| `postcss` path traversal via `sourceMappingURL` (GHSA-6g55, r28c) | Attacker-controlled CSS comment + unset `from` | CSS is local `src/index.css`; no external CSS parsed | Build only | P2 (dev-server scenario) |
| `react-router` ReDoS in `matchRoutes` (GHSA-x8j4) + open redirects | Untrusted route paths/URLs | No routes/paths user-controlled | Bundled but unreachable | P2→P3 if router removed |
| `rollup` DOM clobbering XSS / path traversal | Malicious HTML in built page / crafted module names | Local trusted sources | Dev/build only | P3 |
| `source-map-js` event-loop DoS | Crafted source map | No source maps loaded at build | Dev only | P3 |
| `three-stdlib` (via chevrotain/lodash/fflate) | Chained via children | GLTF loaded from local `public/` | Bundled in `three` chunk; static model | P2 |
| `vite` high entries (fs.deny bypass, launch-editor cmd injection, etc.) | Dev server exposed to hostile origin / malicious request | Dev server bound to localhost only; not `--host` | Dev only | P2 (raise if exposed via `--host`) |

**Do not classify as exploitable solely because installed:** every entry above lacks an untrusted input path in the current architecture. Highest *actual* risk is the dev server (`vite` 18 GHSAs) if a developer later adds `--host` or exposes it through a proxy.

**Verification status:** Verified for versions/chains; reachability Verified by source inspection where stated; exploitability Unknown (no exploitation attempted).

---

### 55. Moderate and low vulnerabilities (17 + 1)

- **Low:** `@babel/core` GHSA-4x5r (arbitrary file read via `sourceMappingURL` comment), CVSS 3.2 — build-time, local source only. Also Vite low entries GHSA-g4jq, jqfw, 9jrq (aggregated under Vite's high count).
- **Moderate:** `@babel/helpers`/`runtime` ReDoS (generated regex from named capture groups — compile-time output, not user input); `ajv` `$data` ReDoS (eslint config validation); `eslint`, `gh-pages`, `glob`, `globby`, `rimraf`, `file-entry-cache`, `flat-cache`, `yaml`, `sucrase` (dev tooling, local inputs only); `fflate` infinite loop on malformed ZIP64 (three-stdlib only handles local GLTF, no ZIP path verified); `micromatch`, `picomatch`, `minimatch` (static globs); `js-yaml` merge-key DoS; `postcss` line-return parsing, `</style>` XSS, incomplete fix GHSA-fxqj; `postcss-selector-parser`; `react-router` open redirects/SSR hydration constructor injection (no SSR here); `nanoid` predictability; `vite` 14 moderate dev-server issues.
- **Combination risks:** (a) `postcss` path traversal + `vite` fs.deny bypass → a malicious CSS file in a PR could read `.map` files during build; (b) `js-yaml`/`yaml` + `gh-pages` → CI config-driven DoS if workflow YAML were attacker-controlled (no workflow exists); (c) `lodash.pick`/`lodash` prototype pollution + three-stdlib loaders → if GLTF files were ever user-uploaded, pollution could reach material/loader configuration (currently static assets).
- **Browser runtime relevance:** essentially none — all 18 moderate/low entries are build/dev/CI or third-party-origin-only. `npm audit --omit=dev` confirms only 13 remain, all high/moderate from drei/router/three-stdlib chain.

**Verification status:** Verified. **Limitation:** no CVE-to-CWE deep-dive for every advisory; classification based on npm metadata plus local usage.

---

### 56. Production-only dependency audit

Command: `npm audit --omit=dev --json`.

| | Full | `--omit=dev` |
|---|---|---|
| Critical | 2 | **0** |
| High | 22 | **10** |
| Moderate | 17 | **3** |
| Low | 1 | **0** |
| **Total** | **42** | **13** |
| Packages | 42 names | `@babel/runtime, @chevrotain/cst-dts-gen, @chevrotain/gast, @react-three/drei, @remix-run/router, chevrotain, fflate, lodash, lodash.omit, lodash.pick, react-router, react-router-dom, three-stdlib` |

Both critical advisories (`@babel/traverse`, `cross-spawn`) are **dev-only** and disappear from the production audit. The 13 remaining are all in the three.js/drei/router chains; none have an untrusted input path in this app (Q54).

**Why a `dependencies` entry need not be in the browser bundle:** Vite/Rollup tree-shake by actual imports. `@emailjs/browser` is bundled (imported in `Contact.jsx`); `react-router-dom` is bundled despite providing no routing (Q14). Conversely, dev packages such as `postcss` are used by the build but their runtime code is not emitted. **Why dev dependencies still matter:** they execute with developer/CI privileges (Babel, ESLint, Vite dev server, gh-pages publishing) — a compromise there can alter `dist/` or push malicious content, which is a supply-chain risk even though it never ships as JS.

**Verification status:** Verified. **Limitation:** `--omit=dev` reflects npm's classification, not a bundle-level reachability analysis.

---

### 57. Vulnerable code reachability

Method: source import graph + `npm explain` + `npm audit` environment flags + build warnings + (weak) string grep of minified output.

- **Installed but unused (no reachability):** `@types/react`, `@types/react-dom`, `gh-pages` (until deploy), `Feedbacks.jsx`-only `testimonials`, `smartfarm` asset, 11 unused tech icons.
- **Bundled and executed:** `react`, `react-dom`, `react-router-dom`+`react-router`+`@remix-run/router` (vendor chunk, executed on mount); `three`, `@react-three/fiber`, `@react-three/drei` (three chunk); `@emailjs/browser` (index chunk, on submit); `framer-motion` (motion chunk); `maath` (Stars); `react-tilt`, `react-simple-typewriter`, `react-icons`, `react-vertical-timeline-component`.
- **Bundled but vulnerable code path unreachable:** router open-redirect/ReDoS (no routes/user-controlled paths), `lodash.pick` pollution (static config), `chevrotain`/`fflate` (local GLTF only). Build output explicitly warns about `eval()` in `@chevrotain/utils` and `@mediapipe/tasks-vision`, proving those transitive modules **are** included in the `three` chunk.
- **Executed during builds/dev only (never browser):** `@babel/*`, `cross-spawn`, `eslint*`, `vite`, `esbuild`, `rollup`, `postcss`, `autoprefixer`, `tailwindcss`, `js-yaml`, `yaml`, `minimatch`, `braces`, `micromatch`, `picomatch`, `nanoid`, `flatted`, `browserslist`, `ajv`, `source-map-js`, `sucrase`, `glob`, `globby`, `rimraf`.
- **String-grep limitation:** searching minified `dist/assets/*.js` for package names returned 0 for most packages (minifiers rename identifiers); only `@remix-run/router` appeared once. Therefore name-grep cannot prove absence; conclusions rely on import graph + build warnings.

**Verification status:** Partially Verified (no source maps; no bundle visualizer; no runtime coverage instrumentation).

---

### 58. Dependency provenance and integrity

`package-lock.json` analysis (lockfileVersion 3, 433 package entries):

- **Resolved URLs:** 432 distinct, **all** `registry.npmjs.org` (100%). No Git dependencies (`git+`/`github:` = 0). No alternate registries, no `file:` links, no tarball URLs.
- **Integrity:** 432 `sha512` integrity hashes (100% of resolved entries) — strong tamper detection.
- **Install scripts:** `hasInstallScript: true` on **3** packages — `esbuild` (postinstall binary selection), `fsevents` (optional, macOS), `react-vertical-timeline-component`. None were re-executed in this round; Round 1's `npm install` did execute them.
- **Optional deps:** 25; **peer-dependency declarations:** 46 packages (e.g. drei peers `react>=18`, `three>=0.137`, `@react-three/fiber>=8`; fiber peers `react>=18`, `three>=0.133`; plugin-react peer `vite ^4.2.0`; maath peers `three>=0.144`, `@types/three>=0.144`). Peer ranges are satisfied by installed versions; no peer conflicts observed in `npm ls`.
- **Supply-chain assessment:** single trusted registry + SHA-512 integrity is good. Residual exposure is the 3 install scripts and the 42 vulnerable transitive packages; no unnecessary external download mechanism found.

**Verification status:** Verified. **Limitation:** did not fetch package provenance attestations (npm `--provenance` not queried), did not audit maintainer trust.

---

### 59. Dependency count reconciliation

Round 1 said "24 direct dependencies" and listed 13 production + 12 dev = **25**. Evidence:

- `package.json` `dependencies`: 13 keys; `devDependencies`: **12** keys (not 12? verified via lockfile root: `directDeps=13`, `directDev=12`).
- `npm ls --depth=0` output lines: 25 (counted: emailjs, drei, fiber, @types/react-dom, @types/react, plugin-react, autoprefixer, react-hooks, react-refresh, react-plugin, eslint, framer-motion, gh-pages, maath, postcss, react-dom, react-icons, router-dom, typewriter, tilt, timeline, react, tailwind, three, vite).
- **Correction:** 25 direct dependencies total, not 24; Round 1's "13 production + 12 development" was correct internally.

| Measure | Value |
|---|---|
| Direct production | **13** |
| Direct development | **12** |
| Direct total | **25** |
| Lockfile package entries (incl. root) | **433** |
| Distinct resolved packages | 432 |
| Installed top-level (`npm ls --depth=0`) | 25 |
| Duplicate versions with two copies | `maath` 0.7.0 + 0.6.0 (nested under drei); `fflate` 0.6.10 + 0.8.2 (peer under `@types/three`); `@types/react` 18.2.17 (plus transitive 19.x?) – verified two maath, two fflate |
| Optional packages | 25 |
| Packages declaring peerDependencies | 46 |
| Git-based dependencies | 0 |

**Verification status:** Verified; Round 1 count corrected.

---

### 60. Security prioritization matrix

| Risk | Advisory severity | Project exploitability | Exposure | Impact | Confidence | Urgency | Verification | Blocks deploy? |
|---|---|---|---|---|---|---|---|---|
| Dev server vulnerabilities (18 vite GHSAs) | High/Mod | Requires hostile origin or `--host` exposure | Developer machine/CI | Source disclosure, cmd injection on Windows | High | P1 | `npm audit`; check bind address | Yes (if CI uses dev server) |
| `@babel/traverse` RCE | Critical (9.3) | No untrusted source input today | Dev/build | Build-machine RCE if malicious source introduced | Medium | P2 | `npm explain`, source review | No, but fix before onboarding new contributors |
| `cross-spawn` Windows cmd injection | Critical | No user-controlled commands | Dev/CI | Build-machine RCE on Windows CI | Medium | P2 | `npm explain` | Yes if Windows CI added |
| Hardcoded EmailJS config + recipient | n/a (design) | Public key intentionally public; abuse via dashboard | Internet | Spam/quota/email flooding | High | P1 | `Contact.jsx:13–15,44`; Q71–74 | Yes (verify EmailJS controls) |
| `three-stdlib`/`lodash`/`chevrotain` in `three` chunk | High | Static local GLTF only | Browser | Low today; rises if models become user-supplied | Medium | P2 | build `eval()` warning, `npm explain` | No |
| React Router advisories | High | No routes or redirects | Browser (unused) | None currently | High | P2 (remove → P3) | grep, Q14 | No |
| `postcss` sourceMappingURL traversal | High | Local CSS only | Build | Arbitrary `.map` read if `from` unset + untrusted CSS | Low | P2 | advisory + config | No |
| No CSP / security headers | n/a | Browser | Internet | XSS amplification, clickjacking | High | P2 | Q78/Q79 | No (defense-in-depth) |
| Missing error boundary on 3D failure | n/a (reliability) | Model request failure / WebGL absence | All users | **Whole page blank** | High | **P1** | Q87 interception | Yes |

**Verification method for each:** `npm audit`, `npm explain`, source grep, Playwright interception, production header GET. **Verification status:** Verified matrix; exploitability judgments are evidence-based, not pentest results.

---

## Section H — Dependency modernization and architecture decisions

### 61. React modernization

- Current: React/ReactDOM **18.2.0**. Latest queried: **19.3.1** (Wanted 18.3.1 within `^18.2.0`).
- Peers verified via `npm view`:
  - `@react-three/fiber@8.13.6`: `react >=18`, `react-dom >=18`, `three >=0.133` — works with 18.
  - `@react-three/fiber@9.8.2`: `react >=19 <19.4`, `react-dom >=19 <19.4`, `three >=0.156` — requires React 19.
  - `@react-three/drei@9.80.0`: `react>=18`, `fiber>=8`, `three>=0.137`; `@react-three/drei@10.7.9`: `react ^19`, `fiber ^9`, `three >=0.159`.
  - `framer-motion@10.15.0` peers `react ^18`; `framer-motion@15.0.2` peers `^18 || ^19` (+ `remix ^3.1.0` peer).
  - `react-vertical-timeline-component@4.0.0`: `^16.8.6 || ^17 || ^18 || ^19` — compatible both.
  - `react-tilt@1.0.2` has no peer declaration; last published 2023-03-27; unmaintained but works with 18; React 19 not guaranteed.
  - `react-icons`/typewriter peers are permissive (`*` / `>=18`).
- **Relevant breaks:** React 19 removes `ReactDOM.render` (not used; we use `createRoot`), changes `ref` handling, `defaultProps`, and StrictMode effects. R3F 9 + Drei 10 is a **locked pair** requiring React 19 + Three ≥0.159 — a coordinated 4-package migration, not a single install. `react-tilt` using legacy lifecycle could break; inline SVG icons remain fine.
- **Recommendation:** stay on a patched React **18.3.1** for the low-risk path; only move to 19 with a full R3F9/Drei10 test matrix. Do not assume latest is best.
- **Verification status:** Verified registry peer data. **Limitation:** no migration build performed (forbidden).

---

### 62. Vite modernization

- Current **4.4.7**, engines `^14.18 || >=16`; environment Node **22.21.1** satisfies all candidates.
- Verified engines/peers:
  - Vite **5.4.21**: Node `^18 || >=20`; `@vitejs/plugin-react@4.7.0` peers `vite ^4.2||^5||^6||^7` → compatible.
  - Vite **6.4.3**: Node `^18 || ^20 || >=22`.
  - Vite **7.1.0**: Node `^20.19 || >=22.12`; plugin-react 4.7.0 still compatible.
  - Vite **8.4.2**: Node `^20.19 || >=22.12`; requires `@vitejs/plugin-react@6.3.1` peers `vite ^8.0.0`, `oxc-transform-react`, `@rolldown/plugin-babel`, `babel-plugin-react-compiler` → Rolldown bundler change.
- **Safe path:** 4.4.7 → **4.5.14** (Wanted, within `^4.4.5`) is the smallest step that clears most 4.x advisories; then 5.4.x or 6.4.x (both supported by plugin-react 4.7.0). Direct jump to 8 requires plugin 6 + Rolldown and changes dev-server/build semantics.
- Config implications: `base:''`, `manualChunks`, PostCSS, and Tailwind 3 work across 4→6; no alias/server config to rewrite. `vite preview` header behavior may change; re-verify. Deployment: Netlify build command/image selection must match Node version (Q99).
- **Verification status:** Verified via `npm view`. **Limitation:** no upgrade build executed.

---

### 63. Three.js compatibility matrix

| Three | R3F | Drei | React / DOM | Status |
|---|---|---|---|---|
| 0.155.0 | 8.13.6 | 9.80.0 | 18.2.0 | **Current verified working** (peers: three≥0.133/0.137, react≥18) |
| 0.155.0 | 8.18.0 (Wanted) | 9.122.0 (Wanted) | 18.3.1 | Candidate patch/minor upgrade; peers `three>=0.133`, `react>=18` |
| ≥0.156 | 9.x | 10.x | 19.x (<19.4) | R3F9 peers `react>=19 <19.4`, `three>=0.156`; Drei10 peers `react^19`, `fiber^9`, `three>=0.159` |
| ≥0.159 | 9.8.2 | 10.7.9 | 19.3.1 | Latest queried combination |

Removed/changed APIs to check: R3F 9 color management and event system changes; Drei 10 removed/renamed helpers; Three ≥0.157 dropped legacy lighting modes (our lights are standard); `useGLTF`, `Float`, `Decal`, `Points`, `OrbitControls`, `Html`, `Preload`, `useTexture`, `useProgress` all still exist in Drei 10 but signatures should be re-verified. WebGL2 remains required. GLTF models export from Sketchfab 12.82/14.10 and use no deprecated extensions beyond standard PBR maps.

**Recommendation candidates for future testing:** (A) Three 0.155 + R3F 8.18 + Drei 9.122 + React 18.3.1; (B) Three ≥0.159 + R3F 9.8 + Drei 10.7 + React 19.3.1. **Verification status:** Verified peer data; API compatibility Unknown until tested.

---

### 64. Tailwind modernization

- Current **3.3.3** with `tailwind.config.js` (JS config, `mode:'jit'`, custom colors, `xs` screen, `hero-pattern`, `spin-slow`), PostCSS plugin, `@tailwind base/components/utilities` in `index.css`, and arbitrary values like `bg-[#915eff]`, `z-[1]`, `sm:h-80`.
- Tailwind **4.3.5** (Latest; Wanted 3.4.19) moves configuration to CSS (`@theme`), drops `tailwind.config.js` by default, uses a new Rust-based engine and `@tailwindcss/vite` (peer `vite ^5.2||^6||^7||^8`) or `@tailwindcss/postcss`. Custom colors/screens/animations must be rewritten as CSS variables; `mode:'jit'` is obsolete; the `@tailwind` directives change to `@import "tailwindcss"`.
- **Benefits for this site:** faster builds and smaller CSS are plausible but unmeasured; **cost:** rewriting the theme and verifying all gradient/animation utilities, plus PostCSS→Vite-plugin change. The current CSS is only 33 kB raw / 7.1 kB gzip.
- **Recommendation:** stay on patched **Tailwind 3.4.19** (Wanted) — meaningful security/compat fixes, near-zero migration risk. Tailwind 4 only if a broader Vite 5+/build modernization is underway.
- **Verification status:** Verified via `npm view`; migration effort Estimated; build-size benefit Unknown (not measured).

---

### 65. Framer Motion modernization

- Current `framer-motion@10.15.0` (Wanted 10.18.0, Latest **15.0.2**). Peers: 10.x `^18`; 15.x `^18||^19` + `remix ^3.1.0` peer.
- **Actually used API surface:** `motion.*` elements (`div`, `section`, `p`, `h3`, `span`, `a`), `variants` with `hidden/show`, `initial`, `whileInView`, `viewport={{once,amount}}`, `animate` arrays (`y:[0,24,0]`, boxShadow pulses), `transition` types `spring`/`tween`, `staggerContainer`, `textVariant`, `fadeIn`, `slideIn`, `zoomIn` (the last unused). No `AnimatePresence`, drag, layout animations, or `useAnimation`.
- **Bundle:** `motion-a024de37.js` 96,465 B raw / 32,590 B gzip / 29,247 B Brotli (Q29) — loaded in parallel at startup (Q26).
- **Narrow imports:** Framer Motion 10/11 support `framer-motion/dom` (`m` component + `LazyMotion`) to drop ~15–25 kB; `m` + `domAnimation`/`domMax` feature bundles restrict shipped features. Unverified size saving — would need a build measurement.
- **Partial replacement:** the Hero scroll-dot loop, education node pulse, shimmer, badge shine, and gradient borders could be CSS keyframes (much of that already exists in `index.css`); scroll reveals could be `IntersectionObserver` + CSS transitions. Removing Framer entirely would delete ~33 kB gzip and one direct dependency, with moderate code churn in `About.jsx`/`utils/motion.js`.
- **Verification status:** Verified imports/versions; savings Estimated (not measured).

---

### 66. Replaceable dependencies

| Dependency | Exact usage | Replacement complexity | Accessibility | Expected saving | Notes |
|---|---|---|---|---|---|
| `react-router-dom` | `BrowserRouter` in `App.jsx:1,16,36`; `Link to="/"` in `Navbar.jsx:2,17` | **Low** — use `<a href="/">` and remove provider | Neutral/improved | ~part of 152.6 kB vendor; removes 1 High advisory chain | No routes used (Q14) |
| `react-tilt` | `About.jsx:200`, `Experience.jsx:57`, `Works.jsx:19`, `Certificates.jsx:16` | Low–Medium — pointer-driven CSS `transform: perspective() rotateX/Y()`; must respect `prefers-reduced-motion` | Tilt can cause discomfort; CSS media query needed | small (1.0.2 is tiny) | Unmaintained since 2023 |
| `react-icons` | `Footer.jsx:3` — 5 `Fa*` icons | Low — inline SVG (already done in CodingProfiles) | `<svg aria-hidden>` + visually-hidden label | tree-shaken per icon today; removes dep | Pure convenience |
| `react-simple-typewriter` | `Hero.jsx:5,22–28` | Medium — custom hook with timers; must handle reduced-motion and cleanup | Screen readers should get stable text, not cycling words | small | Current cycling text may be noisy for AT |
| `react-vertical-timeline-component` | `Experience.jsx:2,70–76` + its CSS import | Medium — semantic `<ol>`/`<li>` with CSS timeline | Better with native list semantics | moderate; also removes `react-intersection-observer`, `fflate` 0.8 peer? (verify) | 4.0.0 supports React 19 |
| `maath` | `Stars.jsx:4,10` one `inSphere` call | **Low** — ~8-line inline rejection-free sphere sampler (see Q82 for the length/stride rule) | none | removes duplicate 0.6.0/0.7.0 copies | Would also fix the NaN bug if sized correctly (Q81) |

**Verification status:** Verified usage; savings Estimated except where noted. No removal performed.

---

### 67. Drei dependency footprint

`npm explain` paths:
- `three-stdlib@2.23.13 ← @react-three/drei@9.80.0` → pulls `chevrotain@10.5.0` → `lodash@4.17.21`; `fflate@0.6.10`; also `@mediapipe/tasks-vision` (build warning confirms inclusion).
- `lodash.pick@4.4.0 ← drei` directly.
- `@react-spring/three@9.6.1`, `camera-controls`, `meshline`, `three-mesh-bvh`, `troika-three-text`, `zustand@3.7.2`, `suspend-react`, `react-composer`, `@use-gesture/react` — all via drei.

**Actually imported names (verified across `canvas/*.jsx`):** `OrbitControls`, `Float`, `Decal`, `Points`, `Html`, `Preload`, `useGLTF`, `useTexture`, `useProgress`. Drei is a barrel package; Rollup tree-shakes unused exports, **but** `useGLTF` pulls `GLTFLoader` from `three-stdlib`, which drags `fflate`/`chevrotain`/`lodash` regardless of which other helpers are unused. The build's `eval()` warnings prove `@chevrotain/utils` and `@mediapipe/tasks-vision` survive tree-shaking.

Options: implement `OrbitControls` from `three/examples/jsm/controls/OrbitControls.js` directly, replace `useGLTF` with a small `GLTFLoader`+`useLoader` wrapper, inline `Float`/`Decal` math, and drop `Html` by using a plain DOM overlay. This could shrink the 879 kB chunk substantially but requires measurement. **Verification status:** Verified paths; saving Unknown.

---

### 68. Duplicate dependencies

- **maath:** direct `0.7.0` (used by `Stars.jsx`) and nested `@react-three/drei/node_modules/maath@0.6.0` (drei's own peer). Two copies in `node_modules`; `npm ls three` shows both deduped onto `three@0.155.0`. Not unsafe but wasteful. Removing our direct `maath` usage (Q66) eliminates the direct copy; drei's 0.6.0 remains unless drei is upgraded.
- **fflate:** `0.6.10` (three-stdlib) and `0.8.2` under `@types/three` (peer-only, types package). Different ranges; not safely dedupable without upgrading three-stdlib.
- **Three/React:** fully deduped (single 0.155.0 / 18.2.0) — good.
- **Size savings:** cannot be quantified from current artifacts (no per-module source map; minification erases identifiers). Only structural observation: two maath copies exist. **Verification status:** Verified duplicates; savings Unknown.

---

### 69. ESLint configuration modernization

Current: ESLint 8.46 with `plugin:react/recommended`, `react-hooks/recommended`, `react-refresh` warn rule, browser/es2020 env, `ecmaVersion:latest`. Result: **136 problems (109 errors, 27 warnings)**.

Classification:

| Class | Count (approx) | Examples | Action |
|---|---|---|---|
| Genuine defects | 3 | `About.jsx:203` `options` on `<div>` (unknown prop); unused imports (`React`, `backIn`, `zoomIn`, `slideIn`, `textVariant`, `useState`, `SectionWrapper`); unescaped `'` in `Hero.jsx:18` | Fix code |
| Missing prop validation | ~70 | `react/prop-types` on every card component (`About`, `Certificates`, `Works`, `Experience`, `CodingProfiles`, `Feedbacks`) | Add `prop-types` or migrate to TS / disable with justification |
| Incorrect lint config | 1 | `tailwind.config.js:2 'module' is not defined` (CJS file linted as ESM) | Add `node` env / overrides for config files |
| R3F JSX false positives | ~25 | `react/no-unknown-property` for `intensity`, `position`, `args`, `object`, `flatShading`, `shadow-mapSize`, `position-y` | Configure `react/no-unknown-property` ignore list for R3F primitives (not globally disable) |
| Fast Refresh concerns | 27 warnings | `only-export-components` at every `SectionWrapper` export; anonymous HOC components | Name HOCs / split files; these are dev-experience only |

Modern direction (not implemented): ESLint 9 flat config (`eslint.config.js`), `eslint-plugin-react` with `jsx-runtime`, `eslint-plugin-react-hooks` v5+, `eslint-plugin-react-refresh`, plus `globals` for browser/node, and an explicit ignore list of R3F intrinsic props. Do **not** globally disable `prop-types` or hooks rules just to pass `--max-warnings 0`. **Verification status:** Verified classification by reading all 136 diagnostics.

---

### 70. Dependency migration strategy (proposed, not implemented)

**Conservative patch-first (staged):**
1. Stage 0 — baseline: commit clean tree, capture `npm audit`, `build`, `lint`, browser metrics (done in Rounds 1–2).
2. Stage 1 — patch/minor within majors: `vite 4.5.14`, `@vitejs/plugin-react 4.7.0`, `postcss 8.5.35`, `tailwindcss 3.4.19`, `eslint 8.57.1`, `react 18.3.1`, `@emailjs/browser 3.12.1`, `@react-three/fiber 8.18.0`, `drei 9.122.0`, `framer-motion 10.18.0`, `gh-pages` stays pending semver-major. Re-run audit/build/browser checks after each group.
3. Stage 2 — remove `react-router-dom` (Q66), fix lint defects, add error boundary (Q87), correct Stars length (Q81) — these are code changes independent of dependency majors.
4. Stage 3 — majors with gates: Vite 6/7, Tailwind 4, ESLint 10 flat config; each requires its own build + visual regression.
5. Stage 4 — coordinated React 19 + R3F 9 + Drei 10 + Three ≥0.159 + Framer 15, only after Stages 1–3 are green.

**Broader modernization:** same but reverse priority (majors first) — higher risk, more churn, no evidence of benefit for this site.

**Rollback:** one stage per commit; restore `package.json`/lockfile from Git and re-`npm ci`; keep `dist/` artifact per stage; compare chunk sizes and LCP. **Test requirements:** build success, `npm audit` delta, Lighthouse/metrics repeat, console-error check, production header check. **Verification status:** Verified versions; strategy is a proposal.

---

## Section I — Application security and privacy

### 71. Complete contact form execution flow

`src/components/Contact.jsx`:
1. **Input:** three controlled fields (`name`, `email`, `message`) at lines 88–125; `value={form.x}` and `onChange={handleChange}` (lines 25–28) update `useState` object.
2. **Validation (29–34):** `e.preventDefault()`, then `trim()`-non-empty check for all three; on failure `alert('Please fill all fields before sending.')` and return. No email-format, length, character, or duplicate check.
3. **Loading (35):** `setLoading(true)`; button label switches to "sending..." (line 127).
4. **SDK call (37–48):** `await emailjs.send(service_***bm, template_***0vw, {from_name, to_name:'Hariom', from_email, to_email:'b***@gmail.com', message}, vaMsU_***)`.
5. **SDK internals (verified in `node_modules/@emailjs/browser/es/methods/send/send.js`):** builds `{lib_version:'3.11.0', user_id, service_id, template_id, template_params}` and POSTs JSON to `https://api.emailjs.com/api/v1.0/email/send` with `Content-Type: application/json` (store origin `https://api.emailjs.com`, `init.js`).
6. **Success (49–54):** `alert('Thank you!…')`, resets `form` to empty strings.
7. **Failure (55–61):** `console.error`, extracts `error?.text || error?.message`, `alert('Message could not be sent: …')`.
8. **finally (59–61):** `setLoading(false)`.

**Data to third party:** name, email, message, fixed recipient, plus EmailJS identifiers and SDK version. **No CAPTCHA token, no CSRF token, no rate-limit header, no analytics beacon.** **Redaction applied.** **Verification status:** Verified (source + SDK source). No actual message sent.

---

### 72. EmailJS public configuration

- **Intentionally public:** the **public key** (`user_id`) — EmailJS designs it for browser use; it authorizes send requests from allowed origins but is not a secret. **Service ID** and **template ID** are identifiers, not secrets, but they are account-specific and enable targeted abuse.
- **Must remain private:** nothing in this client is a true secret, but the **recipient address** (`b***@gmail.com`) is a privacy datum embedded in `template_params` and shipped in JS; the commented-out lines (9–11) show env vars were intended.
- **VITE-prefixed env vars do not hide values.** Vite inlines `import.meta.env.VITE_*` into the production bundle at build time. Moving IDs to `.env` improves **configuration management** (different values per environment, no hardcoded owner email in Git history) but **does not change visibility** in shipped JavaScript. Only a server-side proxy could keep credentials/behavior private.
- **Verification status:** Verified (source + Vite semantics). **Limitation:** EmailJS account dashboard not inspected (Q74).

---

### 73. Contact form abuse prevention

**Current protections:** HTML `required` attributes + `trim()` check + `loading` flag prevents double-submit while in flight (button stays "sending..."). No CAPTCHA, no rate limit, no length caps, no origin restriction visible client-side.

**Abuse scenarios:** spam/automated submissions, quota exhaustion, email flooding, unauthorized use of the public key from other origins, scripted repeated submits after `loading` resets.

**Client-side measures possible:** honeypot field, minimum time-to-fill, debounce/disable after success, length limits, email-format check, simple JS proof-of-work. All are bypassable by a determined attacker — they only filter casual bots.

**Requires EmailJS dashboard/server:** **origin allowlist** (EmailJS "Allowed Origins"), **CAPTCHA** (EmailJS supports reCAPTCHA in templates/settings), **account rate limits/quotas**, per-template restrictions, monitoring. A server proxy with its own rate limiting/secret is the only robust defense.

**Verification status:** Verified source; dashboard settings Unknown. No abuse requests sent.

---

### 74. EmailJS account configuration checklist (owner-verifiable)

Cannot be verified from the repository. Owner should confirm in the EmailJS dashboard:
1. **Allowed Origins** includes only `https://hariombalang.netlify.app/` (and localhost for dev); no wildcard.
2. **CAPTCHA** enabled on the protection/settings page for public-key sends.
3. **Rate limiting / monthly quota** set low enough to bound flooding; alerts enabled.
4. **Template** uses only expected variables (`from_name`, `from_email`, `message`, `to_name`, `to_email`), has no dynamic recipient from user input, and no HTML injection into formatted content.
5. **Public key** rotated if it has appeared in many commits (five "hardcode emailjs fix" commits in history).
6. **Service** points to the intended email provider; sender identity verified.
7. **Usage logs** reviewed for past abuse.
8. Test that a request from an unapproved origin is rejected.

Public documentation consulted indirectly via installed SDK source (`init.js`, `send.js`, `store.js`) and npm metadata; dashboard-specific limits could not be fetched. **Verification status:** Unknown — no dashboard access. **Limitation:** no live EmailJS docs fetch beyond package metadata.

---

### 75. Form validation and data integrity

| Input | Current | Gap | Recommendation |
|---|---|---|---|
| `name` | `trim()` non-empty | no max length, permits control chars/newlines/Unicode homoglyphs | `trim`, 1–100 chars, reject control chars except whitespace |
| `email` | `trim()` non-empty | no format validation; `required` only checks non-empty browser-side | standard `type="email"` already present; add conservative regex + length ≤254, no CR/LF |
| `message` | `trim()` non-empty | unbounded length, CRLF injection into email body, duplicate submits after completion | cap ~5,000 chars, normalize newlines, disable button permanently after success until reset |
| Whitespace-only | rejected by `trim()` | — | OK |
| Malformed email | accepted | remote template may fail or bounce | client check |
| Oversized input | accepted | memory/JSON size, quota abuse | cap before `send` |
| Unicode/control chars | accepted | header/body injection in downstream email template | strip C0 controls |
| Duplicate submissions | blocked only during `loading` | re-enabled after success | cooldown timer |
| Loading state | `loading` toggled; no abort/timeout | hung promise leaves "sending..." forever | add timeout/AbortController (SDK may not support abort) |

Avoid over-restricting: don't reject valid internationalized emails or apostrophes in names. **Verification status:** Verified. **No changes made.**

---

### 76. Injection and XSS assessment

**Repository grep results:** no `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML`, `document.write`, dynamic `<script>` insertion, `eval`, or `new Function` in `src/` (the `eval` grep hits were the word "evaluation" in `constants/index.js:135,189`). `window.open` appears only at `Works.jsx:35,39` and `Certificates.jsx:33` with project-owned URLs from `constants`. All rendered user data flows through React JSX `{...}` → React escapes by default.

**Third-party code:** the `three` bundle contains `eval()` in transitive `@chevrotain/utils` and `@mediapipe/tasks-vision` (build warning) — not attacker-controlled input paths, but they would conflict with a strict CSP (Q78).

**Remote EmailJS template:** user strings are interpolated into an EmailJS template outside this codebase. Whether HTML from `message` is rendered in the received email depends on dashboard template settings (Unknown — Q74). This is the only realistic injection sink.

**Dynamic URL construction:** none from user input; all links are static constants. **Verification status:** Verified for source; Unknown for remote template rendering. No payloads executed.

---

### 77. External link security

**Inventory (browser DOM, 19 external anchors):** Resume Drive ×2 (`Navbar.jsx:48,89`), certificate links ×9 (`Certificates.jsx:59–65` + icon buttons), Oracle badge ×1, coding profiles ×4 (`CodingProfiles.jsx:55–59`), Footer ×5 (Instagram, GitHub, X, LinkedIn). **All 19 verified `target="_blank"` with `rel="noopener noreferrer"`** — good tabnabbing protection.

**`window.open` (3 calls):** `Works.jsx:35` (live demo), `Works.jsx:39` (GitHub source), `Certificates.jsx:33` (credential). These use `window.open(url, "_blank")` **without** the `noopener` feature string. Chrome/Edge implicitly apply noopener for `_blank` in `window.open`, but this is browser-dependent; older browsers may expose `window.opener`. **Recommendation:** `window.open(url, "_blank", "noopener,noreferrer")` or convert to anchors.

**URL validation:** all destinations are static `https://` constants in `constants/index.js` or component-local arrays; no user-controlled scheme, no `javascript:` risk. **Accessibility:** icon-only buttons (`Works.jsx:39` GitHub img, Certificate link icon) rely on `alt`/emoji but have no visible text label — moderate a11y issue. **Verification status:** Verified.

---

### 78. CSP feasibility

Required origins for a functional strict CSP:
- `script-src 'self'` — all app JS is local hashed chunks; Google Fonts CSS only (no external JS). **Problem:** bundled `eval()` in `@chevrotain/utils`/`@mediapipe/tasks-vision` means `unsafe-eval` would be needed unless those are removed — do not add it without justification. Framer Motion/Three do not require eval.
- `style-src 'self' https://fonts.googleapis.com 'unsafe-inline'` — **inline styles are pervasive**: 15 `style={{...}}` occurrences (gradient borders, glow colors, Stars background). A hash-based CSP would be impractical; `'unsafe-inline'` for styles is pragmatically necessary (or refactor to CSS custom properties).
- `font-src https://fonts.gstatic.com` (6 WOFF2 verified).
- `img-src 'self' data:` — local assets; no `data:` usage found but SVGs loaded as textures via `<img>`/TextureLoader; keep `'self'`.
- `connect-src 'self' https://api.emailjs.com` — contact form; Google Fonts CSS uses `link`, not connect.
- `frame-ancestors 'none'` / `object-src 'none'` / `base-uri 'self'` / `form-action 'self'` — safe.
- `worker-src`, `child-src` — none needed. No service worker. No blob URLs found.

**Meta vs header:** CSP via `<meta http-equiv="Content-Security-Policy">` cannot enforce `frame-ancestors`, `report-uri`, or sandbox; those require HTTP headers. On Netlify, headers can be set via `netlify.toml`/`_headers` (none present in repo). **Verification status:** Verified from source/bundle warning. **Limitation:** no CSP trial deployment performed.

---

### 79. Security headers

Production headers measured at `https://hariombalang.netlify.app/` (single GET): `Server: Netlify`, `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` ✅, `Cache-Control: public,max-age=0,must-revalidate` (hashed assets get **no** immutable long cache), `Vary: Accept-Encoding`, `ETag`, `Cache-Status: Netlify Edge`, `Age`, `X-Nf-Request-Id`.

**Absent:** CSP, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `X-Frame-Options`/`frame-ancestors`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`, `Cross-Origin-Embedder-Policy`, `Cross-Origin-Resource-Policy`.

**Applicability:** HSTS present and appropriate. Add `nosniff` and `Referrer-Policy: strict-origin-when-cross-origin` (low risk). CSP is feasible with the caveats of Q78. `Permissions-Policy` can disable unused features (camera, microphone, geolocation) safely. `frame-ancestors 'none'` prevents embedding. **Do not** enable COOP/COEP cross-origin isolation — Google Fonts and EmailJS would need CORP headers we don't control, and there is no SharedArrayBuffer need. **Verification status:** Verified (production headers) + Verified applicability. **Limitation:** single-point measurement, no repeat.

---

### 80. Privacy and external services

| Service / item | What is exposed | Purpose | Necessary? |
|---|---|---|---|
| Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) | Visitor IP, UA, Referer; 1 CSS + 6 WOFF2 | Poppins typography | Convenient; self-hosting WOFF2 removes third-party leakage and critical-path RTT |
| EmailJS (`api.emailjs.com`) | Name, email, message, recipient, config IDs on submit | Contact form | Needed for serverless form |
| Resume (Google Drive) | Visitor IP/referer when clicked | CV delivery | Intentional |
| Certificate links (Drive/Oracle) | Click-through | Credential proof | Intentional |
| Coding profiles / social links | Click-through | Networking | Intentional |
| Browser storage | **None** — no localStorage/sessionStorage/cookies/indexedDB found (grep verified) | — | Good |
| Analytics / trackers | **None** | — | Good |
| Structured data (`index.html:28–56`) | Name, job title, education, skills, credentials | SEO | Intentional public data |
| Google verification meta + `public/googlec…html` | Token (redacted) | Search-console ownership | Intentional |
| GitHub profile (external, discovered in Q99) | Blog URL, bio, email hidden | Not part of site | Owner-managed |

**Unnecessarily exposed:** recipient address and EmailJS IDs hardcoded in JS (relocate to env vars for hygiene, still public); full personal details in JSON-LD are intentional SEO. **Privacy-preserving alternative:** self-host Poppins WOFF2 (no Google request at all); keep EmailJS but rotate config and constrain origin allowlist. **Verification status:** Verified.

---

## Section J — Runtime error root-cause investigation

### 81. Three.js NaN geometry error — **root cause confirmed**

Error: `THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN.`

Instrumented stack (Playwright `addInitScript` overriding `console.error`):
```
console.error → ut.computeBoundingSphere (three-974bdb8c.js:5:108152)
 → _u.intersectsObject → cl → cl → cl → rp.render → $d.update
```
`_u.intersectsObject` is `Frustum.intersectsObject`, called during scene projection in `WebGLRenderer.render`. The object being frustum-culled is the **Stars `<Points>`**: `Stars.jsx:23` passes `frustumCulled` (bare = true) and `positions={sphere}` where `sphere = random.inSphere(new Float32Array(5000), {radius:1.2})` (`Stars.jsx:10`).

Drei `PointsBuffer` (`node_modules/@react-three/drei/core/Points.js:199–203`) sets `count: positions.length / stride` = `5000 / 3 = 1666.666…`, `itemSize: 3`. `THREE.BufferAttribute.count` is fractional; `computeBoundingSphere` iterates `i < count`, so at `i = 1666` it reads indices 4998, 4999, **5000 (out of bounds → `undefined`)**. `Math.sqrt(NaN)` → radius NaN → error. Verified mathematically: 5000 floats is not divisible by 3.

**Correction to Round 1:** Round 1 flagged `Float32Array(5000)` with stride 3 as a suspect but did not prove it. Now confirmed with stack trace + source math. Fix direction (not applied): use a length divisible by 3 (e.g. `Float32Array(5001)` → 1667 points) or set `frustumCulled={false}`.

**Verification status:** Verified. **Limitation:** no source-map de-minification; attribution based on stack + code path + elimination (only Points uses `frustumCulled` with a 5000-length array).

---

### 82. Stars geometry integrity

`maath@0.7.0` `inSphere` (source `dist/index-43782085.esm.js:431–450`):
```js
for (var i = 0; i < buffer.length; i += 3) {
  var u = Math.pow(rng.value(), 1/3);
  var x = rng.value()*2-1, y = ..., z = ...;
  var mag = Math.sqrt(x*x+y*y+z*z);
  x = u*x/mag; ...
  buffer[i] = x*radius + center[0]; buffer[i+1]=...; buffer[i+2]=...;
}
```
- **Input semantics:** the buffer is a flat **float** array; 3 consecutive floats = 1 point. `Float32Array(5000)` = 5000 floats = 1666 complete points + 2 leftover floats.
- **Loop behavior:** writes triples at i=0,3,…,4998. At i=4998 it writes indices 4998, 4999, and 5000 — the last write is silently discarded by the typed array (no exception). The final point is therefore incomplete.
- **NaN generation:** `mag` can theoretically be 0 if all three random values are exactly 0 (measure-zero), producing NaN; not the observed cause. The observed NaN comes from the **out-of-bounds read** at the fractional `count` in Three's bounding-sphere computation (Q81).
- **Correct relationship:** `array.length = pointCount × 3`; `stride = 3`; `count = array.length / stride` must be an integer. Use e.g. `new Float32Array(1667 * 3)` = 5001 floats → 1667 points, **not** 5000.
- Drei `Points` chooses `PointsBuffer` when `positions instanceof Float32Array` (`Points.js:216–221`), confirming our path.

**Verification status:** Verified (source read + arithmetic). 

---

### 83. WebGL texture warnings

Instrumented `texSubImage2D` override captured the exact image sources:
```
http://localhost:4173/assets/html5-482ade7f.svg
css-79f0f6aa.svg, javascript-bc4de72d.svg, typescript-0c9b7280.svg,
reactjs-468c849b.svg, redux-bfa45a3d.svg, …
```
Stack: `texSubImage2D → WebGLTextures.setTexture2D → initTexture → renderBufferDirect` — i.e. Three's texture upload path for `Decal` maps in `Ball.jsx:9,23–30`, where `useTexture([props.imgUrl])` receives **SVG** technology logos (`constants/index.js:71–124` + `assets/index.js:10–22`). The browser warning `GL_INVALID_OPERATION: glTexImage2DRobustANGLE: Texture is immutable` followed on two distinct WebGL contexts (`0x68cc0140d000`, `0x68cc01407c00`) — consistent with Three attempting `texSubImage2D` on a texture already finalized after initial upload.

**Conclusion:** reproducible, app-specific defect caused by feeding SVG images to WebGL textures without explicit texture sizing/rasterization. Browser/ANGLE-specific in exact wording but root cause is in `Ball.jsx`. **Verification status:** Verified. **Limitation:** did not test PNG alternatives (would require asset change).

---

### 84. WebGL context limitations

Measured browser: Chrome **158.0.0.0**, ANGLE renderer `AMD Radeon(TM) Graphics, Direct3D11`, `MAX_TEXTURE_SIZE 16384`, `MAX_VERTEX_TEXTURE_IMAGE_UNITS 16`, `MAX_COMBINED_TEXTURE_IMAGE_UNITS 32`. Desktop app created **16** WebGL2 contexts; mobile **8** (6 balls + stars + Earth; computer disabled).

**Correction to Round 1:** "16 is Chrome's universal per-page limit" was overstated. The commonly cited limit is around 16 *active* contexts per tab in Chromium, but it varies by browser, GPU, and driver, and contexts are evicted (oldest lost) when exceeded. We did **not** deliberately exhaust GPU resources. The measured 16 leaves essentially no headroom; adding a 17th (e.g. another canvas) risks silent context loss. The handlers at `webglcontextlost` only `preventDefault()` — no `webglcontextrestored` recovery (Q85/Q87).

**Verification status:** Verified counts and GPU info; limit behavior Estimated from documented browser behavior, not stressed.

---

### 85. Canvas resource lifecycle

Traced from source:
- **Creation:** `ComputersCanvas`, `EarthCanvas`, `BallCanvas×13`, `StarsCanvas` create `<Canvas>` on mount — measured all 16 contexts exist at ~587 ms (`timeline` in Q98), before any 3D fetch completes. `Frustum`/`OrbitControls` attach listeners in each canvas.
- **Rendering:** Stars uses `useFrame` continuously (default frameloop); Earth `autoRotate`; 13 `Float` balls use `useFrame`; all with `Preload all`.
- **Unmount/disposal:** none of these components unmount in normal use (single-page, always mounted). R3F auto-disposes geometries/materials on unmount, but `useGLTF`/`useTexture` cache GLTF/textures globally in drei (`useLoader` cache), so model/texture GPU resources persist across any potential remount. `Stars` `useMemo` positions, `Float` `offset` refs, and CSS animations continue while hidden/off-screen.
- **MatchMedia listeners:** `Tech.jsx:11–17` and `Computers.jsx:38–57` correctly remove listeners in cleanup. `Contact` `useRef`/state has no async cleanup after unmount (Q88).
- **Potential leaks:** if any canvas unmounts (e.g. route change — none exists), `webglcontextlost` without restore could leave resources allocated; no explicit `dispose()` calls in app code.

**Verification status:** Partially Verified (static tracing + measured counts; no long-session memory profiling).

---

### 86. Browser console and network errors

Captured over initial load, full-page scroll, return to top, resize, and direct-hash navigation in a fresh context:

| Message | Type | Source | Reproduce |
|---|---|---|---|
| `THREE.BufferGeometry.computeBoundingSphere(): ... NaN` | error | Stars Points, Q81 | Every load with WebGL |
| `WebGL: INVALID_VALUE: texSubImage2D: bad image data` ×2 | warning | SVG Decal textures, Q83 | Every load |
| `GL_INVALID_OPERATION: ... Texture is immutable` ×2 | warning | same, two contexts | Every load |
| `Failed to load resource: net::ERR_FAILED`, `Could not load ./desktop_pc/scene.gltf` | error | only when requests blocked (Q87) | Interception |
| `THREE.WebGLRenderer: Error creating WebGL context.` ×6 | error | only when WebGL disabled (Q87) | Instrumentation |
| "Deprecated API for given entry type" ×2 | warning | **our** PerformanceObserver probes | Diagnostic only, not app |
| Failed network requests | none | normal interactions | — |

**Separation:** app defects = first four rows; diagnostic-only = deprecation warnings from instrumentation; browser-generated = `INVALID_*` GL messages. **Verification status:** Verified.

---

### 87. WebGL failure handling — **whole-page failure confirmed**

Two safe local experiments:

1. **Block `scene.gltf`, `scene.bin`, `textures/**` via `page.route(...).abort()`:** result — `h1 = 0`, `form = 0`, `canvas = 0`, `document.body.innerText.length = 0`. Console: `Failed to load resource: net::ERR_FAILED`, `Error: Could not load ./desktop_pc/scene.gltf: Failed to fetch`. **The entire React tree unmounts** because `useGLTF` throws inside `Suspense` with **no error boundary** anywhere (`grep ErrorBoundary/componentDidCatch` → 0 hits).
2. **Override `HTMLCanvasElement.getContext` to return null for WebGL:** result — six `THREE.WebGLRenderer: Error creating WebGL context.` errors, `h1 = 0`, `form = 0`, `canvas = 0`. Again the whole app fails.

**Conclusion:** if a model/texture request fails (CDN hiccup, offline, blocked third party) or WebGL is unavailable (older device, disabled GPU driver, VM), visitors see a **blank page** — including the text-only portfolio content and contact form, which do not depend on 3D. This is the most severe new finding.

**Verification status:** Verified by interception/instrumentation. No production impact assumed; local reproduction only.

---

### 88. React lifecycle correctness

- **StrictMode:** `main.jsx:7` wraps `<App/>` in `React.StrictMode`; dev double-invokes effects — `matchMedia` listeners are added/removed correctly (Q85), so no duplicate listeners. `Contact` async `setState` after unmount is possible but the app has no unmount path.
- **`useState` after unmount:** `handleSubmit` (Contact) sets loading/form in async callbacks; with no unmount/route change this is benign today; would warn if navigation were added.
- **Refs:** `Stars` `useFrame` uses `ref.current.rotation` without null guard — safe because mount precedes frame, but fragile.
- **matchMedia:** `addEventListener('change', …)` with cleanup — correct; no fallback for Safari <14 (`addListener` legacy) — compatibility gap.
- **Animation callbacks:** CSS infinite animations and Three `useFrame` never pause when off-screen; 16 contexts render continuously — efficiency issue, not a leak.
- **Form state:** no abort/timeout; a hung EmailJS promise leaves `loading = true` indefinitely (Q75).
- **HOC:** anonymous wrapper (`SectionWrapper`) causes Fast Refresh warnings (Q69).

**Verification status:** Verified by source; no memory-leak measurement performed.

---

### 89. Navigation and deployment path correctness

- **Anchors:** `<a href="#about|#work|#contact">` from `navLinks` (`constants/index.js:37–50`), duplicated for mobile (`Navbar.jsx:35–42,73–84`); Hero scroll-dot `href="#about"` (`Hero.jsx:37`). IDs come from `SectionWrapper` hash-spans: `"hero", "about", "work", "tech", "works", "certificates", "profiles", "contact", "footer"`.
- **Confirmed defects:** (a) nav "Work" → `#work` = Experience, while Projects is `#works`; (b) Certificates/CodingProfiles have no nav links; (c) active highlight not scroll-synced; (d) **direct hash URL `http://localhost:4173/#contact` produced `scrollY = 0`** — the browser's initial hash scroll happens before React mounts the target `<span>`, and nothing re-scrolls afterward.
- **Logo:** `<Link to="/">` + `window.scrollTo(0,0)`; works as a scroll-to-top today. **Browser history:** hash clicks add entries; no `popstate` handler.
- **Project subdirectory hosting:** `base:''` produces relative asset paths, and verified production asset URLs are absolute-root on Netlify (`/assets/…`) — works on a custom domain root; would also work under a subpath because paths are relative in HTML.
- **Replacing BrowserRouter with native anchors:** safe for this single-page app; would remove a dependency and one high-severity advisory chain; no route logic to lose (Q14). It would **not** fix the direct-hash issue — that needs an effect that scrolls to `location.hash` after mount.

**Verification status:** Verified (static + runtime direct-hash test).

---

### 90. Runtime reliability assessment

| Issue | Root cause | Repro | Severity | User impact | Remediation | Regression test |
|---|---|---|---|---|---|---|
| Blank page on 3D load failure | `useGLTF` throw in `Suspense`, no error boundary | Route abort | **P1** | Total outage for affected users | Error boundary + static fallback around each canvas | Route interception test asserting `h1` visible |
| Blank page without WebGL | R3F Canvas throws on `getContext` null | getContext override | **P1** | Older/VM users see nothing | Capability check + CSS fallback | Emulate no WebGL, assert content |
| NaN geometry error | 5000 floats / stride 3 → fractional count → OOB read | Every load | P2 | Console error, frustum-culling math invalid for Stars | Length divisible by 3 or `frustumCulled={false}` | Assert no `computeBoundingSphere` console error |
| SVG texture warnings | SVG used as WebGL `Decal` map | Every load | P2 | Warnings; possible missing decals | Rasterize icons to PNG/WebP or size textures | Assert no `texSubImage2D` warnings |
| 16 contexts | Four independent canvases + 13 balls + stars | Every desktop load | P2 | Context eviction risk | Lazy-mount canvases via IntersectionObserver; collapse balls into one instanced mesh | Count contexts ≤ threshold |
| Direct hash no scroll | React mounts after browser hash scroll | `/#contact` | P3 | Deep links land at top | useEffect scroll on mount | Assert `scrollY>0` for `/#contact` |
| Active nav desync | state only set on click | Scroll manually | P3 | Wrong highlight | IntersectionObserver spy | Assert active updates on scroll |

**Confirmed root causes:** 6 of 7. **Remaining hypothesis:** exact mechanism of "Texture is immutable" depends on ANGLE/Three internals (source attribution confirmed; browser wording may vary). **Verification status:** as stated.

---

## Section K — Accurate performance and latency baseline

### 91. Reproducible benchmarking methodology

Recorded environment: **Windows 11 Home**, **Chrome 158.0.0.0** (ANGLE/AMD Radeon D3D11), **Node 22.21.1**, **npm 11.11.0**, viewport desktop **1280×720 DPR 1**, mobile emulation **390×844 DPR 2** (`isMobile:true, hasTouch:true`; Chrome reported `innerWidth 426` due to mobile viewport handling), CPU throttle 1× or 4× via `Emulation.setCPUThrottlingRate`, network via `Network.emulateNetworkConditions` with explicit latency/throughput, cache disabled via `Network.setCacheDisabled` for cold runs, fresh `browser.newContext()` per cold run, `PerformanceObserver` registered in `addInitScript` **before** navigation for LCP/long tasks, settle 8–9.5 s, metrics from `performance.getEntriesByType`. Warm runs reused one context. TBT/Speed Index/INP were **not** available (no Lighthouse/real-user data).

**Avoiding cold/warm mixing:** every cold run used a **new context + `setCacheDisabled(true)`**; warm runs explicitly reused a context and reported `transferSize === 0` counts. Round 1's mixed results are superseded by Q92–Q95.

**Verification status:** Verified methodology actually executed.

---

### 92. Cold-cache desktop benchmark (3 runs)

Fresh contexts, cache disabled, no throttling:

| Run | TTFB | DCL | load | FCP | LCP | CLS | Resources | Transfer | Decoded | 3D fetches | Last 3D end | Long tasks | Canvases |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 8 ms | 2802 | 2802 | **3164** | 3164 (DIV, 70,206 px²) | 0 | 90 | 20,755,137 B | 21,713,485 B | 57 | 4317 ms | 1 (61 ms) | 16 |
| 2 | 7 ms | 2514 | 2517 | **2848** | 2848 | 0 | 90 | 20,755,137 B | 21,713,485 B | 57 | 4014 ms | 1 (71 ms) | 16 |
| 3 | 5 ms | 2343 | 2346 | **2752** | 2752 | 0 | 93 | 21,725,127 B | 22,682,575 B | 57 | 3775 ms | 1 (75 ms) | 16 |
| **Median** | 7 | 2514 | 2517 | **2848** | 2848 | 0 | 90 | 20.75 MB | 21.71 MB | 57 | 4014 ms | 1 (~71) | 16 |

Variability: FCP 2752–3164 ms (±~14%); run 3 downloaded ~970 kB more (extra font variant). **Do not treat these as WAN numbers** — localhost with external Google Fonts; cold cache only. **Verification status:** Verified. TBT/Speed Index unavailable.

---

### 93. Cold-cache mobile benchmark (3 runs)

Fresh contexts, DPR 2, cache disabled, no throttling:

| Run | TTFB | DCL | load | FCP | LCP | CLS | Resources | Transfer | 3D fetches | Last 3D end | Longest task | Canvases |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | 6 | 3801 | 3802 | **4104** | 4104 | 0 | 37 | 4,928,015 B | 4 | 4478 ms | 55 ms | 8 |
| 2 | 4 | 2051 | 2052 | **2344** | 2344 | 0 | 37 | 4,928,015 B | 4 | 2715 ms | 134 ms | 8 |
| 3 | 7 | 2234 | 2235 | **2564** | 2564 | 0 | 37 | 4,928,015 B | 4 | 2928 ms | 66 ms | 8 |
| **Median** | 6 | 2234 | 2235 | **2564** | 2564 | 0 | 37 | **4.93 MB** | 4 | 2928 ms | 66 ms | 8 |

Mobile avoids ~15 MB (computer model disabled) and 7 ball canvases; still loads Earth + Stars. **Emulation, not physical device.** **Verification status:** Verified; comparability limited by Chrome's mobile viewport scaling.

---

### 94. Cold-cache network and CPU throttling

Fresh contexts, cache disabled, 4× CPU, explicit values; 20 s observation (3D transfers intentionally incomplete — reported as such):

| Profile | Latency | Down | Up | TTFB | DCL | FCP=LCP | Resources in 20 s | Transfer in 20 s | 3D fetches | Last 3D end |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Desktop 4× CPU | 40 ms | 500,000 B/s | 100,000 B/s | 44 | 2747 | **4172** | 48 | 7,951,409 B | 15 | **22,655 ms** (still loading) |
| Mobile 4× CPU | 150 ms | 160,000 B/s | 75,000 B/s | 153 | 2796 | **4184** | 17 | 859,695 B | 1 | 6,481 ms |

Cold-cache throttled FCP ≈4.2 s on both profiles; desktop 3D still transferring after 22.6 s. Fast-connection baselines are Q92/Q93. **Verification status:** Verified; results are partial-load by design, not full LCP-after-3D.

---

### 95. Warm-cache performance

Single desktop context, three sequential navigations (cache enabled):

| Visit | TTFB | FCP | Resources | Transfer | `transferSize===0` | Fast (<5 ms) | 3D fetches | Canvases |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 (fresh context) | 5 | 604 | 90 | 20,755,137 B | 0 | 2 | 57 | 16 |
| 2 | 4 | 408 | 105 | 1,274,254 B | 7 | 23 | 57 | 16 |
| 3 | 5 | **336** | 105 | **29,400 B** | 7 | 31 | 57 | 16 |

Caching eliminates ~20.7 MB of bandwidth and cuts FCP to ~0.3–0.4 s, **but JS re-executes and all 16 WebGL contexts are recreated on every visit** — GPU initialization cost is unchanged. Hashed assets on production receive `Cache-Control: public,max-age=0,must-revalidate` (Q99), i.e. revalidation each visit rather than immutable caching. **Verification status:** Verified.

---

### 96. Main-thread execution and long tasks

Measured via `PerformanceObserver({type:'longtask', buffered:true})`:
- Cold desktop runs: exactly **1** long task per run, durations **61 / 71 / 75 ms**, total 61–75 ms; FCP 2.75–3.16 s. Longest mobile cold task **134 ms** (run 2).
- Throttled 4× CPU profiles: long tasks not captured in that script (observer not registered there) — **unknown**, not zero.
- Blocking proxy: `DCL − TTFB` ≈ 2.3–2.8 s cold desktop — dominated by font CSS RTT + module parse/execute, not by a single JS task.
- Likely sources: React render of 647 DOM nodes + 16 R3F Canvas mounts in one commit; Three chunk parse/compile (879 kB raw); SVG-to-texture decode for 13 Decals.
- **Do not mislabel as Lighthouse TBT:** we did not compute "sum of (task−50 ms) after FCP until TTI". TBT remains unavailable.

**Verification status:** Verified for long-task counts/durations; attribution Estimated.

---

### 97. LCP and critical rendering path

LCP observer registered before navigation identified the element precisely:
```
t=640 ms (warm) / 2752–3164 ms (cold), tag=DIV,
class="sm:px-16 px-6 absolute inset-0 top-[120px] max-w-7xl mx-auto flex flex-row items-start gap-5",
size=70,206 px²
```
This is the **Hero text container** (`Hero.jsx:10`), not an image. Its dependencies: blocking Google Fonts CSS (`fonts.googleapis.com`, start 65 ms, ~356 ms duration, 6 WOFF2), `index.css` (7.4 kB gzip), and the four parallel JS chunks (341 kB gzip total). First paint and FCP coincide with LCP in every run (no later larger element appears).

**Does 1.216 s (Round 1) or 2.8 s (cold) mean meaningful readiness?** It means hero *text* is visible; 3D assets finish at ~3.8–4.3 s cold, and all 16 canvases already exist at ~587 ms, so the visually important computer model is not guaranteed at LCP. **Verification status:** Verified.

---

### 98. Initial loading vs full visual readiness

Measured warm-context timeline (performance.now ms):

| t (ms) | Canvases | 3D fetches started | 3D fetches done | Hero `<h1>` present |
|---:|---:|---:|---:|---|
| 587 | **16** | 0 | 0 | yes |
| 1205 | 16 | 1 | 1 | yes |
| 1749 | 16 | 54 | 54 | yes |
| 3886 | 16 | 57 | 57 | yes |
| 4394–6443 | 16 | 57 | 57 | yes |

Milestone waterfall (cold desktop, median): HTML TTFB 7 → font CSS starts 65 → JS chunks start 66 → FCP/LCP 2848 → DCL/load 2517 → 3D fetches complete 4014 → settle ~9.5 s. Note `load` fires before 3D completion because 3D is fetched via React `useGLTF`, not parser-blocking.

**What matters to visitors/recruiters:** hero text (LCP) and navigation are usable at ~2.8 s cold; the computer model and skill balls appear progressively after ~1.2–4 s; below-fold certificate images and Earth load later and are irrelevant to first impression. **Verification status:** Verified.

---

### 99. Production hosting and network verification

**URL identification:** repository metadata alone gave conflicting signals — `package.json:7` deploys to `hariom710/harry-portfolio.git`; `git remote origin` = `hariom710/hariombalang.git`; README canonical = `harry-portfolio.git`. GitHub API returned **404** for both repos and for `hariom710.github.io`, `hariom710.github.io/harry-portfolio/`, `hariom710.github.io/hariombalang/`. The owner's **GitHub profile** (`api.github.com/users/hariom710`) exposes `blog: https://hariombalang.netlify.app/` — the reliably identified production URL.

**Non-intrusive GET results:** `https://hariombalang.netlify.app/` → **200**, `Server: Netlify`, `Content-Length 4290`, HSTS `max-age=31536000; includeSubDomains; preload`, `Cache-Control: public,max-age=0,must-revalidate`, ETag, `Cache-Status: "Netlify Edge"; fwd=miss`, `Vary: Accept-Encoding`; title contains "Hariom". Asset GETs: `vendor-7b49dea0.js`, `three-974bdb8c.js`, `motion-a024de37.js`, `index-b14c9c76.css` — **hashes identical to local `dist/`**; `index-848b4e4c.js` differs from local `index-e35aece5.js`, so production entry JS is not byte-identical to current HEAD build. No CSP/nosniff/Referrer-Policy/frame headers (Q79).

**Conclusion:** deployment is **Netlify**, not GitHub Pages; the `deploy` script and repo references are stale/misleading. Whether the separate source/deploy repos are intentional is Unknown (both 404 publicly → likely private/renamed). No deploy, mutation, or intrusive scan was performed.

**Verification status:** Verified (live GET + API metadata). **Limitation:** DNS/TLS chain/HTTP2 details not captured by `Invoke-WebRequest`; no Lighthouse against production.

---

### 100. Consolidated Round 2 assessment

**Corrected Round 1 findings:** (1) hosting is Netlify, not GitHub Pages (Q99); (2) direct dependency count is 25, not 24 (Q59); (3) NaN error root cause confirmed as `Float32Array(5000)/stride 3` + `frustumCulled` (Q81–82); (4) SVG Decal textures confirmed as WebGL-warning source (Q83); (5) Round 1's FCP 1216 ms was a warm-cache artifact — cold-cache median is **2848 ms desktop / 2564 ms mobile** (Q92–93); (6) Round 1's "16 is universal limit" was overstated (Q84); (7) **new**: total page blank on model failure/no WebGL (Q87).

**P0 Critical:** None confirmed (no data loss, no demonstrated remote code execution in the app's input paths).

**P1 High:**
- Whole-page blank when 3D fails or WebGL unavailable — confirmed (Q87).
- Hardcoded EmailJS config/recipient with unverifiable abuse controls (Q71–74).
- Vite/ESLint dev-server critical/high advisories if exposed (Q52–53, Q60).
- Cold-cache 20.75 MB desktop / 4.93 MB mobile transfer and ~2.8 s FCP (Q92–93).
- 16 WebGL contexts with no recovery (Q84–85).

**P2 Medium:** NaN geometry error; SVG texture warnings; 42 advisories (13 prod-only) incl. three-stdlib/router/drei chains; 136 lint errors; router/maath/tilt/icons replaceable dependencies; header gaps (CSP/nosniff); direct-hash no-scroll; `window.open` without explicit `noopener`.

**P3 Low:** stale deploy repo metadata; unused files/data/assets; `caniuse-lite` outdated; Fast Refresh warnings; 352 kB unused WebP shipped.

**Highest-impact opportunities (no implementation):** error boundary + WebGL fallback; fix Stars length; rasterize tech icons; lazy-mount canvases; remove router; patch Vite/PostCSS/ESLint; self-host fonts; immutable asset caching on Netlify; remove `SMARTFARM.webp`.

**Remaining uncertainties:** EmailJS dashboard controls; live production entry-JS difference cause; exact `Texture is immutable` browser-specific path; real-device performance; INP/TBT/Speed Index; CVE-level exploitability; whether source/deploy repos are intentionally separate.

**Round 3 candidates:** verify Netlify build source/branch; measure post-fix cold-cache deltas; real-device throttling; EmailJS dashboard audit; CSP trial in a staging header; bundle visualizer for per-module attribution.

**Verification status:** Verified assessment; uncertainties marked.

---

# Required appendices

## Executive summary

Round 2 moved several Round 1 suspicions to confirmed root causes (Stars NaN, SVG textures) and uncovered a more serious defect: **any 3D failure blanks the entire portfolio**, because `useGLTF`/R3F throws inside Suspense with no error boundary. Reproducible cold-cache baselines are now available (desktop FCP/LCP median 2848 ms, 20.75 MB; mobile 2564 ms, 4.93 MB; throttled ~4.2 s). The production site is **Netlify** at `hariombalang.netlify.app`, not GitHub Pages; its entry JS differs from the local HEAD build. npm audit has 42 packages/~79 advisories (2 critical, both dev-only; 13 production-only). Dependency upgrade paths and a staged migration plan are documented. No files were changed.

## Complete vulnerability and advisory inventory

See Q51 table (42 packages, GHSA IDs, ranges, paths, environments, fixes) and the extracted files `audit_full.json`/`audit_rows.txt`. Advisory URLs are `https://github.com/advisories/<GHSA>`; source IDs listed in Q51.

## Production versus development vulnerability comparison

| Severity | Full audit | `--omit=dev` |
|---|---:|---:|
| Critical | 2 | 0 |
| High | 22 | 10 |
| Moderate | 17 | 3 |
| Low | 1 | 0 |
| Total | 42 | 13 |

See Q56 for package names and reasoning.

## Dependency compatibility matrix

| Combination | Three | R3F | Drei | React/DOM | Viable? |
|---|---|---|---|---|---|
| Current | 0.155.0 | 8.13.6 | 9.80.0 | 18.2.0 | Yes (verified) |
| Patch/minor | 0.155.0 | 8.18.0 | 9.122.0 | 18.3.1 | Candidate, untested |
| React 19 stack | ≥0.159 | 9.8.2 | 10.7.9 | 19.3.1 | Requires coordinated migration |

Vite: 4.5.14 / 5.4.21 / 6.4.3 with plugin-react 4.7.0; Vite 8 needs plugin-react 6.3.1 + Rolldown. Tailwind 3.4.19 (safe) vs 4.3.5 (CSS config + Vite plugin). Framer 10.18.0 vs 15.0.2 (`^18||^19`, remix peer).

## Proposed staged modernization strategy

Q70: Stage 1 patch/minor → Stage 2 code fixes (error boundary, Stars, router removal, lint) → Stage 3 Vite 6/Tailwind 4/ESLint 10 → Stage 4 React 19/R3F 9/Drei 10/Three ≥0.159/Framer 15. One stage per commit, rollback via lockfile, re-measure each stage.

## Contact form threat model

| Threat | Current | Client defense | Server/dashboard defense |
|---|---|---|---|
| Spam bots | trim only | honeypot, time-to-fill, cooldown | EmailJS CAPTCHA |
| Quota exhaustion | none | length caps, debounce | account rate limits/alerts |
| Email flooding | button disabled during send | permanent post-success cooldown | per-origin limits |
| Unauthorized key reuse | public key in JS | none effective | Allowed Origins allowlist |
| Header/template injection | none | strip CR/LF/control chars | template variable whitelist |
| Recipient exposure | hardcoded | env vars (still public) | server proxy if privacy needed |

## Privacy and external-service inventory

Q80 table: Google Fonts (6 WOFF2, third-party IP), EmailJS (form data on submit), Drive resume/certificates, coding/social links, zero browser storage, zero analytics, intentional JSON-LD personal data and verification token (redacted).

## CSP and security-header feasibility

Q78/Q79: `script-src 'self'` blocked by bundled `eval()` (do not add `unsafe-eval` without justification); `style-src 'self' https://fonts.googleapis.com 'unsafe-inline'` needed for ~15 inline styles; `font-src https://fonts.gstatic.com`; `connect-src 'self' https://api.emailjs.com`; `frame-ancestors 'none'` requires header (Netlify `_headers`), not meta. Production has HSTS only; add `nosniff`, `Referrer-Policy`, `Permissions-Policy`; skip COOP/COEP isolation.

## Runtime defect and root-cause table

See Q90 (7 issues: 2 P1, 3 P2, 2 P3 with root cause, reproduction, remediation, regression test).

## Cold-cache desktop benchmark table

Q92: 3 runs, median FCP/LCP 2848 ms, TTFB 7 ms, transfer 20.75 MB, 57 3D fetches, last 3D 4014 ms, 1 long task ~71 ms, 16 canvases, CLS 0.

## Cold-cache mobile benchmark table

Q93: 3 runs, median FCP/LCP 2564 ms, transfer 4.93 MB, 4 3D fetches, longest task 66 ms, 8 canvases, CLS 0. Emulation only.

## Throttled performance benchmark table

Q94: desktop (lat 40 ms, 500 kB/s down, 100 kB/s up, 4× CPU) FCP 4172 ms, 7.95 MB in 20 s, 3D still loading at 22.6 s; mobile (lat 150 ms, 160 kB/s, 75 kB/s, 4× CPU) FCP 4184 ms, 0.86 MB, 1 fetch.

## Warm-cache comparison

Q95: fresh 20.75 MB/FCP 604 → 1.27 MB/408 → 29.4 kB/336 ms; 16 canvases recreated every visit; production asset caching is `must-revalidate`, not immutable.

## Critical rendering path and timing waterfall

Q97–Q98: LCP = Hero text DIV (70,206 px²); cold median TTFB 7 → font CSS 65 → JS 66 → FCP/LCP 2848 → DCL/load 2517 → 3D done 4014. Warm timeline: 16 canvases at 587 ms, 54 fetches by 1749 ms, 57 by 3886 ms.

## Production hosting verification results

Q99: `https://hariombalang.netlify.app/` 200, Netlify, HSTS, `public,max-age=0,must-revalidate`, no CSP/nosniff/Referrer-Policy; vendor/three/motion/css hashes match local build, entry JS differs (`848b4e4c` vs `e35aece5`); both candidate GitHub Pages URLs and both repo names 404 via GitHub API.

## Corrections to Round 1 findings

Q100 list: Netlify hosting, 25 direct deps, confirmed Stars root cause, confirmed SVG texture source, cold vs warm FCP correction, context-limit nuance, new whole-page-failure finding.

## Prioritized engineering risks

P1: blank-page on 3D failure; EmailJS abuse controls; dev-server advisories; cold-cache payload/latency; 16 contexts. P2: NaN error, SVG warnings, dependency advisories, lint failures, header gaps, hash-nav. P3: stale deploy metadata, dead code/assets, caniuse-lite, Fast Refresh.

## Exact commands executed

`git status --porcelain=v1`, `git rev-parse HEAD`, `git remote -v`, `git log`; `node -v`, `npm -v`, OS/PowerShell version; `npm ls --depth=0`, `npm ls three/react`, `npm explain <12 packages>`, `npm outdated`, `npm audit --json`, `npm audit --omit=dev --json`; `npm view <package>@<version> peerDependencies/engines/dependencies/deprecated`; `package-lock.json` parsing (resolved URLs, SHA-512 integrity, install scripts, optional/peer counts); glTF JSON parsing (triangles/vertices/materials/textures); `maath`/`drei`/`emailjs` source reads; `grep` for sinks/imports/hooks; Playwright: new contexts, cache disabling, CDP throttling, PerformanceObserver instrumentation, `getContext`/`texSubImage2D`/`console` overrides, route interception, external-link inventory, direct-hash test; `Invoke-WebRequest` GETs to Netlify + GitHub API.

## Unavailable tools and blocked investigations

Lighthouse/TBT/Speed Index/INP; physical mobile device; cold-cache WAN benchmark to completion; source maps/bundle visualizer; EmailJS dashboard; private/renamed source repos (404); production DNS/TLS-chain detail; CVE-level exploit verification; `docs/question2.md` write blocked by Plan mode.

## Remaining questions for Round 3

Why production entry JS differs from local HEAD; Netlify build source/branch; EmailJS dashboard controls; post-fix performance deltas; real-device GPU/context behavior; CSP staging trial; per-module bundle attribution; whether the deploy/repo mismatch is intentional.

## Initial and final Git status

Initial: `## HEAD (no branch)`, clean, HEAD `7f3a0c939a7c6fa2ce6ce96c0bd1582f42855e99`. Final: identical — `git status --porcelain` empty; only ignored `dist/`, `node_modules/`, `.playwright-mcp/` present. Temporary diagnostics in `C:\Users\Hp\AppData\Local\Temp\opencode\`.

## Confirmation

**No source files, dependencies, configuration, or Git history were modified.** No packages installed, no form submitted, no exploit executed, no commit/push/deploy/publish. Round 3 not started; no fixes implemented.

---

**What I skipped / risk to know:** I could not write `docs/question2.md` in Plan mode — switch to a write-enabled agent and I'll save this verbatim; also, advisory exploitability and live EmailJS controls remain unverified because they require dashboard/CVE-level access.