/** Runs 3 Lighthouse observations per profile against production preview. Temporary tooling only. */
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const URL = process.env.LH_URL || 'http://localhost:4205/';
const OUT = path.resolve(__dirname, '..', 'docs', 'Reports', 'lighthouse-results.json');
const TMP = 'C:\\Users\\Hp\\AppData\\Local\\Temp\\opencode';
const CATS = 'performance,accessibility,best-practices,seo';
const METRICS = ['first-contentful-paint', 'largest-contentful-paint', 'cumulative-layout-shift', 'total-blocking-time', 'speed-index'];

const median = a => {
  const s = [...a].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

const results = { url: URL, generatedAt: new Date().toISOString(), observationsPerProfile: 3, profiles: {} };

for (const profile of ['desktop', 'mobile']) {
  const runs = [];
  const flags = profile === 'mobile' ? '--preset=perf' : '--preset=desktop';
  for (let i = 1; i <= 3; i++) {
    const file = path.join(TMP, `lh-${profile}-${i}.json`);
    execFileSync('cmd.exe', ['/c', 'npx', '--yes', 'lighthouse', URL, '--output=json', `--output-path=${file}`, flags,
      `--only-categories=${CATS}`, '--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage', '--quiet'],
      { stdio: 'pipe', timeout: 180000 });
    const r = JSON.parse(fs.readFileSync(file, 'utf8'));
    runs.push({
      scores: Object.fromEntries(Object.entries(r.categories).map(([k, v]) => [k, Math.round(v.score * 100)])),
      metrics: Object.fromEntries(METRICS.map(k => [k, +(r.audits[k]?.numericValue ?? 0).toFixed(2)])),
    });
    console.log(`${profile} #${i}: perf=${runs[i-1].scores.performance} a11y=${runs[i-1].scores.accessibility} bp=${runs[i-1].scores['best-practices']} seo=${runs[i-1].scores.seo} TBT=${runs[i-1].metrics['total-blocking-time']}ms FCP=${runs[i-1].metrics['first-contentful-paint']}ms`);
  }
  results.profiles[profile] = {
    raw: runs,
    medianScores: Object.fromEntries(Object.keys(runs[0].scores).map(k => [k, median(runs.map(r => r.scores[k]))])),
    medianMetrics: Object.fromEntries(METRICS.map(k => [k, median(runs.map(r => r.metrics[k]))])),
  };
}

fs.writeFileSync(OUT, JSON.stringify(results, null, 2));
console.log('Saved:', OUT);
