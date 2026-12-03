const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const srcDir = path.resolve(__dirname);
let html = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
let css = fs.readFileSync(path.join(srcDir, 'css', 'style.css'), 'utf8');

// Embed Hind Siliguri (400, 500, 700) + AdorshoLipi fonts as Base64 for 100% offline standalone usage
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
  const fp = path.join(srcDir, 'assets/fonts', spec.file);
  if (fs.existsSync(fp)) {
    const b64 = fs.readFileSync(fp).toString('base64');
    embeddedFontFace += `
@font-face {
  font-family: 'Hind Siliguri';
  font-display: swap;
  font-style: normal;
  font-weight: ${spec.weight};
  src: url('data:font/woff2;base64,${b64}') format('woff2');
  unicode-range: ${spec.range};
}
`;
  }
}
const fontPath = path.join(srcDir, 'assets/fonts/adorsho-lipi-v1.0.woff2');
if (fs.existsSync(fontPath)) {
  const fontBase64 = fs.readFileSync(fontPath).toString('base64');
  embeddedFontFace += `
@font-face {
  font-family: 'AdorshoLipi';
  font-display: swap;
  font-style: normal;
  font-weight: 400;
  src: url('data:font/woff2;base64,${fontBase64}') format('woff2');
}
@font-face {
  font-family: 'Adorsho Lipi';
  font-display: swap;
  font-style: normal;
  font-weight: 400;
  src: url('data:font/woff2;base64,${fontBase64}') format('woff2');
}
`;
}
if (embeddedFontFace) {
  css = embeddedFontFace + '\n' + css;
}

// Embed Hameem Mahmud creator photo as Base64 for 100% offline standalone usage
const creatorPhotoPath = path.join(srcDir, 'assets', 'images', 'hameem_mahmud.jpg');
if (fs.existsSync(creatorPhotoPath)) {
  const photoBase64 = fs.readFileSync(creatorPhotoPath).toString('base64');
  html = html.replace('assets/images/hameem_mahmud.jpg', `data:image/jpeg;base64,${photoBase64}`);
  console.log(`✅ Embedded creator photo as Base64 (${(photoBase64.length / 1024).toFixed(1)} KB)`);
}

const sRoutine = fs.readFileSync(path.join(srcDir, 'data', 'routine_data.js'), 'utf8');
const sLibrary = fs.readFileSync(path.join(srcDir, 'data', 'mega_book_library.js'), 'utf8');
const sFullTexts = fs.existsSync(path.join(srcDir, 'data', 'bangla_full_texts.js')) ? fs.readFileSync(path.join(srcDir, 'data', 'bangla_full_texts.js'), 'utf8') : '';
const sDrills = fs.existsSync(path.join(srcDir, 'data', 'chapter_drills.js')) ? fs.readFileSync(path.join(srcDir, 'data', 'chapter_drills.js'), 'utf8') : '';
const sMaster = fs.readFileSync(path.join(srcDir, 'data', 'master_slides.js'), 'utf8');
const s2025 = fs.readFileSync(path.join(srcDir, 'data', 'questions_2020_2025.js'), 'utf8');
const s2019 = fs.readFileSync(path.join(srcDir, 'data', 'questions_2015_2019.js'), 'utf8');
const s2014 = fs.readFileSync(path.join(srcDir, 'data', 'questions_2008_2014.js'), 'utf8');
const sDb = fs.readFileSync(path.join(srcDir, 'data', 'db.js'), 'utf8');
const sApp = fs.readFileSync(path.join(srcDir, 'js', 'app.js'), 'utf8');

const versionInfo = fs.existsSync(path.join(srcDir, 'version.json'))
  ? JSON.parse(fs.readFileSync(path.join(srcDir, 'version.json'), 'utf8'))
  : { version: '3.0.7', build: 307 };

