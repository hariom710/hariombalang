const fs = require('fs');
const { execFileSync } = require('child_process');
for (const file of ['src/components/About.jsx', 'src/components/Certificates.jsx', 'src/components/Works.jsx']) {
  const cur = fs.readFileSync(file, 'utf8');
  const orig = execFileSync('git', ['show', 'a7af6ff:' + file], { maxBuffer: 1e7 }).toString('utf8');
  const cps = (s) => [...s].filter(c => c.charCodeAt(0) > 127).map(c => c.codePointAt(0));
  const cCur = cps(cur), cOrig = cps(orig);
  const same = JSON.stringify(cCur) === JSON.stringify(cOrig);
  console.log(file + ': non-ASCII codepoints match original a7af6ff = ' + same + ' (current ' + cCur.length + ', original ' + cOrig.length + ')');
  console.log('  current: ' + cCur.map(c => 'U+' + c.toString(16)).join(' '));
  console.log('  original:' + cOrig.map(c => 'U+' + c.toString(16)).join(' '));
}
