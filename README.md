# 🎓 EduRegister — Student Course Registration App

A full-stack web application for college students to register, log in, browse courses, and enroll or drop them online.

**Tech Stack:** HTML5 · CSS3 · JavaScript · Node.js · Express.js · MongoDB · JWT Auth

---

## 📁 Project Structure

```
student-registration/
├── backend/
│   ├── models/
│   │   ├── Student.js        ← MongoDB Student schema
│   │   ├── Course.js         ← MongoDB Course schema
│   │   └── Enrollment.js     ← MongoDB Enrollment schema
│   ├── routes/
│   │   ├── auth.js           ← Register / Login routes
│   │   ├── courses.js        ← Course listing + seed
│   │   └── enrollments.js    ← Enroll / Drop routes
│   ├── middleware/
│   │   └── auth.js           ← JWT protect middleware
│   ├── server.js             ← Express entry point
│   └── package.json
└── frontend/
    ├── index.html            ← Single-page app shell
    ├── css/
    │   └── style.css
    └── js/
        ├── api.js            ← Fetch API wrapper
        ├── auth.js           ← Login / Register logic
        ├── courses.js        ← Dynamic course rendering
        └── app.js            ← Navigation & dashboard
```

---

## 🛠 Prerequisites

Make sure these are installed:
- **Node.js** (v18+) — https://nodejs.org
- **MongoDB Community** — already installed ✅
- **MongoDB Compass** — already installed ✅
- **VS Code** — already installed ✅
- **Git** — https://git-scm.com

---

## 🚀 Step-by-Step Setup

### Step 1 — Start MongoDB

MongoDB should be running as a service. Verify in MongoDB Compass:
- Open MongoDB Compass
- Connect to: `mongodb://localhost:27017`
- You should see a list of databases (no action needed — the app creates its own)

If MongoDB is not running, start it:
- **Windows**: Open Services → find "MongoDB" → Start
- **Mac/Linux**: `sudo systemctl start mongod`

---

### Step 2 — Install Node.js Dependencies

Open VS Code terminal (`Ctrl+`` ` ``):

```bash
cd student-registration/backend
npm install
```

This installs: express, mongoose, cors, bcryptjs, jsonwebtoken, nodemon

---

### Step 3 — Start the Server

```bash
npm run dev
```

You should see:
```
🚀 Server running at http://localhost:5000
✅ MongoDB Connected Successfully
```

---

### Step 4 — Open the App

Open your browser and go to:
```
http://localhost:5000
```

---

### Step 5 — Seed Sample Courses

1. Register a new student account
2. After login, click **Profile** in the sidebar
3. Click **"Seed Sample Courses"** button
4. Go to **Browse Courses** — 8 courses will appear

---

## 📌 API Endpoints Reference

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | /api/auth/register | Register student | No |
| POST | /api/auth/login | Login student | No |
| GET | /api/auth/me | Get current student | Yes |
| GET | /api/courses | Get all courses | Yes |
| POST | /api/courses/seed | Seed sample courses | No |
| GET | /api/enrollments/my | My enrolled courses | Yes |
| POST | /api/enrollments | Enroll in a course | Yes |
| DELETE | /api/enrollments/:courseId | Drop a course | Yes |

---

## 🗄 Viewing Data in MongoDB Compass

1. Open **MongoDB Compass**
2. Connect to `mongodb://localhost:27017`
3. Find database: `student_registration`
4. Collections:
   - `students` — registered users
   - `courses` — available courses
   - `enrollments` — enrollment records

---

## 🐙 GitHub — Push Your Project

### Step 1 — Initialize Git

```bash
cd student-registration
git init
```

### Step 2 — Create .gitignore

```bash
echo "node_modules/" >> .gitignore
echo ".env" >> .gitignore
```

### Step 3 — First Commit

```bash
git add .
git commit -m "Initial commit: Student Course Registration App"
```

### Step 4 — Create GitHub Repo

1. Go to https://github.com/new
2. Name it: `student-course-registration`
3. Set to **Public**, do NOT initialize with README
4. Click **Create repository**

### Step 5 — Push to GitHub

```bash
git remote add origin https://github.com/YOUR_USERNAME/student-course-registration.git
git branch -M main
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

---

## ✅ Features Implemented

- **User Registration** with form validation (name, email, phone, dept, password)
- **User Login** with JWT authentication stored in localStorage
- **Auto-login** on page refresh if token is valid
- **Browse Courses** with search and department filter
- **Enroll** in courses (checks capacity, prevents duplicates)
- **Drop** enrolled courses
- **My Courses** table with all enrollments
- **Profile** page showing student details
- **Responsive** sidebar navigation (mobile-friendly)
- **Toast** notifications for all actions
- **MongoDB** CRUD via Mongoose
- **REST API** with Express.js
- **Git** version control ready

---

## 🐛 Debugging Tips (Browser DevTools)

1. Open DevTools: `F12` or `Ctrl+Shift+I`
2. **Console** tab: See JavaScript errors and API responses
3. **Network** tab: Inspect all API calls (status codes, JSON responses)
4. **Application** tab → Local Storage: See saved token and student data

---

## 📝 Notes

- JWT token expires in **7 days**
- Password is **hashed** with bcrypt before saving to MongoDB
- Student ID is auto-generated (STU0001, STU0002, …)
- Duplicate enrollment is prevented at both API and DB level
