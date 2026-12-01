const fs = require('fs');
const app = fs.readFileSync('js/app.js', 'utf8');
const idx = app.indexOf('async function handleAuthSubmit');
console.log(app.substring(idx, idx + 2500));
