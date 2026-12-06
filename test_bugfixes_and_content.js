// test_bugfixes_and_content.js
// Automated verification suite for DU Admission Master Bug Fixes and Content Inconsistencies

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const http = require('http');

console.log('🧪 Starting Bug Fixes and Content Verification Suite...\n');

let passedTests = 0;
let totalTests = 0;

function it(desc, fn) {
    totalTests++;
    try {
        fn();
        console.log(`  ✅ PASS: ${desc}`);
        passedTests++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${desc}`);
        console.error(`     ${err.message}`);
        throw err;
    }
}

async function itAsync(desc, fn) {
    totalTests++;
    try {
        await fn();
        console.log(`  ✅ PASS: ${desc}`);
        passedTests++;
    } catch (err) {
        console.error(`  ❌ FAIL: ${desc}`);
        console.error(`     ${err.message}`);
        throw err;
    }
}

(async () => {
    // -------------------------------------------------------------
    // 1. Brand Logo Accidental Exit
    // -------------------------------------------------------------
    console.log('\n--- 1. Brand Logo Accidental Exit ---');
    it('index.html brand section does NOT trigger resetFilters()', () => {
        const indexHtml = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
        const brandMatch = indexHtml.match(/<div class="brand-section"[^>]*>/);
        assert(brandMatch, 'Brand section element found');
        assert(!brandMatch[0].includes('App.resetFilters()'), 'brand-section should not call App.resetFilters()');
        assert(brandMatch[0].includes('window.scrollTo') || !brandMatch[0].includes('onclick'), 'brand-section has safe handler or no disruptive click handler');
    });

    // -------------------------------------------------------------
    // 2. Chapter Navigation Boundary Jump Bug & Slide Back Navigation
    // -------------------------------------------------------------
    console.log('\n--- 2. Chapter Navigation Boundary Jump & Slide Back Navigation ---');
    it('app.js defines returnFromSlide and syncs library subCategory / paper on navigation', () => {
        const appJs = fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf8');
        assert(appJs.includes('returnFromSlide'), 'app.js defines returnFromSlide');
        assert(appJs.includes('slideReturnMode'), 'app.js manages state.slideReturnMode');
        assert(appJs.includes('targetModule.subCategory') || appJs.includes('targetMod.subCategory'), 'app.js updates subCategory when jumping modules');
        assert(appJs.includes('targetModule.paper') || appJs.includes('targetMod.paper'), 'app.js updates paper when jumping modules');
        assert(!appJs.includes('All Books (62 Chapters)'), 'app.js does not hardcode outdated 62 chapters count');
        assert(!appJs.includes('বাংলা বিচিত্রা (২২)'), 'app.js does not hardcode outdated 22 chapters count');
    });

    // -------------------------------------------------------------
    // 3. TTS Crash on Lecture Slides
    // -------------------------------------------------------------
    console.log('\n--- 3. Speech Synthesis Runtime Crash (TTS) ---');
    it('speakCurrentQuestion handles lecture slides safely without reading undefined options', () => {
        const appJs = fs.readFileSync(path.join(__dirname, 'js', 'app.js'), 'utf8');
        assert(appJs.includes('q.type === "lecture"') || appJs.includes("q.type === 'lecture'"), 'speakCurrentQuestion checks for lecture type');
        assert(appJs.includes('highlightsText') || appJs.includes('highlights'), 'speakCurrentQuestion handles lecture highlights safely');
        assert(appJs.includes('q.options && q.options[q.answer]'), 'speakCurrentQuestion guards options access');
        assert(appJs.includes('replace(/<[^>]+>/g') || appJs.includes('replace(/<[^>]*>/g'), 'speakCurrentQuestion strips HTML tags before speaking');
    });

    // -------------------------------------------------------------
    // 4. Server Security & Direct DB Protection
    // -------------------------------------------------------------
    console.log('\n--- 4. Server Security & Database Protection Code Inspection ---');
    it('server.js blocks .json, server.js, and .bat while allowing manifest.json', () => {
        const serverJs = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');
        assert(serverJs.includes('403'), 'server.js responds with 403 for blocked files');
        assert(serverJs.includes('manifest.json'), 'server.js whitelist includes manifest.json');
        assert(!serverJs.includes("'admin123'"), 'server.js does not contain hardcoded admin123 backdoor password');
        assert(!serverJs.includes('"admin123"'), 'server.js does not contain hardcoded admin123 backdoor password');
        assert(!serverJs.includes("'hameem2026'"), 'server.js does not contain hardcoded hameem2026 backdoor password');
        assert(!serverJs.includes('"hameem2026"'), 'server.js does not contain hardcoded hameem2026 backdoor password');
    });

    it('admin_portal.html does not contain hardcoded backdoor passwords', () => {
        const adminHtml = fs.readFileSync(path.join(__dirname, 'admin_portal.html'), 'utf8');
        assert(!adminHtml.includes('admin123'), 'admin_portal.html does not contain admin123');
        assert(!adminHtml.includes('hameem2026'), 'admin_portal.html does not contain hameem2026');
    });

    // -------------------------------------------------------------
    // 5. Content Consistency: Routine Data
    // -------------------------------------------------------------
    console.log('\n--- 5. Routine Data & Module Alignment ---');
    it('routine_data.js has 20 days with consistent titles matching topics', () => {
        // Load routine data
        const routineContent = fs.readFileSync(path.join(__dirname, 'data', 'routine_data.js'), 'utf8');
        const sandbox = {};
        const runInSandbox = new Function('window', routineContent + '; return ROUTINE_DATA;');
        const ROUTINE_DATA = runInSandbox(sandbox);

        assert(Array.isArray(ROUTINE_DATA), 'ROUTINE_DATA is an array');
        assert.strictEqual(ROUTINE_DATA.length, 20, 'ROUTINE_DATA has 20 days');

        // Day 1 check
        const day1 = ROUTINE_DATA[0];
        assert.strictEqual(day1.day, 1);
        assert(day1.title.includes('অপরিচিতা'), 'Day 1 title mentions অপরিচিতা');
        assert(day1.bangla && day1.bangla.topic.includes('অপরিচিতা'), 'Day 1 bangla topic mentions অপরিচিতা');
        assert(day1.english && day1.english.topic.includes('Unit 1'), 'Day 1 english topic mentions Unit 1');

        // Day 2 check
        const day2 = ROUTINE_DATA[1];
        assert.strictEqual(day2.day, 2);
        assert(day2.title.includes('বিলাসী'), 'Day 2 title mentions বিলাসী');
        assert(day2.bangla && day2.bangla.topic.includes('বিলাসী'), 'Day 2 bangla topic mentions বিলাসী');
        assert(day2.english && day2.english.topic.includes('Unit 2'), 'Day 2 english topic mentions Unit 2');

        // Check all 20 days
        for (let i = 0; i < ROUTINE_DATA.length; i++) {
            const d = ROUTINE_DATA[i];
            assert.strictEqual(d.day, i + 1);
            assert(d.title && d.title.length > 0, `Day ${d.day} has non-empty title`);
            assert(d.bangla && d.bangla.topic, `Day ${d.day} has bangla topic`);
            assert(d.english && d.english.topic, `Day ${d.day} has english topic`);
            assert(d.gk && d.gk.topic, `Day ${d.day} has gk topic`);
            assert(Array.isArray(d.dayQuizIds) && d.dayQuizIds.length > 0, `Day ${d.day} has dayQuizIds`);
        }
    });

    // -------------------------------------------------------------
    // 6. Content Consistency: Mega Book Library (GK Subcategories & July Revolution)
    // -------------------------------------------------------------
    console.log('\n--- 6. Mega Book Library GK Subcategories & July Revolution ---');
    it('mega_book_library.js has July Revolution in mod_gk_10 and correct subCategories for GK modules', () => {
        const megaContent = fs.readFileSync(path.join(__dirname, 'data', 'mega_book_library.js'), 'utf8');
        const sandbox = {};
        const runInSandbox = new Function('window', megaContent + '; return MEGA_BOOK_LIBRARY;');
        const MEGA_BOOK_LIBRARY = runInSandbox(sandbox);

        assert(MEGA_BOOK_LIBRARY && Array.isArray(MEGA_BOOK_LIBRARY.modules), 'MEGA_BOOK_LIBRARY.modules is an array');
        assert.strictEqual(MEGA_BOOK_LIBRARY.modules.length, 74, 'MEGA_BOOK_LIBRARY has 74 modules');

        const gk10 = MEGA_BOOK_LIBRARY.modules.find(m => m.id === 'mod_gk_10');
        assert(gk10, 'mod_gk_10 exists');
        assert(gk10.title.includes('জুলাই') || gk10.title.includes('সংবিধান'), 'mod_gk_10 title mentions July Revolution or Constitution');
        assert.strictEqual(gk10.subCategory, 'bangladesh', 'mod_gk_10 is in bangladesh subCategory');

        // Verify lecture slides in gk10 contain July Revolution topics
        const lectureSlides = gk10.slides.filter(s => s.type === 'lecture');
        assert(lectureSlides.length >= 4, 'mod_gk_10 has at least 4 lecture slides');
        const julySlide = lectureSlides.find(s => 
            (s.title && s.title.includes('জুলাই')) || 
            (s.subtitle && s.subtitle.includes('জুলাই')) || 
            (s.highlights && s.highlights.some(h => h.includes('আবু সাঈদ') || h.includes('মুগ্ধ') || h.includes('ইউনূস')))
        );
        assert(julySlide, 'mod_gk_10 contains dedicated lecture slide on July Revolution');

        // Verify MCQs in gk10 contain July Revolution questions
        const mcqSlides = gk10.slides.filter(s => s.type !== 'lecture' || s.question);
        assert(mcqSlides.length > 0, 'mod_gk_10 has MCQs');
        const julyMcq = mcqSlides.find(q => {
            const txt = (q.question || q.q || '') + (q.explanation || '');
            return txt.includes('জুলাই') || txt.includes('আবু সাঈদ') || txt.includes('ইউনূস') || txt.includes('অন্তর্বর্তী');
        });
        assert(julyMcq, 'mod_gk_10 has MCQs on July Revolution');

        // Verify mod_gk_11, mod_gk_15, mod_gk_16 subCategory === 'bangladesh'
        const gk11 = MEGA_BOOK_LIBRARY.modules.find(m => m.id === 'mod_gk_11');
        assert.strictEqual(gk11.subCategory, 'bangladesh', 'mod_gk_11 (মেগা প্রকল্প) is bangladesh');

        const gk15 = MEGA_BOOK_LIBRARY.modules.find(m => m.id === 'mod_gk_15');
        assert.strictEqual(gk15.subCategory, 'bangladesh', 'mod_gk_15 (শাসনব্যবস্থা ও সংসদ) is bangladesh');

        const gk16 = MEGA_BOOK_LIBRARY.modules.find(m => m.id === 'mod_gk_16');
        assert.strictEqual(gk16.subCategory, 'bangladesh', 'mod_gk_16 (নদ-নদী ও ভৌগোলিক পরিচিতি) is bangladesh');
    });

    // -------------------------------------------------------------
    // 7. Content Consistency: Chapter Drills Complete Coverage (74 Modules)
    // -------------------------------------------------------------
    console.log('\n--- 7. Chapter Drills Completeness (74 Modules) ---');
    it('chapter_drills.js contains all 74 modules with MCQs and Model Written questions', () => {
        const drillsContent = fs.readFileSync(path.join(__dirname, 'data', 'chapter_drills.js'), 'utf8');
        const sandbox = {};
        const runInSandbox = new Function('window', drillsContent + '; return CHAPTER_DRILLS;');
        const CHAPTER_DRILLS = runInSandbox(sandbox);

        const keys = Object.keys(CHAPTER_DRILLS);
        assert.strictEqual(keys.length, 74, `CHAPTER_DRILLS has 74 modules (got ${keys.length})`);

        // Check that modules mod_bn_23 to mod_bn_34 exist and have mcqs + written questions
        for (let i = 23; i <= 34; i++) {
            const modId = `mod_bn_${i}`;
            assert(CHAPTER_DRILLS[modId], `CHAPTER_DRILLS contains ${modId}`);
            const drill = CHAPTER_DRILLS[modId];
            assert(Array.isArray(drill.mcqs) && drill.mcqs.length >= 4, `${modId} has at least 4 MCQs`);
            assert(Array.isArray(drill.written) && drill.written.length >= 2, `${modId} has at least 2 written questions`);

            // Verify structure of written questions
            drill.written.forEach((w, idx) => {
                assert(w.q && w.q.trim().length > 0, `${modId} written question ${idx} has prompt`);
                assert((w.a || w.model_answer) && (w.a || w.model_answer).trim().length > 0, `${modId} written question ${idx} has model answer`);
            });
        }
    });

    // -------------------------------------------------------------
    // 8. Server HTTP Live Test
    // -------------------------------------------------------------
    console.log('\n--- 8. Server Live HTTP Security Endpoint Verification ---');
    const { server, serverDB } = require('./server.js');

    await new Promise((resolve, reject) => {
        server.listen(0, '127.0.0.1', () => resolve());
    });

    const testPort = server.address().port;

    function makeRequest(reqPath, method = 'GET', body = null) {
        return new Promise((resolve, reject) => {
            const options = {
                hostname: '127.0.0.1',
                port: testPort,
                path: reqPath,
                method: method,
                headers: {}
            };
            if (body) {
                options.headers['Content-Type'] = 'application/json';
                options.headers['Content-Length'] = Buffer.byteLength(body);
            }
            const req = http.request(options, (res) => {
                let data = '';
                res.on('data', chunk => data += chunk);
                res.on('end', () => {
                    resolve({ statusCode: res.statusCode, headers: res.headers, body: data });
                });
            });
            req.on('error', reject);
            if (body) req.write(body);
            req.end();
        });
    }

    await itAsync('Direct request to /data/server_db.json returns 403 Forbidden', async () => {
        const res = await makeRequest('/data/server_db.json');
        assert.strictEqual(res.statusCode, 403, `Expected 403, got ${res.statusCode}`);
    });

    await itAsync('Direct request to /server.js returns 403 Forbidden', async () => {
        const res = await makeRequest('/server.js');
        assert.strictEqual(res.statusCode, 403, `Expected 403, got ${res.statusCode}`);
    });

    await itAsync('Direct request to /Start_Server.bat returns 403 Forbidden', async () => {
        const res = await makeRequest('/Start_Server.bat');
        assert.strictEqual(res.statusCode, 403, `Expected 403, got ${res.statusCode}`);
    });

    await itAsync('Request to /manifest.json is NOT blocked (status 200)', async () => {
        const res = await makeRequest('/manifest.json');
        assert.strictEqual(res.statusCode, 200, `Expected 200, got ${res.statusCode}`);
    });

    await itAsync('Admin login rejects backdoor passwords and removed hardcoded master key', async () => {
        const res1 = await makeRequest('/api/admin/login', 'POST', JSON.stringify({ adminKey: 'admin123' }));
        assert.strictEqual(res1.statusCode, 401, 'admin123 must be rejected with 401');

        const res2 = await makeRequest('/api/admin/login', 'POST', JSON.stringify({ username: 'admin', password: 'hameem2026' }));
        assert.strictEqual(res2.statusCode, 401, 'hameem2026 must be rejected with 401');

        const res3 = await makeRequest('/api/admin/login', 'POST', JSON.stringify({ adminKey: 'du_admin_2026_master_key' }));
        assert.strictEqual(res3.statusCode, 401, 'Removed hardcoded master key must be rejected with 401');
    });

    await itAsync('Direct request to dotfiles (e.g. /.env) returns 403 Forbidden', async () => {
        const res = await makeRequest('/.env');
        assert.strictEqual(res.statusCode, 403, `Expected 403, got ${res.statusCode}`);
    });

    await itAsync('Admin setup strictly rejects unauthorized setup requests when already configured', async () => {
        serverDB.adminConfig = { username: 'existing_admin', salt: 's', passwordHash: 'h' };
        const res = await makeRequest('/api/admin/setup', 'POST', JSON.stringify({ username: 'hacker', password: 'password123' }));
        assert.strictEqual(res.statusCode, 403, `Expected 403, got ${res.statusCode}`);
    });

    await itAsync('Admin first-time setup succeeds and issues adminToken', async () => {
        serverDB.adminConfig = null;
        const res = await makeRequest('/api/admin/setup', 'POST', JSON.stringify({ username: 'admin', password: 'newSecurePassword2026' }));
        assert.strictEqual(res.statusCode, 200, `Expected 200, got ${res.statusCode}`);
        const data = JSON.parse(res.body);
        assert(data.adminToken, 'Admin setup returned adminToken');
    });

    await itAsync('Admin login succeeds with configured username and password', async () => {
        const res = await makeRequest('/api/admin/login', 'POST', JSON.stringify({ username: 'admin', password: 'newSecurePassword2026' }));
        assert.strictEqual(res.statusCode, 200, `Expected 200, got ${res.statusCode}`);
        const data = JSON.parse(res.body);
        assert(data.adminToken, 'Admin login returned adminToken');
    });

    server.close();

    console.log(`\n🎉 Verification Complete: ${passedTests}/${totalTests} tests passed successfully!\n`);
})().catch(err => {
    console.error('Test suite failed:', err);
    process.exit(1);
});
