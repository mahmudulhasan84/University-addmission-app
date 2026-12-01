const fs = require('fs');
const path = require('path');

const srcDir = 'C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master';
const existingDrills = require(path.join(srcDir, 'data', 'chapter_drills.js')).CHAPTER_DRILLS;
const megaLib = require(path.join(srcDir, 'data', 'mega_book_library.js')).MEGA_BOOK_LIBRARY;

// Comprehensive topic questions mapping for all 62 modules
const fullBank = {};

// Copy over existing
for (const k in existingDrills) {
  fullBank[k] = {
    mcqs: [...(existingDrills[k].mcqs || [])],
    written: [...(existingDrills[k].written || [])]
  };
}

console.log('Existing bank loaded with', Object.keys(fullBank).length, 'modules');
