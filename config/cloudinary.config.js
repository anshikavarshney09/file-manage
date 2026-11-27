const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const multer = require("multer");
require("dotenv").config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "drive_files",
    resource_type: "auto",
    public_id: (req, file) => {
      const name = file.originalname.replace(/[^a-zA-Z0-9._-]/g, "_");
      return `${Date.now()}-${name}`;
    },
  },
});

const upload = multer({ storage });

module.exports = { cloudinary, upload };

