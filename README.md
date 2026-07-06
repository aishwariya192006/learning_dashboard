# SkillTrack - Learning Path Dashboard 🚀

SkillTrack is a modern Full Stack Web Application that serves as a learning path dashboard. It allows users to enroll in courses, follow curated learning paths, manage their weekly planner, and identify skill gaps for their target career roles.

## Tech Stack
* **Frontend:** React, Tailwind CSS, Vite, Chart.js, React Router
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)

## Features Included
* **Authentication:** JWT Role-based login (Admin/User).
* **User Dashboard:** Analytics powered by Chart.js for tracking enrolled courses and progress.
* **Skill Gap Analyzer:** Compares user's current skills to a target role (e.g. Data Scientist, AI Engineer) and recommends courses.
* **Weekly Planner:** Manage learning tasks with a built-in interactive to-do calendar.
* **Course Catalog & Details:** Browse courses, view modules, and update progress real-time.
* **Learning Paths:** Guided tracks to hit certain career goals.
* **Admin Panel:** Complete course and path management.

## Project Structure
* `frontend/`: The React client application.
* `backend/`: The Node.js Express server.

---

## Instructions to Run Locally

### Prerequisites
- Node.js installed (v16+)
- MongoDB installed and running locally on port 27017.

### 1. Setup Database
Open a terminal and populate the database with dummy data, including an admin and a user.
```bash
cd backend
npm install
npm run data:import
```

> **Note:** The seeder creates the following accounts:
> - **Admin:** `admin@skilltrack.com` / `password123`
> - **Student:** `john@example.com` / `password123`

### 2. Start Backend Server
```bash
cd backend
# Starts server on http://localhost:5000 using --watch (built-in nodemon alternative)
npm run dev
```

### 3. Start Frontend Client
Open a *new* terminal window.
```bash
cd frontend
npm install
npm run dev
```

### 4. Open Application
Navigate to `http://localhost:5173` (or the port Vite provides) in your web browser. Start by logging in as either the admin or student using the credentials above.

Enjoy learning with SkillTrack!
