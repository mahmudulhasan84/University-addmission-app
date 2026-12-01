const fs = require('fs');
const app = fs.readFileSync('js/app.js', 'utf8');
const fns = ['openAuthModal', 'closeAuthModal', 'switchAuthTab', 'handleAuthSubmit', 'updateAuthUI'];
fns.forEach(fn => {
  const idx = app.indexOf('function ' + fn);
  if (idx !== -1) {
    console.log('=== ' + fn + ' ===');
    console.log(app.substring(idx, idx + 1000));
  }
});
