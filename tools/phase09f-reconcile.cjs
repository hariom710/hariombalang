/* Reconcile cumulative Phase 09 resource accounting from saved evidence. */
const fs = require('fs');
const p = 'docs/Reports/';
function med(a){const s=[...a].filter(x=>x!=null).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0;}
const report = {};
for (const [label, file] of [
  ['09A_baseline','Phase_09A_Evidence/benchmark-data.json'],
  ['09B_baseline','Phase_09B_Evidence/measure-baseline.json'],
  ['09B_emailjs','Phase_09B_Evidence/measure-candidate_emailjs_defer.json'],
  ['09C_baseline','Phase_09C_Evidence/measure-baseline.json'],
  ['09C_candidate','Phase_09C_Evidence/measure-candidate.json'],
  ['09D_baseline','Phase_09D_Evidence/measure-baseline.json'],
  ['09D_candidate','Phase_09D_Evidence/measure-candidate.json'],
]) {
  try {
    const d = JSON.parse(fs.readFileSync(p + file, 'utf8'));
    const cfg = d.configs || d;
    const dc = cfg.desktop_cold ? cfg.desktop_cold.median : null;
    const mc = cfg.mobile_cold ? cfg.mobile_cold.median : null;
    report[label] = {
      desktopCold: dc ? {fcp:Math.round(dc.fcp),reqs:dc.requests,transferKB:Math.round(dc.totalTransfer/1024)} : null,
      mobileCold: mc ? {fcp:Math.round(mc.fcp),reqs:mc.requests,transferKB:Math.round(mc.totalTransfer/1024)} : null,
    };
  } catch (e) { report[label] = 'ERR ' + e.message; }
}
console.table(report);
