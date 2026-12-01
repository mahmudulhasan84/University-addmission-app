const fs = require('fs');
const html = fs.readFileSync('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html', 'utf8');

const lines = html.split('\n');
console.log(lines.slice(470, 520).join('\n'));
