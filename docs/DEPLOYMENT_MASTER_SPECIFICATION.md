# Deployment Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; owner-confirmed production URL: https://hariombalang.netlify.app/. Read root `AGENTS.md` v1.2 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## Baseline and blocker

Owner-confirmed production URL: https://hariombalang.netlify.app/ (canonical-domain decision closed under OD-09). Live reachability, Netlify project linkage, publish directory, build command, environment settings and automatic `main`-branch deployment remain **unverified technical checks**. Phase 00 reports a stale deploy script targeting another repository; do not execute it. No push, release or hosting change is authorized while the auto-deploy trigger is unverified.

## Read-only discovery

Inspect Git remote, package scripts, Netlify configuration, dashboard build settings, deploy hooks and GitHub integrations using authorized access. Record production branch, build command, publish directory, Node version, redirects, headers and environment variable names (not values). Verify whether any push, tag or workflow can publish production. If uncertain, block push; local implementation can proceed when separately authorized.

## CI design (proposed)

Install from lockfile, run lint, unit/component tests, browser regression, production build, audit and relevant performance checks. Upload failure artifacts without secrets. Use least privilege and no production deploy job by default. Preview deployment requires separate authorization where it changes external state.

## Release checklist

Require Phase 19 evidence, exact commit, approved build artifact, confirmed production configuration, backup/previous deploy reference, rollback procedure and explicit owner approval. Verify URL, sections, animation behavior, responsive layout, metadata, headers, network and console after release. Contact smoke test must not send real mail unless authorized.

## Rollback

Identify previous successful Netlify deploy and verify authorized restoration procedure before release. On critical regression, stop rollout, report evidence and request approval for production rollback unless already explicitly authorized. Preserve Git history and unrelated changes. Record deploy ID, commit, timestamp and outcome.

## Git authorization (OD-10)

Reviewed commits and normal fast-forward pushes to GitHub `main` are authorized at the end of verified implementation phases. Before pushing, verify origin, branch, fast-forward relationship and whether Netlify automatically deploys `main`. If automatic deployment would occur or cannot be ruled out, retain the local commit and stop before pushing; request owner approval. No force push, tag, release, hosting change or production deployment is authorized.

## Status

NOT TESTED: live hosting configuration, auto-deploy behavior, CI and rollback. No deploy authorized.
