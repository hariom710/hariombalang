const { execSync } = require('child_process');
process.env.E2E_BASE_URL = 'http://localhost:4190';
process.env.VERIFY_PORT = '4190';
for (let i = 1; i <= 3; i++) {
  console.log('\n--- T059 stability run ' + i + ' ---');
  try {
    execSync('npx playwright test --config=playwright.verify.config.cjs tests/e2e/animation-restoration.spec.js -g "T059" --reporter=list', { stdio: 'inherit', env: process.env });
    console.log('run ' + i + ' PASS');
  } catch (e) { console.log('run ' + i + ' FAIL'); }
}
