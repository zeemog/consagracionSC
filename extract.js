const fs = require('fs');
const pdfjsLib = require('pdfjs-dist/legacy/build/pdf.js');

async function extractPDF() {
    const data = new Uint8Array(fs.readFileSync('Consagracion-al-Sagrado-Corazon-2023.pdf'));
    const doc = await pdfjsLib.getDocument({ data }).promise;
    
    let fullText = '';
    console.log('Total pages:', doc.numPages);
    
    for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items.map(item => item.str).join(' ');
        fullText += `\n--- PAGE ${i} ---\n` + pageText + '\n';
    }
    
    fs.writeFileSync('pdf_full_text.txt', fullText, 'utf-8');
    console.log('Text length:', fullText.length);
    console.log('Done!');
}

extractPDF().catch(err => console.error(err));
