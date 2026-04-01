# Student Attendance System

A simple attendance tracker for teachers — add students, mark them present or absent, and see a live summary. Built with React, Node.js, Express, and MongoDB.

**Live demo:** [https://student-attendance-system-nu.vercel.app](https://student-attendance-system-nu.vercel.app)

**Backend API:** [https://student-attendance-system-22pq.onrender.com](https://student-attendance-system-22pq.onrender.com)

**GitHub:** [https://github.com/sharmaHarshit2000/student-attendance-system](https://github.com/sharmaHarshit2000/student-attendance-system)

---

## What it does

- Add students with a name and roll number
- Toggle attendance (Present / Absent) for each student
- See a live summary — total, present, and absent count
- Duplicate roll numbers are rejected
- Delete students when needed

---

## Tech stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, TypeScript, Vite, Axios |
| Backend | Node.js, Express, TypeScript |
| Database | MongoDB, Mongoose |
| Infra | Docker, Docker Compose, Nginx |

---

## Project structure

```
student-attendance-system/
├── .gitignore
├── docker-compose.yml
├── render.yaml
├── client/
│   ├── .env.example
│   ├── vercel.json
│   ├── nginx.conf
│   ├── Dockerfile
│   ├── vite.config.ts
│   └── src/
│       ├── lib/
│       │   └── axios.ts           # Axios instance (reads VITE_API_BASE_URL)
│       ├── types/index.ts
│       ├── components/
│       │   ├── AddStudentForm.tsx
│       │   ├── StudentList.tsx
│       │   ├── AttendanceToggle.tsx
│       │   └── AttendanceSummary.tsx
│       ├── App.tsx
│       ├── App.css
│       └── main.tsx
└── server/
    ├── .env.example
    ├── Dockerfile
    ├── tsconfig.json
    └── src/
        ├── index.ts
        ├── models/Student.ts
        └── routes/students.ts
```

---

## Running locally

You need Node.js 18+ and MongoDB (local install or Docker).

### 1. Clone

```bash
git clone https://github.com/sharmaHarshit2000/student-attendance-system.git
cd student-attendance-system
```

### 2. Environment variables

**Server:**
```bash
cp server/.env.example server/.env
```
```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/student-attendance
```

**Client:**
```bash
cp client/.env.example client/.env
```
```env
PORT=3000
API_URL=http://localhost:8000
VITE_API_BASE_URL=        # leave empty for local dev
```

### 3. Start MongoDB

With a local MongoDB install:
```bash
mongod
```

Or with Docker (database only):
```bash
docker run -d -p 27017:27017 --name mongo mongo:7
```

### 4. Install and run

```bash
# Backend
cd server
npm install
npm run dev
```

```bash
# Frontend (new terminal)
cd client
npm install
npm run dev
```

Frontend: **http://localhost:3000** — Backend: **http://localhost:8000**

---

## Running with Docker Compose

Starts MongoDB, backend, and frontend (via Nginx) together — no local installs needed.

```bash
docker compose up --build
```

| Service | URL |
|---------|-----|
| Frontend | http://localhost (port 80) |
| Backend API | http://localhost:8000 |
| MongoDB | localhost:27017 |

```bash
docker compose down        # stop
docker compose down -v     # stop and delete database
```

---

## API reference

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| `GET` | `/` | — | Check API is live |
| `GET` | `/health` | — | Health check (status, timestamp) |
| `GET` | `/api/students` | — | Get all students |
| `POST` | `/api/students` | `{ name, rollNo }` | Add a student |
| `PUT` | `/api/students/:id/attendance` | `{ isPresent }` | Toggle attendance |
| `DELETE` | `/api/students/:id` | — | Remove a student |

### Test with curl

**Local:**
```bash
curl -X POST http://localhost:8000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name": "Rahul", "rollNo": "101"}'

curl http://localhost:8000/api/students

curl -X PUT http://localhost:8000/api/students/<id>/attendance \
  -H "Content-Type: application/json" \
  -d '{"isPresent": true}'
```

**Deployed:**
```bash
curl -X POST https://student-attendance-system-22pq.onrender.com/api/students \
  -H "Content-Type: application/json" \
  -d '{"name": "Rahul", "rollNo": "101"}'

curl https://student-attendance-system-22pq.onrender.com/api/students

curl -X PUT https://student-attendance-system-22pq.onrender.com/api/students/<id>/attendance \
  -H "Content-Type: application/json" \
  -d '{"isPresent": true}'
```

---

## Scripts

**Backend (`server/`):**

| Command | Description |
|---------|-------------|
| `npm run dev` | Start with ts-node + hot reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run compiled build |

**Frontend (`client/`):**

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check + production build |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build locally |

---