// ==========================================================================
// Comprehensive Security, Social Auth & Admin Database Test Suite
// ==========================================================================

const http = require('http');
const assert = require('assert');
const path = require('path');
const fs = require('fs');

// Require server module
const { server, serverDB, loadServerDB, saveServerDB, checkRateLimit } = require('./server.js');

const TEST_PORT = 4125;

function makeRequest(method, path, body = null, headers = {}) {
  return new Promise((resolve, reject) => {
    const reqHeaders = { ...headers };
    let postData = null;
    if (body) {
      postData = JSON.stringify(body);
      reqHeaders['Content-Type'] = 'application/json';
      reqHeaders['Content-Length'] = Buffer.byteLength(postData);
    }

    const req = http.request({
      hostname: '127.0.0.1',
      port: TEST_PORT,
      path,
      method,
      headers: reqHeaders
    }, (res) => {
      let rawData = '';
      res.on('data', chunk => rawData += chunk);
      res.on('end', () => {
        let json = null;
        try {
          json = JSON.parse(rawData);
        } catch (e) {
          json = rawData;
        }
        resolve({
          statusCode: res.statusCode,
          headers: res.headers,
          body: json
        });
      });
    });

    req.on('error', reject);
    if (postData) req.write(postData);
    req.end();
  });
}

