const fs=require('fs'),path=require('path');
const dir=path.join('docs','Reports','Phase_09D_Evidence');
function med(a){const s=[...a].filter(x=>x!=null).sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0;}
const a=JSON.parse(fs.readFileSync(path.join(dir,'measure-baseline.json'),'utf8'));
const b=JSON.parse(fs.readFileSync(path.join(dir,'measure-candidate.json'),'utf8'));
const rows=[];
for(const cfg of Object.keys(a.configs)){
  const ma=a.configs[cfg].median,mb=b.configs[cfg].median;
  rows.push({config:cfg,fcp:Math.round(ma.fcp)+' -> '+Math.round(mb.fcp),tbt:Math.round(ma.tbt)+' -> '+Math.round(mb.tbt),reqs:ma.requests+' -> '+mb.requests,transferKB:Math.round(ma.totalTransfer/1024)+' -> '+Math.round(mb.totalTransfer/1024)});
}
console.table(rows);
console.log('\nFCP ranges (3 runs):');
for(const cfg of Object.keys(a.configs)){
  const ra=a.configs[cfg].runs.map(r=>Math.round(r.fcp)).sort((x,y)=>x-y);
  const rb=b.configs[cfg].runs.map(r=>Math.round(r.fcp)).sort((x,y)=>x-y);
  console.log(cfg+': base '+ra[0]+'..'+ra[2]+' | cand '+rb[0]+'..'+rb[2]);
}
