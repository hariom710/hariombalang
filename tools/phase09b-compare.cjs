const fs=require('fs'),path=require('path');
const dir=path.join('docs','Reports','Phase_09B_Evidence');
const a=JSON.parse(fs.readFileSync(path.join(dir,'measure-baseline.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(dir,'measure-candidate_emailjs_defer.json'),'utf8'));
console.log('Metric comparison (medians): baseline -> emailjs_defer');
const rows=[];
for(const cfg of Object.keys(a.configs)){
  const m1=a.configs[cfg].median,m2=b.configs[cfg].median;
  rows.push({config:cfg,fcp:Math.round(m1.fcp)+'->'+Math.round(m2.fcp),lcp:Math.round(m1.lcp)+'->'+Math.round(m2.lcp),jsKB:Math.round(m1.jsTransfer/1024)+'->'+Math.round(m2.jsTransfer/1024),totalKB:Math.round(m1.totalTransfer/1024)+'->'+Math.round(m2.totalTransfer/1024),reqs:m1.requests+'->'+m2.requests,tbt:Math.round(m1.tbt)+'->'+Math.round(m2.tbt)});
}
console.table(rows);
// Show per-run FCP variability for baseline to show noise
console.log('\nBaseline desktop_cold FCP runs:', a.configs.desktop_cold.runs.map(r=>Math.round(r.fcp)).join(', '));
console.log('Candidate desktop_cold FCP runs:', b.configs.desktop_cold.runs.map(r=>Math.round(r.fcp)).join(', '));
