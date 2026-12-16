# Deployment Master Specification

Version 1.0 | 2026-12-15 | Planning baseline `a7af6ffc2f3fb9d994074609d1bad42278a11597`

## Authority and evidence

Repository: `hariom710/hariombalang`, branch `main`; former production URL `https://hariombalang.netlify.app/` intentionally deleted under OD-11; no current production URL established. Read root `AGENTS.md` v1.4 and `FRONTEND_MASTER_SPECIFICATION.md`. Latest explicit owner instructions prevail over historical recommendations. Source: supplied frontend specification v1.0 and Phase 00 discovery report; their VERIFIED labels mean reported verification by OpenCode, not independent execution here. Revalidate against current checkout. All new methods and targets are proposals unless explicitly approved.

Preserve every existing animation, feature, original asset and file; no deletion, static 3D substitution, new mobile restrictions, quality reduction or light/theme switching. Reduced motion only on explicit visitor preference. No production deployment or deployment-triggering push without approval. Record before/after evidence, failures and rollback.

## Baseline and blocker

Former production URL: https://hariombalang.netlify.app/ (intentionally deleted under OD-11; "Site not found" is expected, not a regression). Current production URL: **not established**. Deployment status: **not deployed**, based on owner confirmation. GitHub `main` synchronization is authorized under OD-10; no release, hosting change or deployment is authorized. Phase 00 reports a stale deploy script targeting another repository; do not execute it.

## Read-only discovery

Git remote, branch and fast-forward state must be verified before authorized pushes. Do not recreate or configure the deleted Netlify site or invent a replacement host. If future production hosting is explicitly authorized by the owner, then inspect build settings, deploy hooks and environment configuration under that decision. The deleted former site is not a push blocker.

## CI design (proposed)

Install from lockfile, run lint, unit/component tests, browser regression, production build, audit and relevant performance checks. Upload failure artifacts without secrets. Use least privilege and no production deploy job by default. Preview deployment requires separate authorization where it changes external state.

## Release checklist

Phase 04C prepared a hosting-independent security-header specification and locally enforced CSP evidence at `docs/Reports/Phase_04C_Evidence/security-headers-spec.md`; these are requirements for the future host, not active production configuration. Require Phase 19 evidence, exact commit, approved build artifact, confirmed production configuration, backup/previous deploy reference, rollback procedure and explicit owner approval. Verify URL, sections, animation behavior, responsive layout, metadata, headers, network and console after release. Contact smoke test must not send real mail unless authorized.

## Rollback

Identify previous successful Netlify deploy and verify authorized restoration procedure before release. On critical regression, stop rollout, report evidence and request approval for production rollback unless already explicitly authorized. Preserve Git history and unrelated changes. Record deploy ID, commit, timestamp and outcome.

## Git authorization (OD-10)

Reviewed commits and normal fast-forward pushes to GitHub `main` are authorized at the end of verified implementation phases. Verify origin, branch and fast-forward relationship. The former Netlify site is deleted, so its unavailability does not block ordinary pushes. If new evidence establishes an active production deployment on `main`, follow the owner's current deployment authorization before pushing. No force push, tag, release, hosting change or production deployment is authorized.

## Status

NOT TESTED: live hosting configuration, auto-deploy behavior, CI and rollback. No deploy authorized. Phase 04D confirmed no production host, HTTPS state or canonical URL exists; future deployment must apply the Phase 04C header spec, verify HTTPS, re-run report-only and enforced CSP, check MIME types, EmailJS and animations, and assess HSTS/COOP/COEP/CORP. The stale deploy script remains untouched pending a hosting decision.
