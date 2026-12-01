const { spawn } = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const htmlPath = path.resolve(__dirname, '../index.html').replace(/\\/g, '/');

async function gen() {
  const chrome = spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9230',
    '--disable-gpu',
    '--no-sandbox',
    '--window-size=512,512',
    '--allow-file-access-from-files',
    'file:///' + htmlPath
  ]);

  try {
    await new Promise(r => setTimeout(r, 2000));
    const targets = await new Promise((res, rej) => {
      http.get('http://127.0.0.1:9230/json', r => {
        let d = '';
        r.on('data', c => d += c);
        r.on('end', () => res(JSON.parse(d)));
      }).on('error', rej);
    });

    const page = targets.find(t => t.type === 'page');
    const ws = new WebSocket(page.webSocketDebuggerUrl);
    let id = 1;
    const pending = new Map();
    ws.onmessage = e => {
      const msg = JSON.parse(e.data);
      if (msg.id && pending.has(msg.id)) {
        const p = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) p.reject(msg.error);
        else p.resolve(msg.result);
      }
    };
    await new Promise(r => ws.onopen = r);

    function cmd(method, params = {}) {
      const msgId = id++;
      return new Promise((res, rej) => {
        pending.set(msgId, { resolve: res, reject: rej });
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await cmd('Runtime.enable');

    // Create an icon canvas element in the page and export it
    const iconData512 = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          const canvas = document.createElement('canvas');
          canvas.width = 512;
          canvas.height = 512;
          const ctx = canvas.getContext('2d');

          // Rounded background
          const r = 110;
          ctx.beginPath();
          ctx.moveTo(r, 0);
          ctx.lineTo(512 - r, 0);
          ctx.quadraticCurveTo(512, 0, 512, r);
          ctx.lineTo(512, 512 - r);
          ctx.quadraticCurveTo(512, 512, 512 - r, 512);
          ctx.lineTo(r, 512);
          ctx.quadraticCurveTo(0, 512, 0, 512 - r);
          ctx.lineTo(0, r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, 0, 512, 512);
          grad.addColorStop(0, '#8b0000');
          grad.addColorStop(0.5, '#b91c1c');
          grad.addColorStop(1, '#500707');
          ctx.fillStyle = grad;
          ctx.fill();

          // Border
          ctx.lineWidth = 14;
          ctx.strokeStyle = '#f8f7f4';
          ctx.stroke();

          // Text & Icon
          ctx.font = '160px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🏛️', 256, 175);

          ctx.font = 'bold 88px Outfit, sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.fillText('DU', 256, 335);

          ctx.font = 'bold 36px Outfit, sans-serif';
          ctx.fillStyle = '#fde047';
          ctx.fillText('MASTER', 256, 420);

          return canvas.toDataURL('image/png').split(',')[1];
        })()
      `,
      returnByValue: true
    });

    const b64_512 = iconData512.result.value;
    const iconsDir = path.resolve(__dirname, '../assets/icons');
    if (!fs.existsSync(iconsDir)) fs.mkdirSync(iconsDir, { recursive: true });
    fs.writeFileSync(path.join(iconsDir, 'icon-512.png'), Buffer.from(b64_512, 'base64'));
    console.log('Saved 512x512 icon!');

    // Create 192 icon
    const iconData192 = await cmd('Runtime.evaluate', {
      expression: `
        (() => {
          const canvas = document.createElement('canvas');
          canvas.width = 192;
          canvas.height = 192;
          const ctx = canvas.getContext('2d');

          const r = 40;
          ctx.beginPath();
          ctx.moveTo(r, 0);
          ctx.lineTo(192 - r, 0);
          ctx.quadraticCurveTo(192, 0, 192, r);
          ctx.lineTo(192, 192 - r);
          ctx.quadraticCurveTo(192, 192, 192 - r, 192);
          ctx.lineTo(r, 192);
          ctx.quadraticCurveTo(0, 192, 0, 192 - r);
          ctx.lineTo(0, r);
          ctx.quadraticCurveTo(0, 0, r, 0);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, 0, 192, 192);
          grad.addColorStop(0, '#8b0000');
          grad.addColorStop(1, '#500707');
          ctx.fillStyle = grad;
          ctx.fill();

          ctx.font = '64px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('🏛️', 96, 68);

          ctx.font = 'bold 36px Outfit, sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.fillText('DU', 96, 130);

          ctx.font = 'bold 15px Outfit, sans-serif';
          ctx.fillStyle = '#fde047';
          ctx.fillText('MASTER', 96, 162);

          return canvas.toDataURL('image/png').split(',')[1];
        })()
      `,
      returnByValue: true
    });

    const b64_192 = iconData192.result.value;
    fs.writeFileSync(path.join(iconsDir, 'icon-192.png'), Buffer.from(b64_192, 'base64'));
    console.log('Saved 192x192 icon!');

    ws.close();
  } finally {
    chrome.kill();
  }
}

gen().catch(console.error);
