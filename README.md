# 📄 AI Resume Analyzer & Builder

A MERN-stack web app for building professional resumes step by step, with live preview, multiple templates and one-click PDF download. AI features (writing help and resume analysis with OpenAI) are being added next.

> 🚧 **Status: in active development.** The resume builder UI and the backend auth/resume API are built. Connecting the frontend to the API and adding the AI features are in progress. See the [Roadmap](#-roadmap).

---

## ✨ Features

**Resume builder (frontend)**
- 🧭 Step-by-step builder: Personal Info → Summary → Experience → Education → Projects → Skills → Achievements
- ➕ Add and remove multiple experience, education and project entries
- 👀 Live resume preview while you type
- 🎨 Four templates: Classic, Modern, Minimal and Minimal with Image
- 📥 Download as PDF through the browser's print dialog
- 🗂️ Dashboard to create, rename, open and delete resumes
- 🏠 Landing page with hero, features, testimonials and call-to-action sections

**Backend API**
- 🔐 User registration and login with **bcrypt** password hashing and **JWT** (7-day tokens)
- 🛡️ Protected routes with a Bearer-token auth middleware
- 📝 Resume CRUD, scoped so users can only access their own resumes
- 🌍 Public/private resumes: share a resume by link when it's marked public
- 🖼️ Profile photo upload with **Multer** and **ImageKit**

---

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite, React Router 7, Tailwind CSS, Lucide icons |
| Backend | Node.js, Express 5, Mongoose |
| Database | MongoDB |
| Auth | JWT, bcrypt |
| File uploads | Multer, ImageKit |
| AI (planned) | OpenAI API |

---

## 📁 Project Structure

```
ai-resume-analyzer/
├── Backend/
│   ├── config/          # MongoDB, Multer and ImageKit setup
│   ├── controllers/     # user and resume logic
│   ├── middlewares/     # JWT auth middleware
│   ├── models/          # User, Resume
│   ├── routes/          # /api/users, /api/resume
│   └── server.js
└── Frontend/
    └── src/
        ├── assets/
        │   └── templates/   # Classic, Modern, Minimal, MinimalImage
        ├── componensts/     # Navbar, forms, landing page sections
        └── pages/           # Home, Login, Dashboard, ResumeBuilder, Layout
```

---

## 🗃️ Data Model

A **Resume** belongs to a user and stores:

- `title`, `template`, `public`
- `personal_info`: name, profession, email, phone, location, LinkedIn, website, image
- `professional_summary`, `skills`
- `experience[]`: company, position, start/end date, description, current job
- `education[]`: institution, degree, field, graduation date, GPA
- `projects[]`: name, type, description

---

## 🔌 API Endpoints

🔒 = needs `Authorization: Bearer <token>`

**Users** (`/api/users`)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/register` | Create an account, returns a JWT |
| `POST` | `/login` | Log in, returns a JWT |
| `GET` | `/data` 🔒 | Get the logged-in user |
| `GET` | `/resumes` 🔒 | Get all of the user's resumes |

**Resumes** (`/api/resume`)

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/create` 🔒 | Create a resume (`{ title }`) |
| `GET` | `/get/:resumeId` 🔒 | Get one of your resumes |
| `PUT` | `/update` 🔒 | Update a resume, with optional `image` upload (multipart) |
| `DELETE` | `/delete/:resumeId` 🔒 | Delete a resume |
| `GET` | `/public/:resumeId` | View a resume that is marked public |

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MongoDB (local or MongoDB Atlas)
- An [ImageKit](https://imagekit.io) account (for profile photos)

### 1. Clone the repo

```bash
git clone https://github.com/jimm529/ai-resume-analyzer.git
cd ai-resume-analyzer
```

### 2. Backend environment

Create `Backend/.env`:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=https://ik.imagekit.io/your_id/
```

> The app connects to a database named `resume_analyzer_db`, so `MONGODB_URI` should not include a database name.
>
> ⚠️ Never commit `.env` files. They are already in `.gitignore`.

### 3. Install and run

```bash
# Terminal 1 – backend
cd Backend
npm install
npm run server     # dev mode with nodemon (or: npm start)
```

```bash
# Terminal 2 – frontend
cd Frontend
npm install
npm run dev
```

- Frontend: http://localhost:5173
- Backend: http://localhost:5000

---

## 🗺️ Roadmap

- [x] Multi-step resume builder with live preview
- [x] Resume templates and PDF download
- [x] JWT auth and resume CRUD API
- [ ] Connect login, dashboard and builder to the backend API
- [ ] Public resume preview page (`/view/:resumeId`)
- [ ] Upload an existing resume (PDF) and pre-fill the builder
- [ ] ✨ "Enhance with AI" for summary, experience and project descriptions (OpenAI)
- [ ] 🤖 AI resume analysis: ATS score, missing keywords and improvement tips against a job description
- [ ] Deploy frontend and backend

---

## 👤 Author

**Jimmy Parekh**
- GitHub: [@jimm529](https://github.com/jimm529)
- LinkedIn: [jimmy-parekh](https://www.linkedin.com/in/jimmy-parekh-6a3532289)

If you like this project, consider giving it a ⭐
