const fs = require('fs');

const htmlPath = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html';
let html = fs.readFileSync(htmlPath, 'utf8');

html = html.replace('মোবাইল নাম্বার (Phone):', 'Phone Number:');
html = html.replace('তোমার নাম (ঐচ্ছিক):', 'Full Name (Optional):');
html = html.replace('ফিরে যাও</button>', 'Back</button>');
html = html.replace('← অন্যান্য লগইন মাধ্যমে ফিরে যাও', '← Back to all sign in options');
html = html.replace('Full Name (নাম):', 'Full Name:');
html = html.replace('Username (ব্যবহারকারীর নাম):', 'Username:');
html = html.replace('Password (পাসওয়ার্ড):', 'Password:');
html = html.replace('মাস্টার কী (যেমন: du_admin_2026_master_key)', 'Admin Master Key (e.g. du_admin_2026_master_key)');
html = html.replace('🔍 নাম, ইউজারনেম বা ফোন নাম্বার দিয়ে খোঁজো...', '🔍 Search by student name, username or phone...');

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('✅ Updated index.html labels');
