const { spawn } = require('child_process');
const http = require('http');

const chrome = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', [
  '--headless=new',
  '--remote-debugging-port=9227',
  '--disable-gpu',
  '--no-sandbox',
  'file:///C:/Users/ASDI/Downloads/DU_Admission_Master.html'
]);

setTimeout(async () => {
  const targets = await new Promise(r => http.get('http://127.0.0.1:9227/json', res => {
    let d = ''; res.on('data', c => d += c); res.on('end', () => r(JSON.parse(d)));
  }));
  const ws = new WebSocket(targets[0].webSocketDebuggerUrl);
  ws.onopen = () => {
    ws.send(JSON.stringify({
      id: 1,
      method: 'Runtime.evaluate',
      params: {
        expression: 'JSON.stringify({ user: App.getState().auth.user, ls: localStorage.getItem("du_auth_user") })',
        returnByValue: true
      }
    }));
  };
  ws.onmessage = e => {
    console.log('Result:', JSON.parse(e.data).result.result.value);
    chrome.kill();
    process.exit(0);
  };
}, 2000);
