const fs=require('fs'),path=require('path');
const dir=path.join('docs','Reports','Phase_09C_Evidence');
function med(a){const s=[...a].sort((x,y)=>x-y);return s.length?s[Math.floor(s.length/2)]:0;}
for(const [label,file] of [['baseline','measure-baseline.json'],['candidate','measure-candidate.json']]){
  const d=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
  console.log('\n===',label,'===');
  for(const cfg of ['desktop_cold','mobile_cold']){
    const runs=d.configs[cfg].runs;
    console.log(cfg,'planet reqs median:',med(runs.map(r=>r.planetReqs)),'planet KB median:',Math.round(med(runs.map(r=>r.planetBytes))/1024),'desktop reqs median:',med(runs.map(r=>r.desktopReqs)));
  }
}
