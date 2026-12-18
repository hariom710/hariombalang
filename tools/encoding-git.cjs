const { execFileSync } = require('child_process');
function get(rev) {
  return execFileSync('git', ['show', rev + ':src/components/About.jsx'], { maxBuffer: 10 * 1024 * 1024 });
}
for (const rev of ['a7af6ff', '365050b', 'a90e0d5', 'eae60c6', 'dc882a9', 'HEAD']) {
  const b = get(rev);
  const s = b.toString('utf8');
  const years = [...s.matchAll(/year:\s*"([^"]*)"/g)].map(m => m[1]);
  const icons = [...s.matchAll(/icon:\s*"([^"]*)"/g)].map(m => m[1]);
  console.log('\n' + rev + ' (bytes=' + b.length + ')');
  years.forEach(v => console.log('  year: ' + JSON.stringify(v) + ' cp=' + [...v].map(c => c.codePointAt(0).toString(16)).join(',')));
  icons.slice(0, 3).forEach(v => console.log('  icon: ' + JSON.stringify(v) + ' cp=' + [...v].map(c => c.codePointAt(0).toString(16)).join(',')));
}
