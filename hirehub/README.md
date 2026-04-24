# HireHub – Full Stack Job Board

A MERN stack job board application with real authentication, role-based access, and full CRUD functionality.

## 🚀 Features

- **Real JWT Authentication** – Register/Login with bcrypt password hashing
- **Role-based Access** – Separate flows for Employers and Job Seekers
- **Job Management** – Employers can post, edit, delete jobs
- **Applications** – Seekers can apply with cover letters
- **Status Tracking** – Employers update application status (Pending → Shortlisted/Rejected)
- **Search & Filter** – Filter by keyword, job type, category, location
- **Pagination** – Server-side pagination
- **Responsive UI** – Works on desktop and mobile

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router v6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Deployment | Vercel (frontend) + Render (backend) |

## 📁 Project Structure

```
hirehub/
├── backend/
│   ├── models/       # User, Job, Application schemas
│   ├── routes/       # auth, jobs, applications
│   ├── middleware/   # JWT auth middleware
│   └── server.js
└── frontend/
    └── src/
        ├── api/        # Axios instance
        ├── context/    # Auth context
        ├── components/ # Navbar
        └── pages/      # Home, Jobs, JobDetail, Dashboard, etc.
```

## ⚙️ Local Setup

### 1. Clone the repo
```bash
git clone https://github.com/yourusername/hirehub.git
cd hirehub
```

### 2. Backend setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
npm run dev
```

### 3. Frontend setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env: REACT_APP_API_URL=http://localhost:5000/api
npm start
```

## 🌐 Deployment

### Backend → Render.com
1. Go to [render.com](https://render.com) → New Web Service
2. Connect your GitHub repo, select `backend/` as root directory
3. Build command: `npm install`
4. Start command: `node server.js`
5. Add environment variables:
   - `MONGO_URI` = your MongoDB Atlas URI
   - `JWT_SECRET` = any long random string (e.g. `openssl rand -hex 32`)
   - `CLIENT_URL` = your Vercel frontend URL

### Frontend → Vercel.com
1. Go to [vercel.com](https://vercel.com) → New Project
2. Connect your GitHub repo, set root directory to `frontend/`
3. Add environment variable:
   - `REACT_APP_API_URL` = your Render backend URL + `/api`
4. Deploy!

### MongoDB Atlas (Free)
1. [mongodb.com/atlas](https://www.mongodb.com/atlas) → Create free cluster
2. Add IP `0.0.0.0/0` to Network Access
3. Create DB user → copy the connection string

## 🔑 API Endpoints

### Auth
| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/me` | Private |
| PUT | `/api/auth/profile` | Private |

### Jobs
| Method | Endpoint | Auth |
|--------|----------|------|
| GET | `/api/jobs` | Public |
| GET | `/api/jobs/:id` | Public |
| POST | `/api/jobs` | Employer |
| PUT | `/api/jobs/:id` | Employer (owner) |
| DELETE | `/api/jobs/:id` | Employer (owner) |
| GET | `/api/jobs/employer/myjobs` | Employer |

### Applications
| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/applications/:jobId` | Seeker |
| GET | `/api/applications/my` | Seeker |
| GET | `/api/applications/job/:jobId` | Employer |
| PUT | `/api/applications/:id/status` | Employer |

## 📸 Pages

- **/** – Landing page with categories & stats
- **/jobs** – Browse & filter all jobs
- **/jobs/:id** – Job detail + apply
- **/register** – Signup (seeker or employer)
- **/login** – Login
- **/dashboard** – Employer: manage jobs & view applicants
- **/post-job** – Employer: post a new job
- **/my-applications** – Seeker: track application statuses
