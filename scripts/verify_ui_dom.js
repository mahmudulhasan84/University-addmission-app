const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const root = path.join(__dirname, '..');
const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(root, reqPath);
  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    let contentType = 'text/plain';
    if (filePath.endsWith('.html')) contentType = 'text/html; charset=utf-8';
    if (filePath.endsWith('.css')) contentType = 'text/css';
    if (filePath.endsWith('.js')) contentType = 'application/javascript';
    if (filePath.endsWith('.json')) contentType = 'application/json';
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(fs.readFileSync(filePath));
  } else {
    res.writeHead(404);
    res.end('Not found');
  }
});

server.listen(4899, async () => {
  console.log('Server started on 4899');
  
  // Launch Chrome
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const userDataDir = path.join(root, '.temp_chrome_verify');
  const chromeProcess = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9229',
    '--user-data-dir=' + userDataDir,
    '--disable-gpu',
    '--window-size=375,812',
    'http://127.0.0.1:4899/'
  ]);

  setTimeout(async () => {
    try {
      const versionRes = await fetch('http://127.0.0.1:9229/json/list');
      const tabs = await versionRes.json();
      const wsUrl = tabs[0].webSocketDebuggerUrl;

      const ws = new WebSocket(wsUrl);
      let id = 1;

      ws.onopen = () => {
        // Evaluate DOM checks
        ws.send(JSON.stringify({
          id: id++,
          method: 'Runtime.evaluate',
          params: {
            expression: `({
              reminderBarExists: !!document.getElementById('studyReminderBar'),
              reminderBarDisplay: document.getElementById('studyReminderBar') ? window.getComputedStyle(document.getElementById('studyReminderBar')).display : 'none',
              routineHeaderLeft: document.querySelector('.routine-dropdown-section span:first-child')?.innerText,
              routineHeaderRight: document.querySelector('.routine-dropdown-section span:last-child')?.innerText,
              routineSelectOptions: Array.from(document.querySelectorAll('#routineDaySelect option')).slice(0, 3).map(o => o.innerText),
              mobileNavLabels: Array.from(document.querySelectorAll('.mobile-nav-item .mobile-nav-label')).map(l => l.innerText)
            })`,
            returnByValue: true
          }
        }));
      };

      ws.onmessage = async (event) => {
        const msg = JSON.parse(event.data);
        if (msg.id === 1 && msg.result && msg.result.result) {
          console.log('=== DOM VERIFICATION REPORT ===');
          console.log(JSON.stringify(msg.result.result.value, null, 2));

          // Also switch to Books and check TOC options
          ws.send(JSON.stringify({
            id: id++,
            method: 'Runtime.evaluate',
            params: {
              expression: `(() => {
                App.switchMode('library');
                App.selectLibraryBook('book_gk');
                const quickOpts = Array.from(document.querySelectorAll('#quickChapterSelect option')).slice(0, 4).map(o => o.innerText);
                return {
                  booksTopNav: Array.from(document.querySelectorAll('.books-top-nav .book-tab-btn')).map(b => b.innerText.trim()),
                  gkQuickSelectOptions: quickOpts
                };
              })()`,
              returnByValue: true
            }
          }));
        } else if (msg.id === 2 && msg.result && msg.result.result) {
          console.log('=== BOOKS TOC VERIFICATION REPORT ===');
          console.log(JSON.stringify(msg.result.result.value, null, 2));

          // Capture Screenshot
          ws.send(JSON.stringify({
            id: id++,
            method: 'Page.captureScreenshot',
            params: { format: 'png' }
          }));
        } else if (msg.result && msg.result.data) {
          const shotPath = path.join(root, 'verify_ui_clean.png');
          fs.writeFileSync(shotPath, Buffer.from(msg.result.data, 'base64'));
          console.log('📸 Screenshot saved:', shotPath);
          ws.close();
          chromeProcess.kill();
          server.close();
          process.exit(0);
        }
      };
    } catch (e) {
      console.error(e);
      chromeProcess.kill();
      server.close();
      process.exit(1);
    }
  }, 2500);
});
