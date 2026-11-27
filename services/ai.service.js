const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

async function analyzeDocument(text) {
    try {

        const prompt = `
You are an AI document analyzer.

Return ONLY valid JSON.

{
  "summary": "Short summary in 2-3 sentences",
  "keywords": ["keyword1","keyword2","keyword3"],
  "documentType":"Resume / Notes / Assignment / Research Paper / Invoice / Other"
}

Document:

${text}
`;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });

        const cleaned = response.text
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(cleaned);

    } catch (error) {
        console.error("Gemini Error:", error.message);

        return {
            summary: "",
            keywords: [],
            documentType: "Unknown"
        };
    }
}

module.exports = {
    analyzeDocument
};