# 📁 File Management System: Personal Cloud Storage with AI Summaries

A full-stack cloud storage app where users can securely upload, view and download their files, with **AI-generated summaries and keywords for every PDF**.

Built with Node.js, Express, MongoDB Atlas, Cloudinary and Google Gemini. Deployed on Render.

🔗 **Live Demo:** [file-manage-c5f4.onrender.com](https://file-manage-c5f4.onrender.com)

> **Note:** Hosted on Render's free plan, so the first load may take up to a minute while the service wakes up.

---

## 🚀 Features

- User registration and login with **JWT authentication** and protected routes
- Each user can view and download **only their own files**
- Upload files (images, PDFs, docs, ZIPs) to **Cloudinary**
- **AI-generated summary, keywords and document type** for uploaded PDFs
- Keyword chips and a clamped summary on every file card
- Secure file downloading
- MongoDB Atlas stores file metadata
- Clean popup-based UI (EJS + CSS)

## 🤖 How the AI Feature Works

1. A user uploads a PDF. The file is stored on Cloudinary and the server receives it through Multer.
2. The server extracts the text from the PDF. <!-- TODO: name the library you use for PDF text extraction -->
3. The text is sent to the **Google Gemini API** with a prompt asking for a short summary, keywords and a document type.
4. The response is saved with the file's metadata in MongoDB. <!-- TODO: confirm this matches your code -->
5. The homepage shows the summary and keyword chips on each file card.

The Gemini API key lives only on the server and is loaded from environment variables. It is never exposed to the browser.

## 🛠 Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | EJS, CSS, JavaScript |
| Backend | Node.js, Express |
| Database | MongoDB Atlas (Mongoose) |
| Cloud Storage | Cloudinary |
| AI | Google Gemini API (summaries and keywords from PDF text) |
| Other | Multer, Helmet, Dotenv, JWT, Render |

## 📸 Screenshots

| Homepage with AI | Upload Popup |
| --- | --- |
| ![Homepage](path/to/homepage-screenshot.png) | ![Upload popup](path/to/upload-screenshot.png) |

<!-- Replace the two image paths above with the ones already in your repo. -->

## ⚙️ Run Locally

```bash
git clone https://github.com/anshikavarshney09/file-manage.git
cd file-manage
npm install
copy .env.example .env
npm start
```

Fill in your own values in `.env` (on macOS/Linux use `cp` instead of `copy`), then open [http://localhost:3000](http://localhost:3000).

<details>
<summary>Environment variables</summary>

<!-- TODO: make these names match your .env.example exactly. -->

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used to sign JWT tokens |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret |
| `GEMINI_API_KEY` | Google Gemini API key |
| `PORT` | Server port (default 3000) |

</details>

## 🔒 Security

- Passwords are hashed and sessions use JWT. <!-- TODO: remove or edit this line if your code differs -->
- Protected routes check the token before returning any file data.
- Helmet sets secure HTTP headers.
- Secrets are loaded from environment variables and never committed. `.env` is in `.gitignore`.

## 🗺 Future Improvements

- [ ] Delete files (Cloudinary + database)
- [ ] Search by name, summary or keywords
- [ ] File type icons
- [ ] Drag and drop upload
- [ ] Chat with your PDF (RAG)

## 📬 Contact

**Anshika Varshney** · [LinkedIn](https://linkedin.com/in/anshika-varshney-85a855320) · [GitHub](https://github.com/anshikavarshney09) · anshikavarshney934@gmail.com
