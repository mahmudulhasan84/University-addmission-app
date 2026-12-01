const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';
const megaLib = require(path.join(srcDir, 'data', 'mega_book_library.js')).MEGA_BOOK_LIBRARY;
const existingPath = path.join(srcDir, 'data', 'chapter_drills.js');
let existing = {};
if (fs.existsSync(existingPath)) {
  try {
    existing = require(existingPath).CHAPTER_DRILLS || {};
  } catch (e) {}
}

console.log('Building high-yield admission drills for all 62 modules...');
