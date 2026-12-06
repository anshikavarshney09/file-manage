# 📁 Personal Cloud Storage App (Mini Drive Clone)

A full-stack cloud storage app where users can securely upload, view, and download files, with **AI-generated summaries and keywords** for every PDF.

Built with Node.js, Express, MongoDB Atlas, Cloudinary and Google Gemini, deployed on Render.

🔗 **Live Demo:** https://file-manage-c5f4.onrender.com
> Note: hosted on Render's free plan, so the first load may take up to a minute while the service wakes up.

---

## 🚀 Features

- User authentication and protected routes
- Upload files (images, PDFs, docs, ZIPs) to Cloudinary
- AI-generated summary and keywords for PDFs
- Keyword chips and a clamped summary on each file card
- Secure file downloading
- MongoDB Atlas stores file metadata
- Clean popup-based UI (EJS + CSS)

## 🛠 Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | EJS, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB Atlas (Mongoose) |
| Cloud Storage | Cloudinary |
| AI | Google Gemini API (summaries and keywords from PDF text) |
| Other | Multer, Helmet, Dotenv, Render |

## 📸 Screenshots

| Homepage with AI | Upload Popup |
|---|---|
| <img src="https://github.com/user-attachments/assets/e2ba1b72-ed95-4db6-b76e-634dd4226beb" width="400" alt="Homepage with AI summaries and keywords"> | <img src="https://github.com/user-attachments/assets/344f87d0-6d89-4ed2-81ca-189ae6dbe39b" width="400" alt="Upload popup"> |

## ⚙️ Run Locally

```bash
git clone https://github.com/anshikavarshney09/file-manage.git
cd file-manage
npm install
copy .env.example .env
npm start
```

Fill in your own values in `.env` (on macOS/Linux use `cp` instead of `copy`), then open http://localhost:3000.

<details>
<summary>Environment variables</summary>

| Variable | Purpose |
|---|---|
| `PORT` | Server port |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign login tokens |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `GEMINI_API_KEY` | Google Gemini key for summaries and keywords |

</details>

## ⭐ Future Improvements

- [ ] Delete file (Cloudinary + DB)
- [ ] Search by name, summary or keywords
- [ ] File type icons
- [ ] Drag and drop upload
- [ ] Chat with your PDF

## 📬 Contact

**Anshika Varshney** · [LinkedIn](https://www.linkedin.com/in/anshika-varshney-85a855320)
