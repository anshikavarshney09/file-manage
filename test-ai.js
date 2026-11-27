require("dotenv").config();

const { analyzeDocument } = require("./services/ai.service");

(async () => {
    try {
        const result = await analyzeDocument(`
        Anshika Varshney is a B.Tech Computer Engineering student.
        She has skills in Node.js, Express.js, MongoDB and Cloudinary.
        She developed a File Management System.
        `);

        console.log(result);
    } catch (err) {
        console.error(err);
    }
})();