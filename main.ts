const fs = require('fs');
const [name] = fs.readdirSync('/input');
const text = fs.readFileSync('/input/' + name, 'utf8');
const lines = text.split('\n');
const total = Number(lines[0]);
const encoded = [];
for (let i = 1; i <= total; i++) {
  const s = lines[i];
  let out = '';
  let run = 1;
  for (let j = 1; j <= s.length; j++) {
    if (s[j] === s[j - 1]) run++;
    else { out += run + s[j - 1]; run = 1; }
  }
  encoded.push(out);
}
fs.writeFileSync('/output/' + name.slice(0, -2) + 'out', encoded.join('\n') + '\n');
