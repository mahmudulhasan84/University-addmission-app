const { PDFParse } = require('pdf-parse');
const fs = require('fs');

const pdfPath = 'D:\\Mahmud\\Pdf file\\Addmission Test\\New folder (2)\\সাহিত্য পাঠ(একাদশ-দ্বাদশ শ্রেণি-2026 .pdf';

async function test() {
    const buf = fs.readFileSync(pdfPath);
    const parser = new PDFParse({ data: buf });
    await parser.load();
    const info = await parser.getInfo();
    console.log('Outline length:', info.outline ? info.outline.length : 0);
    if (info.outline) {
        info.outline.slice(0, 10).forEach((item, i) => {
            console.log(i, item.title, item.dest);
        });
    }
}
test().catch(console.error);
