const { execSync } = require('child_process');
for (const port of [4174, 4180]) {
  try {
    const out = execSync(`netstat -ano | findstr :${port} | findstr LISTENING`, { encoding: 'utf8' }).trim();
    console.log(`port ${port}:`, out || 'no listener');
  } catch (e) { console.log(`port ${port}: no listener`); }
}
