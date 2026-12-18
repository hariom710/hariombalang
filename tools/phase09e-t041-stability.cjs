const { execSync } = require('child_process');
process.env.E2E_BASE_URL = 'http://localhost:4198';
process.env.VERIFY_PORT = '4198';
for (let i = 1; i <= 3; i++) {
  console.log('\n--- T041 stability run ' + i + ' ---');
  try {
    execSync('npx playwright test --config=playwright.verify.config.cjs tests/e2e/graphics.spec.js -g "T041" --reporter=list', { stdio: 'inherit', env: process.env });
  } catch (e) { console.log('run ' + i + ' FAILED'); }
}
