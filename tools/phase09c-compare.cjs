const fs=require('fs'),path=require('path');
const dir=path.join('docs','Reports','Phase_09C_Evidence');
const a=JSON.parse(fs.readFileSync(path.join(dir,'measure-baseline.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(dir,'measure-candidate.json'),'utf8'));
const rows=[];
for(const cfg of Object.keys(a.configs)){
  const m1=a.configs[cfg].median,m2=b.configs[cfg].median;
  rows.push({
    config:cfg,
    fcp:Math.round(m1.fcp)+' -> '+Math.round(m2.fcp),
    lcp:Math.round(m1.lcp)+' -> '+Math.round(m2.lcp),
    tbt:Math.round(m1.tbt)+' -> '+Math.round(m2.tbt),
    totalLong:Math.round(m1.totalLong)+' -> '+Math.round(m2.totalLong),
    reqs:m1.requests+' -> '+m2.requests,
    totalKB:Math.round(m1.totalTransfer/1024)+' -> '+Math.round(m2.totalTransfer/1024),
    planetReqs:m1.planetReqs+' -> '+m2.planetReqs,
    planetKB:Math.round((m1.planetBytes||0)/1024)+' -> '+Math.round((m2.planetBytes||0)/1024),
    desktopReqs:m1.desktopReqs+' -> '+m2.desktopReqs,
  });
}
console.table(rows);
// Ranges for FCP to show variability
console.log('\nFCP ranges (min..max of 3 runs):');
for(const cfg of Object.keys(a.configs)){
  const ra=a.configs[cfg].runs.map(r=>Math.round(r.fcp)).sort((x,y)=>x-y);
  const rb=b.configs[cfg].runs.map(r=>Math.round(r.fcp)).sort((x,y)=>x-y);
  console.log(cfg+': base '+ra[0]+'..'+ra[2]+' | cand '+rb[0]+'..'+rb[2]);
}
