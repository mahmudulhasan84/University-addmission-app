const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.resolve(__dirname);
const distDir = path.join(rootDir, 'dist');

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

function loadDataSandbox() {
  const sandbox = { window: {}, console };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);

  const dataFiles = [
    'data/routine_data.js',
    'data/mega_book_library.js',
    'data/bangla_full_texts.js',
    'data/chapter_drills.js',
    'data/master_slides.js',
    'data/questions_2020_2025.js',
    'data/questions_2015_2019.js',
    'data/questions_2008_2014.js'
  ];

  for (const rel of dataFiles) {
    const full = path.join(rootDir, rel);
    if (fs.existsSync(full)) {
      let code = fs.readFileSync(full, 'utf8');
      // Convert top-level const/let to var so vm context exposes them as properties
      code = code.replace(/^(const|let)\s+([A-Z0-9_]+)\s*=/gm, 'var $2 =');
      vm.runInContext(code, sandbox, { filename: rel });
    }
  }

  return {
    ROUTINE_DATA: sandbox.ROUTINE_DATA || sandbox.window.ROUTINE_DATA || [],
    MEGA_BOOK_LIBRARY: sandbox.MEGA_BOOK_LIBRARY || sandbox.window.MEGA_BOOK_LIBRARY || { books: [], modules: [] },
    BANGLA_FULL_TEXTS: sandbox.BANGLA_FULL_TEXTS || sandbox.window.BANGLA_FULL_TEXTS || {},
    CHAPTER_DRILLS: sandbox.CHAPTER_DRILLS || sandbox.window.CHAPTER_DRILLS || {},
    MASTER_CONCEPT_SLIDES: sandbox.MASTER_CONCEPT_SLIDES || sandbox.window.MASTER_CONCEPT_SLIDES || [],
    QUESTIONS_2020_2025: sandbox.QUESTIONS_2020_2025 || sandbox.window.QUESTIONS_2020_2025 || [],
    QUESTIONS_2015_2019: sandbox.QUESTIONS_2015_2019 || sandbox.window.QUESTIONS_2015_2019 || [],
    QUESTIONS_2008_2014: sandbox.QUESTIONS_2008_2014 || sandbox.window.QUESTIONS_2008_2014 || []
  };
}

