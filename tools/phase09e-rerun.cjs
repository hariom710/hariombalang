const { execSync } = require('child_process');
process.env.E2E_BASE_URL = 'http://localhost:4195';
process.env.VERIFY_PORT = '4195';
const args = process.argv.slice(2);
const cmd = 'npx playwright test --config=playwright.verify.config.cjs ' + args.join(' ');
execSync(cmd, { stdio: 'inherit', env: process.env });