const metaScript = `<script>window.__DU_BUNDLED_VERSION__=${JSON.stringify(versionInfo.version)};window.__DU_BUNDLED_BUILD__=${Number(versionInfo.build || 307)};</script>`;
html = html.replace('<head>', `<head>\n${metaScript}`);
html = html.replace(
  /(id="drawerAppVersionText"[^>]*>DU Admission Master · v)[^<]+(<\/div>)/,
  `$1${versionInfo.version}$2`
);

html = html.replace('<link rel="stylesheet" href="css/style.css">', () => '<style>\n' + css.replace(/url\((['"]?)\.\.\/assets\//g, 'url($1assets/') + '\n</style>');

function escInlineScript(s) {
  return String(s || '').replace(/<\/script/gi, '<\\/script');
}
function toVarTopLevel(s) {
  return escInlineScript(s).replace(/^(const|let)\s+([A-Za-z0-9_$]+)\s*=/gm, 'var $2 =');
}

const scriptsBundle = [
  '<script>',
  toVarTopLevel(sRoutine),
  toVarTopLevel(sLibrary),
  toVarTopLevel(sFullTexts),
  toVarTopLevel(sDrills),
  toVarTopLevel(sMaster),
  toVarTopLevel(s2025),
  toVarTopLevel(s2019),
  toVarTopLevel(s2014),
  toVarTopLevel(sDb),
  toVarTopLevel(sApp),
  '</script>'
].join('\n');

html = html.replace(/<script src="data\/routine_data\.js"><\/script>[\s\S]*?<script src="js\/app\.js"><\/script>/, () => scriptsBundle);

function wrapWithOtaBootLoader(standaloneHtml, verInfo) {
  const escapedPayload = standaloneHtml.replace(/<\/script>/gi, '__DU_SCRIPT_END__');
  const verJson = JSON.stringify(verInfo.version || '3.0.7');
  const buildNum = Number(verInfo.build || 307);

  return `<!DOCTYPE html>
<html lang="bn">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
  <title>DU Admission Master</title>
  <style>
    html,body{margin:0;padding:0;width:100%;height:100%;background:#fdfbf7;display:flex;align-items:center;justify-content:center;font-family:sans-serif;}
    .boot-ring{width:64px;height:64px;border-radius:50%;border:3px solid rgba(139,0,0,0.18);border-top-color:#8b0000;display:flex;align-items:center;justify-content:center;animation:bootSpin .8s linear infinite;}
    .boot-badge{width:46px;height:46px;border-radius:50%;background:#8b0000;color:#fff;font-weight:800;font-size:18px;display:flex;align-items:center;justify-content:center;}
    @keyframes bootSpin{to{transform:rotate(360deg);}}
  </style>
</head>
<body>
  <div class="boot-ring"><div class="boot-badge">DU</div></div>
  <script id="__DU_BUNDLED_HTML__" type="text/plain">${escapedPayload}</script>
  <script>
  (function() {
    var BUNDLED_VERSION = ${verJson};
    var BUNDLED_BUILD = ${buildNum};

    function compareVersions(a, b) {
      var pa = String(a || "0").replace(/^v/i, "").split(".").map(function(n) { return parseInt(n, 10) || 0; });
      var pb = String(b || "0").replace(/^v/i, "").split(".").map(function(n) { return parseInt(n, 10) || 0; });
      var len = Math.max(pa.length, pb.length);
      for (var i = 0; i < len; i++) {
        var va = pa[i] || 0, vb = pb[i] || 0;
        if (va > vb) return 1;
        if (va < vb) return -1;
      }
      return 0;
    }

    function escScript(s) {
      return String(s || '').replace(/<\\/script/gi, '<\\\\/script');
    }

    function bootHtml(targetHtml) {
      document.open();
      document.write(targetHtml);
      document.close();
    }

    function bootBundled() {
      var el = document.getElementById('__DU_BUNDLED_HTML__');
      var raw = el ? el.textContent.split('__DU_SCRIPT_END__').join('</' + 'script>') : '';
      bootHtml(raw);
    }

    function assembleOtaHtml(saved) {
      var docHtml = String(saved.html);
      var css = String(saved.cssPatch || '').replace(/url\\((['"]?)\\.\\.\\/assets\\//g, 'url($1assets/');
      if (css) {
        docHtml = docHtml.replace('<link rel="stylesheet" href="css/style.css">', function() {
          return '<style>\\n' + css + '\\n</style>';
        });
      }
      var d = saved.data || {};
      var dataVars = [
        'window.__DU_OTA_BOOTED__ = ' + JSON.stringify(saved.version) + ';',
        'window.__DU_OTA_BOOTED_BUILD__ = ' + Number(saved.build || 0) + ';',
        'window.__DU_BUNDLED_VERSION__ = ' + JSON.stringify(BUNDLED_VERSION) + ';',
        'window.__DU_BUNDLED_BUILD__ = ' + Number(BUNDLED_BUILD) + ';',
        'const ROUTINE_DATA = ' + escScript(JSON.stringify(d.ROUTINE_DATA || [])) + ';',
        'const MEGA_BOOK_LIBRARY = ' + escScript(JSON.stringify(d.MEGA_BOOK_LIBRARY || { books: [], modules: [] })) + ';',
        'const BANGLA_FULL_TEXTS = ' + escScript(JSON.stringify(d.BANGLA_FULL_TEXTS || {})) + ';',
        'const CHAPTER_DRILLS = ' + escScript(JSON.stringify(d.CHAPTER_DRILLS || {})) + ';',
        'const MASTER_CONCEPT_SLIDES = ' + escScript(JSON.stringify(d.MASTER_CONCEPT_SLIDES || [])) + ';',
        'const QUESTIONS_2020_2025 = ' + escScript(JSON.stringify(d.QUESTIONS_2020_2025 || [])) + ';',
        'const QUESTIONS_2015_2019 = ' + escScript(JSON.stringify(d.QUESTIONS_2015_2019 || [])) + ';',
        'const QUESTIONS_2008_2014 = ' + escScript(JSON.stringify(d.QUESTIONS_2008_2014 || [])) + ';'
      ].join('\\n');

      var scriptsBlock = '<' + 'script>\\n' + dataVars + '\\n' + escScript(saved.dbJs || '') + '\\n' + escScript(saved.appJs || '') + '\\n</' + 'script>';
      docHtml = docHtml.replace(/<script src="data\\/routine_data\\.js"><\\/script>[\\s\\S]*?<script src="js\\/app\\.js"><\\/script>/, function() {
        return scriptsBlock;
      });
      docHtml = docHtml.replace(/(id="drawerAppVersionText"[^>]*>DU Admission Master · v)[^<]+(<\\/div>)/, '$1' + saved.version + '$2');
      return docHtml;
    }

    var booted = false;
    function finishWith(fn) {
      if (booted) return;
      booted = true;
      fn();
    }

    var safetyTimer = setTimeout(function() {
      finishWith(bootBundled);
    }, 1500);

    try {
      if (typeof indexedDB === 'undefined') {
        clearTimeout(safetyTimer);
        finishWith(bootBundled);
        return;
      }
      var req = indexedDB.open('du_ota_db', 1);
      req.onupgradeneeded = function(e) {
        var db = e.target.result;
        if (!db.objectStoreNames.contains('bundles')) {
          db.createObjectStore('bundles');
        }
      };
      req.onsuccess = function(e) {
        var db = e.target.result;
        try {
          var tx = db.transaction('bundles', 'readonly');
          var getReq = tx.objectStore('bundles').get('latest');
          getReq.onsuccess = function() {
            clearTimeout(safetyTimer);
            var saved = getReq.result;
            try { db.close(); } catch (err) {}
            if (saved && saved.version && saved.html && saved.appJs) {
              var cmp = compareVersions(saved.version, BUNDLED_VERSION);
              var isNewer = cmp > 0 || (cmp === 0 && Number(saved.build || 0) > BUNDLED_BUILD);
              if (isNewer) {
                finishWith(function() { bootHtml(assembleOtaHtml(saved)); });
                return;
              }
            }
            finishWith(bootBundled);
          };
          getReq.onerror = function() {
            clearTimeout(safetyTimer);
            try { db.close(); } catch (err) {}
            finishWith(bootBundled);
          };
        } catch (txErr) {
          clearTimeout(safetyTimer);
          try { db.close(); } catch (err) {}
          finishWith(bootBundled);
        }
      };
      req.onerror = function() {
        clearTimeout(safetyTimer);
        finishWith(bootBundled);
      };
    } catch (err) {
      clearTimeout(safetyTimer);
      finishWith(bootBundled);
    }
  })();
  </script>
</body>
</html>`;
}

html = wrapWithOtaBootLoader(html, versionInfo);

// 1. Write Standalone HTML Bundles (Client App)
const homeDir = process.env.HOME || process.env.USERPROFILE || '';
const localDownloads = path.join(homeDir, 'Downloads');
const isWin = process.platform === 'win32';

const destinations = [
  path.join(localDownloads, 'DU_Admission_Master.html'),
  path.join(localDownloads, 'New folder/DU_Admission_Master.html'),
  path.join(localDownloads, 'ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html'),
  path.join(localDownloads, 'ঢাকা_বিশ্ববিদ্যালয়_ভর্তি_প্রশ্নব্যাংক_২০০৮_২০২৫.html'),
  path.join(localDownloads, 'New folder/ঢাকা_বিশ্ববিদ্যালয়_ভর্তি_প্রশ্নব্যাংক_২০০৮_২০২৫.html'),
  path.join(localDownloads, 'New folder/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html')
];

if (isWin) {
  destinations.push(
    'C:/Users/ASDI/Downloads/DU_Admission_Master.html',
    'C:/Users/ASDI/Downloads/New folder/DU_Admission_Master.html',
    'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html',
    'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_ভর্তি_প্রশ্নব্যাংক_২০০৮_২০২৫.html',
    'C:/Users/ASDI/Downloads/New folder/ঢাকা_বিশ্ববিদ্যালয়_ভর্তি_প্রশ্নব্যাংক_২০০৮_২০২৫.html',
    'C:/Users/ASDI/Downloads/New folder/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা_অ্যাপ.html'
  );
}

destinations.forEach(dest => {
  try {
    const dir = path.dirname(dest);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(dest, html, 'utf8');
    console.log(`✅ Saved standalone bundle: ${dest} (${(fs.statSync(dest).size / 1024).toFixed(1)} KB)`);
  } catch (err) {
    // Expected on different OS
  }
});

// 1b. Write Standalone Admin Portal Bundles
const adminHtmlPath = path.join(srcDir, 'admin_portal.html');
if (fs.existsSync(adminHtmlPath)) {
  let adminHtml = fs.readFileSync(adminHtmlPath, 'utf8');
  if (embeddedFontFace) {
    adminHtml = adminHtml.replace('<style>', '<style>\n' + embeddedFontFace + '\n');
  }

  const adminDestinations = [
    path.join(localDownloads, 'DU_Admission_Admin_Portal.html'),
    path.join(localDownloads, 'New folder/DU_Admission_Admin_Portal.html'),
    path.join(localDownloads, 'DU_Admission_Master_App/admin_portal.html'),
    path.join(localDownloads, 'New folder/DU_Admission_Master_App/admin_portal.html')
  ];

  if (isWin) {
    adminDestinations.push(
      'C:/Users/ASDI/Downloads/DU_Admission_Admin_Portal.html',
      'C:/Users/ASDI/Downloads/New folder/DU_Admission_Admin_Portal.html',
      'C:/Users/ASDI/Downloads/DU_Admission_Master_App/admin_portal.html',
      'C:/Users/ASDI/Downloads/New folder/DU_Admission_Master_App/admin_portal.html'
    );
  }

  adminDestinations.forEach(dest => {
    try {
      const dir = path.dirname(dest);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(dest, adminHtml, 'utf8');
      console.log(`✅ Saved standalone admin portal: ${dest} (${(fs.statSync(dest).size / 1024).toFixed(1)} KB)`);
    } catch (err) {
      // Expected on different OS
    }
  });
}

// 2. Copy Full App Directory for Offline / Android LAN Deployment (both directories)
const appDirs = [
  path.join(localDownloads, 'DU_Admission_Master_App'),
  path.join(localDownloads, 'New folder/DU_Admission_Master_App')
];

if (isWin) {
  appDirs.push(
    'C:/Users/ASDI/Downloads/DU_Admission_Master_App',
    'C:/Users/ASDI/Downloads/New folder/DU_Admission_Master_App'
  );
}

appDirs.forEach(targetAppDir => {
  try {
    if (!fs.existsSync(targetAppDir)) {
      fs.mkdirSync(targetAppDir, { recursive: true });
    }
    fs.cpSync(srcDir, targetAppDir, {
      recursive: true,
      filter: (src) => !src.includes('.temp') && !src.includes('node_modules')
    });
    console.log(`✅ App directory synchronized to: ${targetAppDir}`);
  } catch (cpErr) {
    // Expected on different OS
  }
});

// 3. Create Desktop / Direct Batch Launcher in Downloads & New folder
const launcherBats = [
  path.join(localDownloads, 'মোবাইল_অ্যাপ_সার্ভার_চালু.bat'),
  path.join(localDownloads, 'New folder/মোবাইল_অ্যাপ_সার্ভার_চালু.bat')
];

if (isWin) {
  launcherBats.push(
    'C:/Users/ASDI/Downloads/মোবাইল_অ্যাপ_সার্ভার_চালু.bat',
    'C:/Users/ASDI/Downloads/New folder/মোবাইল_অ্যাপ_সার্ভার_চালু.bat'
  );
}

const launcherContent = `@echo off
title DU Admission Master - Mobile Connection Server
cls

echo ====================================================================
echo   DU ADMISSION MASTER - MOBILE CONNECTION SERVER
echo ====================================================================
echo.

where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found on this computer.
    echo Please install Node.js from https://nodejs.org
    echo.
    echo NOTE: You can also use the app without any server or terminal!
    echo Just send "Dhaka_University_Admission_Master.html" to your phone
    echo and open it in Chrome!
    echo.
    pause
    exit /b 1
)

set "TARGET_DIR="
if exist "%~dp0DU_Admission_Master_App\\server.js" (
    set "TARGET_DIR=%~dp0DU_Admission_Master_App"
) else if exist "%~dp0server.js" (
    set "TARGET_DIR=%~dp0"
) else if exist "C:\\Users\\ASDI\\Downloads\\DU_Admission_Master_App\\server.js" (
    set "TARGET_DIR=C:\\Users\\ASDI\\Downloads\\DU_Admission_Master_App"
) else if exist "C:\\Users\\ASDI\\Downloads\\New folder\\DU_Admission_Master_App\\server.js" (
    set "TARGET_DIR=C:\\Users\\ASDI\\Downloads\\New folder\\DU_Admission_Master_App"
) else if exist "C:\\Users\\ASDI\\.gemini\\antigravity\\scratch\\du-admission-master\\server.js" (
    set "TARGET_DIR=C:\\Users\\ASDI\\.gemini\\antigravity\\scratch\\du-admission-master"
)

if "%TARGET_DIR%"=="" (
    echo [ERROR] Could not locate server.js.
    echo Please make sure the DU_Admission_Master_App folder is present.
    echo.
    pause
    exit /b 1
)

cd /d "%TARGET_DIR%"
echo [OK] Server directory found: %TARGET_DIR%
echo [OK] Launching mobile server...
echo.
node server.js
if %errorlevel% neq 0 (
    echo.
    echo [INFO] Server stopped.
    pause
)
`;

launcherBats.forEach(batPath => {
  try {
    const dir = path.dirname(batPath);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(batPath, launcherContent, 'utf8');
    console.log(`✅ Created launcher script: ${batPath}`);
  } catch (batErr) {
    // Expected on different OS
  }
});

// 4. Create ZIP Archive for Portable Sharing (both locations)
const AdmZip = require('adm-zip');
const zipPaths = [
  path.join(localDownloads, 'DU_Admission_Master_App.zip'),
  path.join(localDownloads, 'New folder/DU_Admission_Master_App.zip')
];

if (isWin) {
  zipPaths.push(
    'C:/Users/ASDI/Downloads/DU_Admission_Master_App.zip',
    'C:/Users/ASDI/Downloads/New folder/DU_Admission_Master_App.zip'
  );
}

try {
  const syncSource = path.join(localDownloads, 'DU_Admission_Master_App');
  if (fs.existsSync(syncSource)) {
    const portableZip = new AdmZip();
    portableZip.addLocalFolder(syncSource);
    
    zipPaths.forEach(targetZip => {
      try {
        const dir = path.dirname(targetZip);
        if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
        portableZip.writeZip(targetZip);
        console.log(`✅ Created ZIP package: ${targetZip} (${(fs.statSync(targetZip).size / 1024).toFixed(1)} KB)`);
      } catch (e) {}
    });
  }
} catch (zipErr) {
  console.warn("Could not create ZIP package:", zipErr.message);
}

// 5. Generate and Sign Real Android APK Packages (.apk)
async function generateAndroidApk() {
  const potentialBaseApks = [
    '/home/hameem-mahmud/.gemini/antigravity/scratch/SmartWebView-v7.5.apk',
    'C:/Users/ASDI/.gemini/antigravity/scratch/SmartWebView-v7.5.apk',
    path.resolve(srcDir, '../SmartWebView-v7.5.apk'),
    path.join(homeDir, '.gemini/antigravity/scratch/SmartWebView-v7.5.apk')
  ];
  const baseApkPath = potentialBaseApks.find(p => p && fs.existsSync(p));
  if (!baseApkPath) {
    console.warn("Base APK not found!");
    return;
  }
  
  const forge = require('node-forge');
  const { ApkSigner, SigningKey } = require('apk_sign_ts');

  const zip = new AdmZip(baseApkPath);

  // Strip old signatures
  zip.getEntries().forEach(entry => {
    if (entry.entryName.startsWith('META-INF/') && 
       (entry.entryName.endsWith('.SF') || entry.entryName.endsWith('.RSA') || entry.entryName.endsWith('.DSA') || entry.entryName.endsWith('.MF'))) {
      zip.deleteFile(entry);
    }
  });

  // Patch resources.arsc for App Name
  let arscEntry = zip.getEntry('resources.arsc');
  if (arscEntry) {
    let arscBuffer = zip.readFile(arscEntry);
    let arscStr = arscBuffer.toString('binary');
    let patchedStr = arscStr.split('Smart WebView').join('DU Master App');
    patchedStr = patchedStr.split('SmartWebView').join('DU Admission');
    zip.updateFile('resources.arsc', Buffer.from(patchedStr, 'binary'));
  }

  // Generate DU Master icons from icon-512.png to replace any SWV launcher icons & splash
  const icon512Path = path.join(srcDir, 'assets/icons/icon-512.png');
  if (fs.existsSync(icon512Path)) {
    const tempDir = path.join(srcDir, '.temp_apk_icons');
    if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

    const iconMap = [
      { size: 48, adaptiveSize: 108, dir: 'res/mipmap-mdpi-v4' },
      { size: 72, adaptiveSize: 162, dir: 'res/mipmap-hdpi-v4' },
      { size: 96, adaptiveSize: 216, dir: 'res/mipmap-xhdpi-v4' },
      { size: 144, adaptiveSize: 324, dir: 'res/mipmap-xxhdpi-v4' },
      { size: 192, adaptiveSize: 432, dir: 'res/mipmap-xxxhdpi-v4' }
    ];

    iconMap.forEach(item => {
      const outWebp = path.join(tempDir, `ic_${item.size}.webp`);
      const outFgWebp = path.join(tempDir, `ic_fg_${item.adaptiveSize}.webp`);
      const outBgWebp = path.join(tempDir, `ic_bg_${item.adaptiveSize}.webp`);
      try {
        // Legacy launcher & round icons
        execSync(`ffmpeg -y -i "${icon512Path}" -vf "scale=${item.size}:${item.size}" -c:v libwebp -lossless 1 -frames:v 1 "${outWebp}" 2>/dev/null`);
        if (fs.existsSync(outWebp)) {
          const buf = fs.readFileSync(outWebp);
          ['ic_launcher.webp', 'ic_launcher_round.webp'].forEach(file => {
            const entryName = `${item.dir}/${file}`;
            if (zip.getEntry(entryName)) zip.updateFile(entryName, buf);
            else zip.addFile(entryName, buf);
          });
        }

        // Adaptive Icon Foreground (scaled to fit within 68% safe zone, centered on transparent canvas)
        const innerSize = Math.round(item.adaptiveSize * 0.68);
        execSync(`ffmpeg -y -i "${icon512Path}" -vf "scale=${innerSize}:${innerSize},pad=${item.adaptiveSize}:${item.adaptiveSize}:(ow-iw)/2:(oh-ih)/2:color=0x00000000" -c:v libwebp -lossless 1 -frames:v 1 "${outFgWebp}" 2>/dev/null`);
        if (fs.existsSync(outFgWebp)) {
          const fgBuf = fs.readFileSync(outFgWebp);
          const fgEntry = `${item.dir}/ic_launcher_foreground.webp`;
          if (zip.getEntry(fgEntry)) zip.updateFile(fgEntry, fgBuf);
          else zip.addFile(fgEntry, fgBuf);
        }

        // Adaptive Icon Background (rich DU crimson #8B0000)
        execSync(`ffmpeg -y -f lavfi -i "color=c=#8B0000:s=${item.adaptiveSize}x${item.adaptiveSize}" -c:v libwebp -lossless 1 -frames:v 1 "${outBgWebp}" 2>/dev/null`);
        if (fs.existsSync(outBgWebp)) {
          const bgBuf = fs.readFileSync(outBgWebp);
          const bgEntry = `${item.dir}/ic_launcher_background.webp`;
          if (zip.getEntry(bgEntry)) zip.updateFile(bgEntry, bgBuf);
          else zip.addFile(bgEntry, bgBuf);
        }
      } catch (e) {}
    });

    // Replace splash images with DU Master icon/splash
    const splashPng512 = fs.readFileSync(icon512Path);
    const splashEntries = [
      'assets/web/swv_splash.png',
      'assets/web/swv_splash_white.png',
      'res/raw/front_splash.png',
      'res/raw-night-v8/front_splash.png'
    ];
    splashEntries.forEach(entryName => {
      if (zip.getEntry(entryName)) {
        zip.updateFile(entryName, splashPng512);
      } else {
        zip.addFile(entryName, splashPng512);
      }
    });

    console.log("✅ Replaced launcher icons and splash screens with DU Master badge!");
  }

  // Inject standalone HTML assets + offline font/image assets for OTA-updated HTML/CSS
  const standaloneHtml = Buffer.from(html, 'utf8');
  zip.addFile('assets/index.html', standaloneHtml);
  zip.addFile('assets/web/index.html', standaloneHtml);
  zip.addFile('assets/web/offline.html', standaloneHtml);
  if (fs.existsSync(fontPath)) {
    zip.addFile('assets/assets/fonts/adorsho-lipi-v1.0.woff2', fs.readFileSync(fontPath));
  }
  if (fs.existsSync(creatorPhotoPath)) {
    zip.addFile('assets/assets/images/hameem_mahmud.jpg', fs.readFileSync(creatorPhotoPath));
  }

  const swvProps = [
    '# DU Admission Master App Configuration',
    'debug.mode=false',
    'app.url=file:///android_asset/index.html',
    'offline.url=file:///android_asset/index.html',
    'search.url=',
    'external.url.exception.list=',
    'feature.uploads=true',
    'feature.camera.uploads=true',
    'feature.multiple.uploads=true',
    'feature.copy.paste=true',
    'feature.pull.refresh=false',
    'feature.progress.bar=false',
    'feature.zoom=false',
    'feature.save.form=true',
    'feature.open.external.urls=false',
    'feature.chrome.tabs=false',
    'feature.exit.dialog=false',
    'permissions.on.launch=',
    'security.verify.ssl=false',
    'ui.orientation=1',
    'ui.layout=0',
    'ui.drawer.header=false',
    'ui.splash.extend=false',
    'plugins.enabled=JSInterfacePlugin,ToastPlugin',
    'plugins.playground.enabled=false',
    ''
  ].join('\n');

  zip.updateFile('assets/swv.properties', Buffer.from(swvProps, 'utf8'));

  const unsignedApkBuffer = zip.toBuffer();

  // Generate Key & Certificate
  const keys = forge.pki.rsa.generateKeyPair(2048);
  const rsaPrivateKey = forge.pki.privateKeyToAsn1(keys.privateKey);
  const privateKeyInfo = forge.pki.wrapRsaPrivateKey(rsaPrivateKey);
  const pkcs8Pem = forge.pki.privateKeyInfoToPem(privateKeyInfo);

  const cert = forge.pki.createCertificate();
  cert.publicKey = keys.publicKey;
  cert.serialNumber = '01' + Date.now();
  cert.validity.notBefore = new Date();
  cert.validity.notAfter = new Date();
  cert.validity.notAfter.setFullYear(cert.validity.notBefore.getFullYear() + 25);
  const attrs = [
    { name: 'commonName', value: 'DU Admission Master' },
    { name: 'organizationName', value: 'Hameem Mahmud' },
    { name: 'countryName', value: 'BD' }
  ];
  cert.setSubject(attrs);
  cert.setIssuer(attrs);
  cert.sign(keys.privateKey, forge.md.sha256.create());
  const certPem = forge.pki.certificateToPem(cert);

  const signingKey = SigningKey.fromPEM(pkcs8Pem, certPem);
  const signer = new ApkSigner({ signingKey });

  const { signedApk } = await signer.sign(new Uint8Array(unsignedApkBuffer));

  const apkDests = [
    path.join(localDownloads, 'DU_Admission_Master.apk'),
    path.join(localDownloads, 'ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা.apk'),
    path.join(localDownloads, 'New folder/DU_Admission_Master.apk'),
    path.join(localDownloads, 'New folder/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা.apk')
  ];

  if (isWin) {
    apkDests.push(
      'C:/Users/ASDI/Downloads/DU_Admission_Master.apk',
      'C:/Users/ASDI/Downloads/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা.apk',
      'C:/Users/ASDI/Downloads/New folder/DU_Admission_Master.apk',
      'C:/Users/ASDI/Downloads/New folder/ঢাকা_বিশ্ববিদ্যালয়_মেগা_ভর্তি_সহায়িকা.apk'
    );
  }

  apkDests.forEach(dest => {
    try {
      const dir = path.dirname(dest);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(dest, signedApk);
      console.log(`✅ Saved Real Android APK: ${dest} (${(fs.statSync(dest).size / 1024 / 1024).toFixed(2)} MB)`);
    } catch (err) {
      // Expected on different OS
    }
  });
}

generateAndroidApk().catch(e => console.warn('Could not generate APK:', e.message));
