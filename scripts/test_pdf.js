const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const pdfPath = 'D:\\Mahmud\\Pdf file\\Addmission Test\\New folder (2)\\সাহিত্য পাঠ(একাদশ-দ্বাদশ শ্রেণি-2026 .pdf';

async function test() {
    const buf = fs.readFileSync(pdfPath);
    const parser = new PDFParse({ data: buf });
    const doc = await parser.load();
    const page = await doc.getPage(5);
    const ops = await page.getOperatorList();
    console.log('Ops fnArray length:', ops.fnArray.length);
    console.log('Sample ops:', ops.fnArray.slice(0, 20));
}
test().catch(console.error);
