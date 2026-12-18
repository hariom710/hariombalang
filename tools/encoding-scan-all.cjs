const fs = require('fs');
const path = require('path');
function walk(dir, out=[]) { for (const f of fs.readdirSync(dir)) { const p=path.join(dir,f); const st=fs.statSync(p); if(st.isDirectory()) walk(p,out); else if(/\.(jsx?|css|html|json|md)$/.test(f)) out.push(p); } return out; }
// Detect the characteristic mojibake leading bytes when UTF-8 is read as Latin-1/CP1252.
const bad = [
  [/â€/g, 'dash/quote mojibake'],
  [/ðŸ/g, 'emoji mojibake'],
  [/â†/g, 'arrow mojibake'],
  [/Â©|Â®/g, 'symbol mojibake'],
  [/Ã[\x80-\xBF]/g, 'accent mojibake'],
  [/\uFFFD/g, 'replacement char'],
];
let found=0;
for (const p of walk('src').concat(['index.html'])) {
  const s=fs.readFileSync(p,'utf8');
  s.split('\n').forEach((line,i)=>{
    for(const [re,label] of bad){ re.lastIndex=0; if(re.test(line)){ console.log(p+':'+(i+1)+' ['+label+'] '+JSON.stringify(line.trim().slice(0,120))); found++; break; } }
  });
}
console.log('\nTotal suspicious lines: '+found);
