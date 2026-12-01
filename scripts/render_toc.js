const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const pdfPath = 'D:\\Mahmud\\Pdf file\\Addmission Test\\New folder (2)\\সাহিত্য পাঠ(একাদশ-দ্বাদশ শ্রেণি-2026 .pdf';

async function test() {
    const buf = fs.readFileSync(pdfPath);
    const parser = new PDFParse({ data: buf });
    console.log('Rendering screenshot for page 3...');
    const result = await parser.getScreenshot({
        firstPage: 3,
        lastPage: 6,
        imageBuffer: true,
        scale: 1.0
    });
    console.log('Screenshots count:', result.pages.length);
    result.pages.forEach((p, idx) => {
        const outPath = `scripts/page_${p.pageNumber}.png`;
        fs.writeFileSync(outPath, Buffer.from(p.data));
        console.log(`Saved ${outPath}, size: ${p.data.length}`);
    });
}
test().catch(console.error);
