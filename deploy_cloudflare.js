const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { buildDist } = require('./build_dist');

const rootDir = path.resolve(__dirname);
const versionPath = path.join(rootDir, 'version.json');
const appJsPath = path.join(rootDir, 'js', 'app.js');

const args = process.argv.slice(2);
const shouldBump = args.includes('--bump');
const useTemp = args.includes('--temp') || args.includes('--temporary-account');
const rebuildApk = args.includes('--rebuild-apk');

function bumpPatchVersion(verStr) {
  const parts = String(verStr || '3.0.0').split('.').map(n => parseInt(n, 10) || 0);
  while (parts.length < 3) parts.push(0);
  parts[2] += 1;
  return parts.join('.');
}

if (shouldBump && fs.existsSync(versionPath)) {
  const v = JSON.parse(fs.readFileSync(versionPath, 'utf8'));
  v.version = bumpPatchVersion(v.version);
  v.build = Number(v.build || 300) + 1;
  v.updatedAt = new Date().toISOString();
  fs.writeFileSync(versionPath, JSON.stringify(v, null, 2) + '\n', 'utf8');
  console.log(`🔼 Bumped version.json to v${v.version} (build ${v.build})`);

  if (fs.existsSync(appJsPath)) {
    let appJs = fs.readFileSync(appJsPath, 'utf8');
    appJs = appJs
      .replace(/(bundledVersion:[^:]+:\s*)"[^"]*"/, `$1"${v.version}"`)
      .replace(/(bundledBuild:[^:]+:\s*)\d+/, `$1${v.build}`)
      .replace(/(currentVersion:[^:]+:\s*)"[^"]*"/, `$1"${v.version}"`)
      .replace(/(currentBuild:[^:]+:\s*)\d+/, `$1${v.build}`);
    fs.writeFileSync(appJsPath, appJs, 'utf8');
  }
  const indexHtmlPath = path.join(rootDir, 'index.html');
  if (fs.existsSync(indexHtmlPath)) {
    let idx = fs.readFileSync(indexHtmlPath, 'utf8');
    idx = idx.replace(
      /(id="drawerAppVersionText"[^>]*>DU Admission Master · v)[^<]+(<\/div>)/,
      `$1${v.version}$2`
    );
    fs.writeFileSync(indexHtmlPath, idx, 'utf8');
  }
}

buildDist();

let isAuthed = false;
try {
  const whoami = execSync('cf auth whoami', { cwd: rootDir, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const parsed = JSON.parse(whoami.replace(/^[^{]*/, ''));
  isAuthed = Boolean(parsed && parsed.authenticated);
} catch (e) {
  isAuthed = false;
}

if (!isAuthed && !useTemp && !process.env.CLOUDFLARE_API_TOKEN) {
  console.error('❌ Cloudflare CLI (cf) is not authenticated.');
  console.error('👉 Run: cf auth login');
  console.error('   Or set CLOUDFLARE_API_TOKEN, then run: npm run deploy');
  process.exit(1);
}

const deployCmd = useTemp ? 'cf deploy --prebuilt --temporary-account' : 'cf deploy --prebuilt';
console.log(`🚀 Running: ${deployCmd}`);
const out = execSync(deployCmd, { cwd: rootDir, encoding: 'utf8', stdio: ['inherit', 'pipe', 'pipe'] });
console.log(out);

const match = out.match(/https:\/\/[a-zA-Z0-9.-]+\.workers\.dev/);
if (match) {
  const deployedUrl = match[0];
  console.log(`🌐 Live Cloudflare URL: ${deployedUrl}`);
  if (fs.existsSync(appJsPath)) {
    let appJs = fs.readFileSync(appJsPath, 'utf8');
    const updated = appJs.replace(/defaultBaseUrl:\s*"[^"]*"/, `defaultBaseUrl: "${deployedUrl}"`);
    if (updated !== appJs) {
      fs.writeFileSync(appJsPath, updated, 'utf8');
      console.log(`✅ Updated defaultBaseUrl in js/app.js -> ${deployedUrl}`);
      buildDist();
    }
  }
}

if (rebuildApk) {
  execSync('node bundle.js', { cwd: rootDir, stdio: 'inherit' });
}
