
const express = require("express");
const router = express.Router();
const axios = require("axios");

const { upload } = require("../config/cloudinary.config");
const File = require("../models/file.model");
const authMiddleware = require("../middlewares/auth");

const { extractPdfText } = require("../services/pdf.service");
const { analyzeDocument } = require("../services/ai.service");

// LOGIN PAGE
router.get("/", (req, res) => {
    if (req.user) {
        return res.redirect("/homepage");
    }
    res.render("login");
});

// HOMEPAGE
router.get("/homepage", authMiddleware, async (req, res) => {
    try {
        const userFiles = await File.find({
            user: req.user.userId
        }).sort({ uploadedAt: -1 });

        res.render("homepage", {
            user: req.user,
            files: userFiles
        });
    } catch (error) {
        console.error("Homepage Error:", error.message);
        res.status(500).send("Error loading homepage");
    }
});

// Wrapper so Cloudinary/multer errors are caught and logged
const handleUpload = (req, res, next) => {
    upload.single("file")(req, res, (err) => {
        if (err) {
            console.error("CLOUDINARY UPLOAD ERROR:", err);
            return res
                .status(500)
                .send("Upload failed: " + (err.message || "unknown error"));
        }
        next();
    });
};

// UPLOAD FILE + AI ANALYSIS
router.post("/upload", authMiddleware, handleUpload, async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send("Please select a file");
        }

        let summary = "";
        let keywords = [];
        let documentType = "Unknown";

        console.log("Uploaded File:", req.file.originalname);

        // AI analysis only for PDFs
        if (req.file.mimetype === "application/pdf") {
            console.log("Extracting PDF text...");

            const extractedText = await extractPdfText(req.file.path);

            if (extractedText.trim().length > 0) {
                console.log("Generating AI summary...");

                const aiResult = await analyzeDocument(extractedText);

                summary = aiResult.summary || "";
                keywords = aiResult.keywords || [];
                documentType = aiResult.documentType || "Unknown";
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

        console.log("File uploaded successfully!");
        res.redirect("/homepage");

    } catch (error) {
        console.error("Upload Error:", error.message);
        res.status(500).send("Upload failed!");
    }
});

// DOWNLOAD FILE
router.get("/download/:id", authMiddleware, async (req, res) => {
    try {
        const file = await File.findOne({
            _id: req.params.id,
            user: req.user.userId
        });

        if (!file) {
            return res.status(404).send("File not found");
        }

        const response = await axios.get(file.url, {
            responseType: "stream",
            timeout: 30000
        });

        res.setHeader(
            "Content-Disposition",
            `attachment; filename*=UTF-8''${encodeURIComponent(file.originalName)}`
        );

        res.setHeader(
            "Content-Type",
            file.format || "application/octet-stream"
        );

        response.data.pipe(res);

        response.data.on("error", (error) => {
            console.error("Download Stream Error:", error.message);

            if (!res.headersSent) {
                res.status(500).send("Download failed");
            } else {
                res.destroy(error);
            }
        });

    } catch (error) {
        console.error("Download Error:", error.message);

        if (!res.headersSent) {
            res.status(500).send("Unable to download file");
        }
    }
});

module.exports = router;