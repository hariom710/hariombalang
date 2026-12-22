import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Phase 03 security baseline: 0 critical, 0 high, 0 production vulnerabilities;
// 7 residual dev-only moderate items (eslint@8 & obsolete gh-pages) deferred to Phase 04/13.
export const BASELINE_MAX_CRITICAL = 0
export const BASELINE_MAX_HIGH = 0
export const BASELINE_MAX_TOTAL = 7

/**
 * Evaluates npm audit counts against the Phase 03 security ceiling so CI blocks
 * any critical, high, or unexpected vulnerability regressions.
 */
export const evaluateAuditCounts = (
  vulnerabilities,
  {
    maxCritical = BASELINE_MAX_CRITICAL,
    maxHigh = BASELINE_MAX_HIGH,
    maxTotal = BASELINE_MAX_TOTAL,
  } = {},
) => {
  const counts = {
    critical: vulnerabilities?.critical ?? 0,
    high: vulnerabilities?.high ?? 0,
    moderate: vulnerabilities?.moderate ?? 0,
    low: vulnerabilities?.low ?? 0,
    total: vulnerabilities?.total ?? 0,
  }

  const regressions = []
  if (counts.critical > maxCritical) {
    regressions.push(`Critical vulnerabilities increased (${counts.critical} > ceiling ${maxCritical})`)
  }
  if (counts.high > maxHigh) {
    regressions.push(`High vulnerabilities increased (${counts.high} > ceiling ${maxHigh})`)
  }
  if (counts.total > maxTotal) {
    regressions.push(`Total vulnerabilities increased (${counts.total} > ceiling ${maxTotal})`)
  }

  return { ok: regressions.length === 0, counts, regressions }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

const runAuditJson = (command) => {
  let rawJson = ''
  try {
    rawJson = execSync(command, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  } catch (err) {
    rawJson = err.stdout || ''
    if (!rawJson.trim().startsWith('{')) {
      console.error(`Failed to execute "${command}":`, err.stderr || err.message)
      process.exit(2)
    }
  }
  return JSON.parse(rawJson)
}

if (isMain) {
  const fullReport = runAuditJson('npm audit --json')
  const prodReport = runAuditJson('npm audit --omit=dev --json')
  const evaluation = evaluateAuditCounts(fullReport?.metadata?.vulnerabilities)
  const prodEvaluation = evaluateAuditCounts(prodReport?.metadata?.vulnerabilities, {
    maxCritical: 0,
    maxHigh: 0,
    maxTotal: 0,
  })
  const { counts } = evaluation
  const prodCounts = prodEvaluation.counts

  console.log(
    `npm audit (full): total=${counts.total}, critical=${counts.critical}, high=${counts.high}, moderate=${counts.moderate}, low=${counts.low}`,
  )
  console.log(
    `npm audit (prod): total=${prodCounts.total}, critical=${prodCounts.critical}, high=${prodCounts.high}, moderate=${prodCounts.moderate}, low=${prodCounts.low}`,
  )

  if (process.env.GITHUB_STEP_SUMMARY) {
    const md = [
      '### Dependency Audit Summary (Phase 03 Gate)',
      `| Scope | Total | Critical | High | Moderate | Low |`,
      '|---|---:|---:|---:|---:|---:|',
      `| Full | ${counts.total} | ${counts.critical} | ${counts.high} | ${counts.moderate} | ${counts.low} |`,
      `| Production (\`--omit=dev\`) | ${prodCounts.total} | ${prodCounts.critical} | ${prodCounts.high} | ${prodCounts.moderate} | ${prodCounts.low} |`,
      '',
    ].join('\n')
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md)
  }

  const allRegressions = [...evaluation.regressions, ...prodEvaluation.regressions.map((r) => `Production: ${r}`)]
  if (allRegressions.length > 0) {
    console.error('Dependency audit gate FAILED:')
    for (const reason of allRegressions) {
      console.error(` - ${reason}`)
    }
    process.exit(1)
  }

  console.log('Dependency audit gate PASSED (0 production vulnerabilities; 0 critical/high overall).')
}
