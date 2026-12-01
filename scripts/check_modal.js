const fs = require('fs');
const app = fs.readFileSync('js/app.js', 'utf8');
const idx = app.indexOf('DOM.authModal.style.display = "flex"');
console.log(app.substring(idx - 100, idx + 200));
