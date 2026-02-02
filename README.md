# Task Manager Dashboard

A full-stack web application for managing tasks with user authentication. Built with React (Vite), Tailwind CSS, Node.js, Express, and MongoDB.

## Tech Stack

- **Frontend:** React 18, Vite, React Router, Tailwind CSS
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (HttpOnly cookie + optional Bearer token), bcrypt for passwords

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

## Setup

### 1. Clone / navigate to project

```bash
cd task-manager-dashboard
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MONGODB_URI and JWT_SECRET
npm install
```

Create a `.env` file (see `backend/.env.example`):

- `PORT` – server port (default 5000)
- `MONGODB_URI` – MongoDB connection string (e.g. `mongodb://localhost:27017/task-manager`)
- `JWT_SECRET` – secret for signing JWTs (use a long random string in production)
- `JWT_COOKIE_EXPIRES` – cookie expiry in days (default 7)
- `FRONTEND_URL` – frontend origin for CORS (default `http://localhost:5173`)

### 3. Frontend setup

```bash
cd ../frontend
npm install
```

Optional: copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL` if not using the Vite proxy (default `/api/v1` is fine with proxy).

## How to run

### Backend

```bash
cd backend
npm run dev
```

Server runs at `http://localhost:5000`. Uses `--watch` for auto-restart on file changes.

### Frontend

```bash
cd frontend
npm run dev
```

App runs at `http://localhost:5173`. Vite proxies `/api` to the backend, so API calls work without CORS issues.

### Demo credentials

After the backend and MongoDB are running, sign up from the app:

- **Sign up:** Use any name, email, and password (min 6 characters).
- Example: Name `Demo User`, Email `demo@example.com`, Password `demo123`.

There is no pre-seeded user; create one via the Sign up page.

## API summary

Base URL: `http://localhost:5000/api/v1` (or relative `/api/v1` when using frontend proxy).

| Method | Endpoint           | Auth  | Description              |
|--------|--------------------|-------|--------------------------|
| POST   | /auth/signup       | No    | Register (name, email, password) |
| POST   | /auth/login        | No    | Login (email, password)  |
| POST   | /auth/logout       | No    | Clear auth cookie        |
| GET    | /me                | Yes   | Current user profile     |
| PUT    | /me                | Yes   | Update profile (name, email) |
| POST   | /tasks             | Yes   | Create task              |
| GET    | /tasks             | Yes   | List tasks (query: search, status) |
| GET    | /tasks/:id         | Yes   | Get one task             |
| PUT    | /tasks/:id         | Yes   | Update task              |
| DELETE | /tasks/:id         | Yes   | Delete task              |

Auth: send cookie (automatic with `credentials: 'include'`) or `Authorization: Bearer <token>`.

Task body: `{ title, description?, status? }` (status: `pending` \| `completed`).

## Project structure

```
task-manager-dashboard/
├── backend/
│   ├── src/
│   │   ├── config/      # DB connection
│   │   ├── controllers/ # Auth, user, task handlers
│   │   ├── middleware/  # Auth, error handler
│   │   ├── models/      # User, Task (Mongoose)
│   │   ├── routes/      # Auth, user, tasks
│   │   ├── utils/       # Errors, logger
│   │   └── index.js
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # Header, ProfileCard, TaskForm, TaskList
│   │   ├── hooks/       # useAuth
│   │   ├── pages/       # Login, Signup, Dashboard
│   │   ├── services/    # api (auth, user, tasks)
│   │   ├── utils/       # constants, validation
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   └── package.json
└── README.md
```

## How would you scale this for production?

1. **Security**
   - Use strong `JWT_SECRET` and rotate periodically.
   - HTTPS only; set `secure: true` on cookies.
   - Rate limiting (e.g. express-rate-limit) on auth and API routes.
   - Input validation/sanitization (e.g. express-validator) and keep validating request bodies.

2. **Database**
   - Use MongoDB Atlas (or similar) with connection pooling.
   - Add indexes for frequent queries (user + status, user + createdAt).
   - Consider read replicas for heavy read load.

3. **Backend**
   - Run with a process manager (PM2) or in a container (Docker).
   - Structured logging (e.g. Winston/Pino) and log aggregation.
   - Health checks for DB and dependencies.
   - API versioning kept as `/api/v1` for future backward compatibility.

4. **Frontend**
   - Build with `npm run build` and serve via CDN or static host.
   - Set `VITE_API_BASE_URL` to the production API URL.
   - Consider error boundaries and global error reporting (e.g. Sentry).

5. **Infrastructure**
   - Deploy backend and frontend separately (e.g. backend on Railway/Render, frontend on Vercel/Netlify).
   - Set `FRONTEND_URL` in backend to the production frontend origin for CORS.
   - Use environment-specific configs and never commit secrets.

6. **Auth**
   - Optional: refresh tokens with short-lived access tokens.
   - Optional: remember-device or 2FA for sensitive use cases.

This keeps the current design simple while outlining a clear path to production readiness.
