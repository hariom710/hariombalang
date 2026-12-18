/*
 * Phase 09E reliable production-build verification workflow.
 * 1. Builds current source (fresh dist).
 * 2. Records bundle identity.
 * 3. Starts a fresh preview on a dedicated port (default 4190), never reusing stale.
 * 4. Runs the build-identity guard; FAILS if the server serves an outdated build.
 * 5. Runs the full Playwright suite with a verification config against that server.
 *
 * Does not modify the owner's playwright.config.js. Does not terminate other servers.
 * Usage: node tools/phase09e-verify-workflow.cjs [--no-test]
 */
const { execSync, spawn } = require('child_process');
const http = require('http');
const path = require('path');

const PORT = process.env.VERIFY_PORT || '4190';
const BASE = `http://localhost:${PORT}`;
const NO_TEST = process.argv.includes('--no-test');

function run(cmd) { console.log('> ' + cmd); execSync(cmd, { stdio: 'inherit' }); }
function waitFor(url, tries = 60) {
  return new Promise((resolve, reject) => {
    let n = 0;
    const tick = () => {
      http.get(url, r => { r.resume(); if (r.statusCode === 200) resolve(); else if (++n >= tries) reject(new Error('preview HTTP ' + r.statusCode)); else setTimeout(tick, 500); }).on('error', () => {
        if (++n >= tries) reject(new Error('preview did not start')); else setTimeout(tick, 500);
      });
    };
    tick();
  });
}

(async () => {
  run('npm run build');
  // Spawn node directly on Vite's CLI to avoid Windows npx .cmd spawn issues.
  const viteCli = path.join('node_modules', 'vite', 'bin', 'vite.js');
  const child = spawn(process.execPath, [viteCli, 'preview', '--port', PORT, '--strictPort', '--host', '127.0.0.1', '--bypass-lock'], { stdio: 'ignore' });
  try {
    await waitFor(BASE);
    run(`node tools/phase09e-verify-build.cjs ${BASE}`);
    if (!NO_TEST) {
      // E2E_BASE_URL points context-owning tests (e.g. graphics.spec.js) at this
      // verified fresh preview; VERIFY_PORT drives the verify config's baseURL.
      const env = { ...process.env, E2E_BASE_URL: BASE, VERIFY_PORT: PORT };
      console.log('> E2E_BASE_URL=' + BASE + ' VERIFY_PORT=' + PORT + ' npx playwright test --config=playwright.verify.config.cjs');
      execSync(`npx playwright test --config=playwright.verify.config.cjs --reporter=list`, { stdio: 'inherit', env });
    }
    console.log('VERIFY WORKFLOW PASS: fresh build ' + BASE);
  } finally {
    child.kill('SIGTERM');
  }
})().catch(e => { console.error('VERIFY WORKFLOW FAIL: ' + e.message); process.exit(1); });
