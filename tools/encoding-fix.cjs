/*
 * Targeted mojibake repair — no global encoding conversion.
 * Each exact mojibake sequence (UTF-8 bytes misread as Windows-1252) is replaced
 * with the verified original character from commit a7af6ff.
 */
const fs = require('fs');

// mojibake -> verified original (from a7af6ff / original source)
const fixes = [
  ['â€“', '–'],   // E2 80 93 -> en dash
  ['â€”', '—'],   // E2 80 94 -> em dash
  ['ðŸŽ“', '🎓'], // graduation cap
  ['ðŸ“˜', '📘'], // closed book
  ['ðŸ“—', '📗'], // green book
  ['ðŸ«', '🏫'], // school building
  ['ðŸ“…', '📅'], // calendar
  ['ðŸŽ¯', '🎯'], // target
  ['ðŸ”—', '🔗'], // link
  ['ðŸŒ', '🌐'], // globe
  ['â†’', '→'],  // E2 86 92 -> rightwards arrow
];

for (const file of ['src/components/About.jsx', 'src/components/Certificates.jsx', 'src/components/Works.jsx']) {
  let s = fs.readFileSync(file, 'utf8');
  let changed = 0;
  for (const [bad, good] of fixes) {
    while (s.includes(bad)) { s = s.replace(bad, good); changed++; }
  }
  // Strip a UTF-8 BOM if present (BOM is unnecessary in JS/JSX and can leak into output).
  const hadBom = s.charCodeAt(0) === 0xFEFF;
  if (hadBom) s = s.slice(1);
  if (changed || hadBom) {
    fs.writeFileSync(file, s, { encoding: 'utf8' });
    console.log(file + ': replaced ' + changed + ' mojibake sequence(s), BOM removed=' + hadBom);
  } else {
    console.log(file + ': no mojibake found');
  }
}
