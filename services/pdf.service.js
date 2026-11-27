const axios = require("axios");
const pdfParse = require("pdf-parse");

async function extractPdfText(pdfUrl) {
    try {
        // Download PDF from Cloudinary
        const response = await axios.get(pdfUrl, {
            responseType: "arraybuffer",
        });

        // Extract text
        const pdf = await pdfParse(response.data);

        return pdf.text;

    } catch (error) {
        console.error("PDF Extraction Error:", error.message);
        return "";
    }
}

module.exports = {
    extractPdfText,
};