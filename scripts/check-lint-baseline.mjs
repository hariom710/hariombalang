import { execSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Phase 04 tightened lint gate: 0 errors, 0 warnings across the codebase.
export const BASELINE_MAX_ERRORS = 0
export const BASELINE_MAX_WARNINGS = 0

/**
 * Evaluates ESLint totals against the Phase 02B baseline so CI blocks any
 * newly introduced lint regressions before Phase 04 cleans the legacy backlog.
 */
export const evaluateLintResults = (
  eslintResults,
  { maxErrors = BASELINE_MAX_ERRORS, maxWarnings = BASELINE_MAX_WARNINGS } = {},
) => {
  let errors = 0
  let warnings = 0
  const byRule = {}

  for (const fileResult of eslintResults) {
    errors += fileResult.errorCount || 0
    warnings += fileResult.warningCount || 0
    for (const msg of fileResult.messages || []) {
      const ruleId = msg.ruleId || 'syntax-or-fatal'
      byRule[ruleId] = (byRule[ruleId] || 0) + 1
    }
  }

  const regressions = []
  if (errors > maxErrors) {
    regressions.push(`ESLint errors increased (${errors} > baseline ceiling ${maxErrors})`)
  }
  if (warnings > maxWarnings) {
    regressions.push(`ESLint warnings increased (${warnings} > baseline ceiling ${maxWarnings})`)
  }

  return {
    ok: regressions.length === 0,
    errors,
    warnings,
    byRule,
    regressions,
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)

if (isMain) {
  let rawJson = ''
  try {
    rawJson = execSync('npx eslint . --ext js,jsx --format json', {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    })
  } catch (err) {
    rawJson = err.stdout || ''
    if (!rawJson.trim().startsWith('[')) {
      console.error('Failed to execute ESLint:', err.stderr || err.message)
      process.exit(2)
    }
  }

  const parsed = JSON.parse(rawJson)
  const summary = evaluateLintResults(parsed)

  console.log(
    `ESLint gate metrics: ${summary.errors} errors (ceiling ${BASELINE_MAX_ERRORS}), ${summary.warnings} warnings (ceiling ${BASELINE_MAX_WARNINGS}).`,
  )

  if (!summary.ok) {
    console.error('ESLint regression gate FAILED:')
    for (const reason of summary.regressions) {
      console.error(` - ${reason}`)
    }
    process.exit(1)
  }

  console.log('ESLint regression gate PASSED (no new lint errors or warnings introduced).')
}
