const fs = require('fs');
const content = fs.readFileSync('data/mega_book_library.js', 'utf8') + fs.readFileSync('data/routine_data.js', 'utf8');
const reg = /class=\\?["']([^"'\\]+)\\?["']/g;
let m;
const clsSet = new Set();
while ((m = reg.exec(content)) !== null) {
  m[1].split(/\s+/).forEach(c => clsSet.add(c));
}
const css = fs.readFileSync('css/style.css', 'utf8');
const missing = [...clsSet].filter(c => !css.includes('.' + c));
console.log('Total classes in content:', clsSet.size);
console.log('Missing in style.css:', missing);
