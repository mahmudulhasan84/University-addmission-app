const { PDFParse } = require('pdf-parse');
const fs = require('fs');
const pdfPath = 'D:\\Mahmud\\Pdf file\\Addmission Test\\Joykoli_Bangla_Bichitra.pdf';

async function test() {
    const buf = fs.readFileSync(pdfPath);
    const parser = new PDFParse({ data: buf });
    const doc = await parser.load();
    console.log('Joykoli numPages:', doc.numPages);
    for (let p = 1; p <= 15; p++) {
        const page = await doc.getPage(p);
        const textContent = await page.getTextContent();
        const str = textContent.items.map(it => it.str).join(' ').trim();
        if (str.length > 0) {
            console.log(`Page ${p} has text (${str.length}):`, str.substring(0, 100));
        }
        page.cleanup();
    }
}
test().catch(console.error);
