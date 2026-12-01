const fs = require('fs');
const content = fs.readFileSync('scripts/build_bangla_full_texts.js', 'utf8');
const lines = content.split('\n');
lines.forEach((l, i) => {
    if (l.includes('mod_bn_') && l.includes(': {')) {
        console.log(`Line ${i+1}: ${l.trim()} -> ${lines[i+1] ? lines[i+1].trim() : ''} -> ${lines[i+2] ? lines[i+2].trim() : ''}`);
    }
});
