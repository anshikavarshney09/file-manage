
const express = require("express");
const router = express.Router();

const { upload } = require("../config/cloudinary.config");
const File = require("../models/file.model");
const authMiddleware = require("../middlewares/auth");
const { extractPdfText } = require("../services/pdf.service");
const { analyzeDocument } = require("../services/ai.service");

// LOGIN PAGE
router.get("/", (req, res) => {
    if (req.user) return res.redirect("/homepage");
    res.render("login");
});

// HOMEPAGE (SHOW FILES)
router.get("/homepage", authMiddleware, async (req, res) => {
    try {
        const userFiles = await File.find({ user: req.user.userId }).sort({ uploadedAt: -1 });

        res.render("homepage", {
            user: req.user,
            files: userFiles
        });
        
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading homepage");
    }
});

// UPLOAD ROUTE (CLOUDINARY + DB)
router.post(
    "/upload",
    authMiddleware,
    upload.single("file"),
    async (req, res) => {

        try {

            let summary = "";
            let keywords = [];
            let documentType = "Unknown";

          
            // Debug: print uploaded file details
            console.log(req.file);

           // Run AI only for PDFs
             if (req.file.mimetype.includes("pdf")) {

                console.log("Extracting PDF text...");

                const extractedText = await extractPdfText(req.file.path);

                if (extractedText.trim().length > 0) {

                    console.log("Generating AI summary...");

                    const aiResult = await analyzeDocument(extractedText);

                    summary = aiResult.summary;
                    keywords = aiResult.keywords;
                    documentType = aiResult.documentType;
                }
            }

            await File.create({
                originalName: req.file.originalname,
                url: req.file.path,
                publicId: req.file.filename,
                format: req.file.mimetype,
                resourceType: req.file.resource_type,

                summary,
                keywords,
                documentType,

                user: req.user.userId
            });

            res.redirect("/homepage");

        } catch (err) {

            console.error(err);

            res.status(500).send("Upload failed!");

        }

    }
);

module.exports = router;
