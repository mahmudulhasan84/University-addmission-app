const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

async function capture() {
  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  if (!fs.existsSync(chromePath)) {
    console.error('Chrome not found at', chromePath);
    return;
  }

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });

  const targetFile = 'file:///' + path.resolve('C:/Users/ASDI/.gemini/antigravity/scratch/du-admission-master/index.html').replace(/\\/g, '/');
  console.log('Navigating to', targetFile);
  await page.goto(targetFile, { waitUntil: 'networkidle0' });

  const artifactDir = 'C:/Users/ASDI/.gemini/antigravity/brain/444a7945-12f1-4d3f-b495-ac9f045050a4';

  // 1. Screenshot of clean Routine view (Light mode / default)
  const routinePic = path.join(artifactDir, 'verify_clean_routine_375.png');
  await page.screenshot({ path: routinePic });
  console.log('Saved:', routinePic);

  // 2. Switch to Books view
  await page.evaluate(() => {
    App.switchMode('library');
  });
  await new Promise(r => setTimeout(r, 600));

  const booksPic = path.join(artifactDir, 'verify_clean_books_375.png');
  await page.screenshot({ path: booksPic });
  console.log('Saved:', booksPic);

  // 3. Switch to Slides tab inside Books
  await page.evaluate(() => {
    App.setStoryViewTab('slides');
  });
  await new Promise(r => setTimeout(r, 600));

  const slidesPic = path.join(artifactDir, 'verify_clean_slides_375.png');
  await page.screenshot({ path: slidesPic });
  console.log('Saved:', slidesPic);

  await browser.close();
  console.log('All screenshots captured successfully!');
}

capture().catch(console.error);
