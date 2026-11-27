const axios = require("axios");
const { PDFParse } = require("pdf-parse");

async function extractPdfText(pdfUrl) {
    try {
        const response = await axios.get(pdfUrl, {
            responseType: "arraybuffer",
        });

        const parser = new PDFParse({ data: response.data });
        const result = await parser.getText();
        await parser.destroy();

        return result.text;

    } catch (error) {
        console.error("PDF Extraction Error:", error.message);
        return "";
    }
}

module.exports = { extractPdfText };