async function runTests() {
  console.log("==========================================================================");
  console.log("🛡️  STARTING COMPREHENSIVE SECURITY, SOCIAL AUTH & ADMIN TEST SUITE");
  console.log("==========================================================================\n");

  const testServer = http.createServer(server.listeners('request')[0]);
  await new Promise(resolve => testServer.listen(TEST_PORT, '127.0.0.1', resolve));
  console.log(`✅ Test server running on http://127.0.0.1:${TEST_PORT}\n`);

  let passed = 0;
  let failed = 0;

  async function test(name, fn) {
    try {
      await fn();
      console.log(`  ✅ [PASS] ${name}`);
      passed++;
    } catch (err) {
      console.error(`  ❌ [FAIL] ${name}:`, err.message);
      failed++;
    }
  }

  // 1. Security Headers Test
  await test("1. Security Headers (CSP, X-Content-Type-Options, X-Frame-Options)", async () => {
    const res = await makeRequest('GET', '/api/status');
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.headers['x-content-type-options'], 'nosniff');
    assert.strictEqual(res.headers['x-frame-options'], 'SAMEORIGIN');
    assert.ok(res.headers['content-security-policy'], "CSP header missing");
    assert.ok(res.headers['content-security-policy'].includes("default-src"));
  });

  // 2. Prototype Pollution Protection
  await test("2. Prototype Pollution Payload Sanitization", async () => {
    const res = await makeRequest('POST', '/api/register', {
      username: 'security_test_user',
      password: 'password123',
      __proto__: { polluted: true }
    });
    assert.ok(res.statusCode === 201 || res.statusCode === 409);
    assert.strictEqual(Object.prototype.polluted, undefined, "Prototype pollution detected!");
  });

  // 3. Google Social Auth
  let googleToken = null;
  await test("3. Google Social Auth Registration & Login (/api/auth/google)", async () => {
    const res = await makeRequest('POST', '/api/auth/google', {
      email: 'student_google@example.com',
      name: 'হামিম মাহমুদ গুগল',
      googleId: 'gid_1234567890',
      picture: 'https://example.com/photo.jpg'
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token, "Token missing in Google auth");
    assert.strictEqual(res.body.user.authProvider, 'google');
    assert.strictEqual(res.body.user.displayName, 'হামিম মাহমুদ গুগল');
    googleToken = res.body.token;
  });

  // 4. Facebook Social Auth
  let fbToken = null;
  await test("4. Facebook Social Auth Registration & Login (/api/auth/facebook)", async () => {
    const res = await makeRequest('POST', '/api/auth/facebook', {
      email: 'student_fb@example.com',
      name: 'সাদিয়া ইসলাম ফেসবুক',
      facebookId: 'fbid_9876543210'
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token, "Token missing in Facebook auth");
    assert.strictEqual(res.body.user.authProvider, 'facebook');
    assert.strictEqual(res.body.user.displayName, 'সাদিয়া ইসলাম ফেসবুক');
    fbToken = res.body.token;
  });

  // 5a. Direct Phone Auth: Login / Register without OTP
  let directPhoneToken = null;
  const directPhone = '01899998888';
  await test("5a. Direct Phone Auth: No-OTP Instant Registration & Login (/api/auth/phone)", async () => {
    const res = await makeRequest('POST', '/api/auth/phone', {
      phone: directPhone,
      displayName: 'হামিম মাহমুদ ফোন'
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token, "Token missing in direct phone login");
    assert.strictEqual(res.body.user.authProvider, 'phone');
    assert.strictEqual(res.body.user.phone, directPhone);
    assert.strictEqual(res.body.user.displayName, 'হামিম মাহমুদ ফোন');
    directPhoneToken = res.body.token;
  });

  // 5b. Phone Auth: Send OTP (Legacy backward-compatible API)
  let otpReceived = null;
  const testPhone = '01712345678';
  await test("5b. Phone Auth: Send OTP (/api/auth/phone/send-otp)", async () => {
    const res = await makeRequest('POST', '/api/auth/phone/send-otp', {
      phone: testPhone
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.debugOtp, "debugOtp should be present in development/self-host mode");
    assert.strictEqual(res.body.debugOtp.length, 6);
    otpReceived = res.body.debugOtp;
  });

  // 6. Phone Auth: Verify OTP
  let phoneToken = null;
  await test("6. Phone Auth: Verify OTP & Login (/api/auth/phone/verify-otp)", async () => {
    const res = await makeRequest('POST', '/api/auth/phone/verify-otp', {
      phone: testPhone,
      otp: otpReceived,
      displayName: 'রহিম চৌধুরী ফোন'
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.token, "Token missing in phone verify");
    assert.strictEqual(res.body.user.authProvider, 'phone');
    assert.strictEqual(res.body.user.phone, testPhone);
    phoneToken = res.body.token;
  });

  // 7. Admin Authorization Guard (Unauthorized Access Blocked)
  await test("7. Admin Authorization Guard: Unauthorized Access Blocked (403)", async () => {
    const res = await makeRequest('GET', '/api/admin/users');
    assert.strictEqual(res.statusCode, 403);
    assert.strictEqual(res.body.success, false);
  });

  // 8. Admin Setup & Login (PBKDF2 Username + Password, No Master Key)
  let adminToken = null;
  await test("8. Admin Setup & Login with PBKDF2 (/api/admin/setup + /api/admin/login)", async () => {
    serverDB.adminConfig = null;
    const setupRes = await makeRequest('POST', '/api/admin/setup', {
      username: 'hameem_test_admin',
      password: 'TestAdminPassword2026!'
    });
    assert.strictEqual(setupRes.statusCode, 200);
    assert.strictEqual(setupRes.body.success, true);

    const res = await makeRequest('POST', '/api/admin/login', {
      username: 'hameem_test_admin',
      password: 'TestAdminPassword2026!'
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.adminToken, "adminToken missing");
    assert.strictEqual(res.body.role, 'admin');
    adminToken = res.body.adminToken;
  });

  // 9. Admin Users Database Retrieval (/api/admin/users)
  await test("9. Admin Users Database Retrieval with Metrics (/api/admin/users)", async () => {
    const res = await makeRequest('GET', '/api/admin/users', null, {
      'Authorization': `Bearer ${adminToken}`
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(Array.isArray(res.body.users), "users should be an array");
    assert.ok(res.body.users.length >= 3, "should list registered google, fb, and phone users");

    const googleUser = res.body.users.find(u => u.authProvider === 'google');
    assert.ok(googleUser, "Google user not found in admin list");
    assert.ok(googleUser.metrics, "User metrics missing in admin list");
    assert.strictEqual(typeof googleUser.metrics.completedDaysCount, 'number');
  });

  // 10. Admin Platform Stats (/api/admin/stats)
  await test("10. Admin Platform Stats Analytics (/api/admin/stats)", async () => {
    const res = await makeRequest('GET', '/api/admin/stats', null, {
      'Authorization': `Bearer ${adminToken}`
    });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.success, true);
    assert.ok(res.body.totalUsers >= 3, "totalUsers metric missing");
    assert.ok(res.body.providerDistribution, "providerDistribution missing");
    assert.ok(res.body.providerDistribution.google >= 1);
    assert.ok(res.body.providerDistribution.facebook >= 1);
    assert.ok(res.body.providerDistribution.phone >= 1);
  });

  // 11. Admin User Deletion (/api/admin/user/delete)
  await test("11. Admin User Deletion (/api/admin/user/delete)", async () => {
    const delRes = await makeRequest('POST', '/api/admin/user/delete', {
      username: 'security_test_user'
    }, {
      'Authorization': `Bearer ${adminToken}`
    });
    assert.strictEqual(delRes.statusCode, 200);
    assert.strictEqual(delRes.body.success, true);

    // Verify it is gone
    const checkRes = await makeRequest('GET', '/api/admin/users', null, {
      'Authorization': `Bearer ${adminToken}`
    });
    const found = checkRes.body.users.find(u => u.username === 'security_test_user');
    assert.strictEqual(found, undefined, "User should be deleted from DB");
  });

  // 12. Rate Limiting Verification
  await test("12. Rate Limiting Verification (Returns 429 when quota exceeded)", async () => {
    const spoofIp = '198.51.100.99';
    let limited = false;
    for (let i = 0; i < 45; i++) {
      const allowed = checkRateLimit(spoofIp, true);
      if (!allowed) {
        limited = true;
        break;
      }
    }
    assert.strictEqual(limited, true, "Rate limit should throttle excessive auth requests");
  });

  // 13. Static File Serving with CSP & Security Headers
  await test("13. Static File Serving with CSP & Traversal Prevention", async () => {
    // Normal file
    const resIndex = await makeRequest('GET', '/index.html');
    assert.strictEqual(resIndex.statusCode, 200);
    assert.ok(resIndex.headers['content-security-policy'], "Static file missing CSP");

    // Traversal attack prevention
    const resTraversal = await makeRequest('GET', '/../../../../Windows/win.ini');
    assert.ok(resTraversal.statusCode === 404 || resTraversal.statusCode === 403, "Directory traversal was not blocked");
  });

  testServer.close();

  console.log("\n==========================================================================");
  console.log(`📊 TEST RESULTS: ${passed} PASSED, ${failed} FAILED`);
  console.log("==========================================================================");

  if (failed > 0) {
    process.exit(1);
  }
  process.exit(0);
}

runTests().catch(err => {
  console.error("Test execution failed:", err);
  process.exit(1);
});