function buildDist() {
  if (fs.existsSync(distDir)) {
    fs.rmSync(distDir, { recursive: true, force: true });
  }
  fs.mkdirSync(distDir, { recursive: true });

  const staticFiles = ['index.html', 'admin_portal.html', 'manifest.json', 'sw.js', 'version.json'];
  for (const file of staticFiles) {
    const src = path.join(rootDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(distDir, file));
    }
  }

  const staticDirs = ['css', 'js', 'data', 'assets'];
  for (const dir of staticDirs) {
    copyRecursive(path.join(rootDir, dir), path.join(distDir, dir));
  }

  // Include Android APK in dist/ for direct web download
  const apkCandidates = [
    path.join(require('os').homedir(), 'Downloads', 'DU_Admission_Master.apk'),
    path.join(require('os').homedir(), 'Desktop', 'DU_Admission_Master.apk')
  ];
  const apkSrc = apkCandidates.find(p => fs.existsSync(p));
  if (apkSrc) {
    fs.copyFileSync(apkSrc, path.join(distDir, 'DU_Admission_Master.apk'));
    console.log(`📦 Included Android APK in dist/: ${(fs.statSync(apkSrc).size / 1024 / 1024).toFixed(2)} MB`);
  }

  // Generate CORS & Cache-Control _headers for Cloudflare Workers Static Assets
  // Note: Do NOT repeat Access-Control-Allow-Origin in specific path rules or Cloudflare appends "*, *"!
  const headersContent = [
    '/*',
    '  Access-Control-Allow-Origin: *',
    '  Access-Control-Allow-Methods: GET, HEAD, OPTIONS',
    '  Access-Control-Allow-Headers: Content-Type, Cache-Control',
    '',
    '/version.json',
    '  Cache-Control: no-store, no-cache, must-revalidate, max-age=0',
    '',
    '/ota_bundle.json',
    '  Cache-Control: no-store, no-cache, must-revalidate, max-age=0',
    '',
    '/DU_Admission_Master.apk',
    '  Content-Type: application/vnd.android.package-archive',
    '  Content-Disposition: attachment; filename="DU_Admission_Master.apk"',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(distDir, '_headers'), headersContent, 'utf8');

  // Generate ota_bundle.json (includes full HTML + CSS + JS + Data for complete mobile APK OTA)
  const versionInfo = JSON.parse(fs.readFileSync(path.join(rootDir, 'version.json'), 'utf8'));
  const dataPayload = loadDataSandbox();
  const rawHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
  const cssPatch = fs.readFileSync(path.join(rootDir, 'css', 'style.css'), 'utf8');
  const dbJs = fs.readFileSync(path.join(rootDir, 'data', 'db.js'), 'utf8');
  const appJs = fs.readFileSync(path.join(rootDir, 'js', 'app.js'), 'utf8');

  // Inject bundled version metadata into dist/index.html so web/PWA never triggers spurious OTA popups
  const distIndexPath = path.join(distDir, 'index.html');
  if (fs.existsSync(distIndexPath)) {
    const metaScript = `<script>window.__DU_BUNDLED_VERSION__=${JSON.stringify(versionInfo.version)};window.__DU_BUNDLED_BUILD__=${Number(versionInfo.build || 300)};</script>`;
    let distHtml = rawHtml.replace('<head>', `<head>\n${metaScript}`);
    distHtml = distHtml.replace(
      /(id="drawerAppVersionText"[^>]*>DU Admission Master · v)[^<]+(<\/div>)/,
      `$1${versionInfo.version}$2`
    );
    fs.writeFileSync(distIndexPath, distHtml, 'utf8');
  }

  // Build self-contained standaloneHtml for full HTML+CSS+JS+Data OTA updates inside Android APK
  function escInlineScript(s) {
    return String(s || '').replace(/<\/script/gi, '<\\/script');
  }
  function toVarTopLevel(s) {
    return escInlineScript(s).replace(/^(const|let)\s+([A-Za-z0-9_$]+)\s*=/gm, 'var $2 =');
  }
  const sRoutine = fs.existsSync(path.join(rootDir, 'data', 'routine_data.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'routine_data.js'), 'utf8') : '';
  const sLibrary = fs.existsSync(path.join(rootDir, 'data', 'mega_book_library.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'mega_book_library.js'), 'utf8') : '';
  const sFullTexts = fs.existsSync(path.join(rootDir, 'data', 'bangla_full_texts.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'bangla_full_texts.js'), 'utf8') : '';
  const sDrills = fs.existsSync(path.join(rootDir, 'data', 'chapter_drills.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'chapter_drills.js'), 'utf8') : '';
  const sMaster = fs.existsSync(path.join(rootDir, 'data', 'master_slides.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'master_slides.js'), 'utf8') : '';
  const s2025 = fs.existsSync(path.join(rootDir, 'data', 'questions_2020_2025.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'questions_2020_2025.js'), 'utf8') : '';
  const s2019 = fs.existsSync(path.join(rootDir, 'data', 'questions_2015_2019.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'questions_2015_2019.js'), 'utf8') : '';
  const s2014 = fs.existsSync(path.join(rootDir, 'data', 'questions_2008_2014.js')) ? fs.readFileSync(path.join(rootDir, 'data', 'questions_2008_2014.js'), 'utf8') : '';

  let embeddedFontFace = '';
  const hindSpecs = [
    { file: 'hind-siliguri-400-bengali.woff2', weight: 400, range: 'U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0, U+1CD2, U+1CD5-1CD6, U+1CD8, U+1CE1, U+1CEA, U+1CED, U+1CF2, U+1CF5-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1, U+11DF0-11DF1' },
    { file: 'hind-siliguri-400-latin.woff2', weight: 400, range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
    { file: 'hind-siliguri-500-bengali.woff2', weight: 500, range: 'U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0, U+1CD2, U+1CD5-1CD6, U+1CD8, U+1CE1, U+1CEA, U+1CED, U+1CF2, U+1CF5-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1, U+11DF0-11DF1' },
    { file: 'hind-siliguri-500-latin.woff2', weight: 500, range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' },
    { file: 'hind-siliguri-700-bengali.woff2', weight: 700, range: 'U+0951-0952, U+0964-0965, U+0980-09FE, U+1CD0, U+1CD2, U+1CD5-1CD6, U+1CD8, U+1CE1, U+1CEA, U+1CED, U+1CF2, U+1CF5-1CF7, U+200C-200D, U+20B9, U+25CC, U+A8F1, U+11DF0-11DF1' },
    { file: 'hind-siliguri-700-latin.woff2', weight: 700, range: 'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD' }
  ];
  for (const spec of hindSpecs) {
    const fp = path.join(rootDir, 'assets/fonts', spec.file);
    if (fs.existsSync(fp)) {
      const b64 = fs.readFileSync(fp).toString('base64');
      embeddedFontFace += `\n@font-face {\n  font-family: 'Hind Siliguri';\n  font-display: swap;\n  font-style: normal;\n  font-weight: ${spec.weight};\n  src: url('data:font/woff2;base64,${b64}') format('woff2');\n  unicode-range: ${spec.range};\n}\n`;
    }
  }
  const adorshoPath = path.join(rootDir, 'assets/fonts/adorsho-lipi-v1.0.woff2');
  if (fs.existsSync(adorshoPath)) {
    const b64 = fs.readFileSync(adorshoPath).toString('base64');
    embeddedFontFace += `\n@font-face {\n  font-family: 'AdorshoLipi';\n  font-display: swap;\n  font-style: normal;\n  font-weight: 400;\n  src: url('data:font/woff2;base64,${b64}') format('woff2');\n}\n@font-face {\n  font-family: 'Adorsho Lipi';\n  font-display: swap;\n  font-style: normal;\n  font-weight: 400;\n  src: url('data:font/woff2;base64,${b64}') format('woff2');\n}\n`;
  }
  let standaloneHtml = rawHtml.replace(
    '<link rel="stylesheet" href="css/style.css">',
    () => '<style>\n' + embeddedFontFace + '\n' + cssPatch.replace(/url\((['"]?)\.\.\/assets\//g, 'url($1assets/') + '\n</style>'
  );
  const creatorPhotoPath = path.join(rootDir, 'assets', 'images', 'hameem_mahmud.jpg');
  if (fs.existsSync(creatorPhotoPath)) {
    const photoBase64 = fs.readFileSync(creatorPhotoPath).toString('base64');
    standaloneHtml = standaloneHtml.replace('assets/images/hameem_mahmud.jpg', `data:image/jpeg;base64,${photoBase64}`);
  }
  const otaScriptsBundle = [
    '<script>',
    toVarTopLevel(sRoutine),
    toVarTopLevel(sLibrary),
    toVarTopLevel(sFullTexts),
    toVarTopLevel(sDrills),
    toVarTopLevel(sMaster),
    toVarTopLevel(s2025),
    toVarTopLevel(s2019),
    toVarTopLevel(s2014),
    toVarTopLevel(dbJs),
    toVarTopLevel(appJs),
    '</script>'
  ].join('\n');
  standaloneHtml = standaloneHtml.replace(
    /<script src="data\/routine_data\.js"><\/script>[\s\S]*?<script src="js\/app\.js"><\/script>/,
    () => otaScriptsBundle
  );
  standaloneHtml = standaloneHtml.replace(
    /(id="drawerAppVersionText"[^>]*>DU Admission Master · v)[^<]+(<\/div>)/,
    `$1${versionInfo.version}$2`
  );

  const otaBundle = {
    version: versionInfo.version,
    build: versionInfo.build,
    releaseTitle: versionInfo.releaseTitle,
    releaseSubtitle: versionInfo.releaseSubtitle,
    releaseNotes: versionInfo.releaseNotes,
    updatedAt: versionInfo.updatedAt || new Date().toISOString(),
    standaloneHtml,
    cssPatch,
    data: dataPayload
  };

  const bundlePath = path.join(distDir, 'ota_bundle.json');
  fs.writeFileSync(bundlePath, JSON.stringify(otaBundle), 'utf8');

  const bundleKb = (fs.statSync(bundlePath).size / 1024).toFixed(1);

  // Also populate .cloudflare/output/v1 for Worker + Static Assets + KV deployment via `cf deploy --prebuilt`
  const cfOutV1 = path.join(rootDir, '.cloudflare', 'output', 'v1');
  const cfWorkerDir = path.join(cfOutV1, 'workers', 'default');
  const cfAssetsDir = path.join(cfWorkerDir, 'assets');
  const cfBundleDir = path.join(cfWorkerDir, 'bundle');

  if (fs.existsSync(cfOutV1)) {
    fs.rmSync(cfOutV1, { recursive: true, force: true });
  }
  fs.mkdirSync(cfAssetsDir, { recursive: true });
  fs.mkdirSync(cfBundleDir, { recursive: true });

  copyRecursive(distDir, cfAssetsDir);

  const workerSrc = path.join(rootDir, 'worker.js');
  if (fs.existsSync(workerSrc)) {
    fs.copyFileSync(workerSrc, path.join(cfBundleDir, 'worker.js'));
  }

  fs.writeFileSync(
    path.join(cfOutV1, 'config.json'),
    JSON.stringify({
      producer: { name: 'du-admission-master-build', version: versionInfo.version },
      buildContext: { isPreview: false }
    })
  );

  const workerConfig = {
    name: 'du',
    compatibilityDate: '2026-12-02',
    assets: {
      runWorkerFirst: ['/api/*']
    },
    observability: {
      enabled: true,
      traces: { enabled: true }
    },
    env: {
      ASSETS: { type: 'assets' },
      FEEDBACK_KV: { type: 'kv', id: 'edda8b051c0e442597ef057c9006593c' },
      ADMIN_SECRET_KEY: { type: 'text', value: 'du_admin_2026_master_key' }
    },
    manifest: {
      type: 'complete',
      mainModule: 'worker.js',
      modules: {
        'worker.js': { type: 'esm' }
      }
    }
  };
  fs.writeFileSync(path.join(cfWorkerDir, 'worker.config.json'), JSON.stringify(workerConfig, null, 2));

  console.log(`✅ Built dist/ and .cloudflare/output/v1/ (v${versionInfo.version}, ota_bundle.json: ${bundleKb} KB)`);
}

if (require.main === module) {
  buildDist();
}

module.exports = { buildDist };
