# ✦ TaskFlow — Full-Stack MERN Task Manager

A production-ready Task Manager web application built with the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), featuring JWT authentication, full CRUD operations, filtering/searching/sorting, and a real-time statistics dashboard.

---

## 🚀 Live Demo

| Service    | URL                          |
|------------|------------------------------|
| Frontend   | https://your-app.vercel.app  |
| Backend    | https://your-api.render.com  |

---

## 🛠 Tech Stack

**Frontend**
- React 18 + Vite
- React Router v6
- Axios (HTTP client)
- React Hot Toast (notifications)
- date-fns (date formatting)
- CSS Variables (custom dark theme)

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose ODM
- JWT (jsonwebtoken) for authentication
- bcryptjs for password hashing
- express-validator for input validation

**Deployment**
- Frontend → Vercel / Netlify
- Backend → Render / Railway
- Database → MongoDB Atlas

---

## ✨ Features

### Authentication & Authorization
- ✅ User Registration with bcrypt password hashing
- ✅ User Login with JWT token
- ✅ Protected routes — all task APIs require valid JWT
- ✅ Token sent via `Authorization: Bearer <token>` header
- ✅ Users can only access their own tasks (ownership validation)

### Task Management (CRUD)
- ✅ Create tasks (title, description, priority, due date)
- ✅ Read all tasks / single task by ID
- ✅ Update task details
- ✅ Delete single task
- ✅ Delete all completed tasks
- ✅ Toggle task completion (mark as done/pending)

### Filtering, Searching & Sorting
- ✅ Filter by: All / Pending / Completed
- ✅ Filter by Priority: High / Medium / Low
- ✅ Search tasks by title or description (debounced)
- ✅ Sort by: Newest, Oldest, Priority, Due Date

### Statistics Dashboard
- ✅ Total Tasks
- ✅ Completed Tasks
- ✅ Pending Tasks
- ✅ Overdue Tasks
- ✅ Completion Rate progress bar
- ✅ Priority breakdown

### UI/UX
- ✅ Responsive modern dark theme
- ✅ Toast notifications for all actions
- ✅ Form validation with error messages
- ✅ Task cards with priority color indicators
- ✅ Overdue task highlighting
- ✅ Loading states during API calls
- ✅ Edit via modal
- ✅ Debounced search

---

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── config/
│   │   └── db.js               # MongoDB connection
│   ├── controllers/
│   │   ├── authController.js   # Register, Login, GetMe
│   │   └── taskController.js   # Full CRUD + Stats
│   ├── middleware/
│   │   ├── auth.js             # JWT protect middleware
│   │   └── error.js            # Validation + error handler
│   ├── models/
│   │   ├── User.js             # User schema
│   │   └── Task.js             # Task schema
│   ├── routes/
│   │   ├── auth.js             # /api/auth/*
│   │   └── tasks.js            # /api/tasks/*
│   ├── .env.example
│   ├── package.json
│   └── server.js               # Express app entry
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── FilterBar.jsx   # Search, filter, sort controls
    │   │   ├── Navbar.jsx
    │   │   ├── ProtectedRoute.jsx
    │   │   ├── StatsBar.jsx    # Statistics dashboard
    │   │   ├── TaskCard.jsx    # Individual task card
    │   │   └── TaskModal.jsx   # Create/Edit modal
    │   ├── context/
    │   │   ├── AuthContext.jsx # Auth state (user, login, logout)
    │   │   └── TaskContext.jsx # Task state management
    │   ├── pages/
    │   │   ├── Dashboard.jsx   # Main task page
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    │   ├── utils/
    │   │   └── api.js          # Axios instance + API calls
    │   ├── App.jsx             # Routes
    │   ├── main.jsx            # React entry
    │   └── index.css           # Full stylesheet
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free tier works)
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/task-manager-mern.git
cd task-manager-mern
```

---

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/taskmanager
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev     # development (nodemon)
npm start       # production
```

Backend runs at: `http://localhost:5000`

---

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Auth Endpoints

| Method | Endpoint         | Access  | Description        |
|--------|------------------|---------|--------------------|
| POST   | /auth/register   | Public  | Register new user  |
| POST   | /auth/login      | Public  | Login user         |
| GET    | /auth/me         | Private | Get current user   |

**Register — Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "secret123"
}
```

**Register / Login — Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": { "_id": "...", "name": "John Doe", "email": "john@example.com" }
}
```

---

### Task Endpoints

> All task routes require: `Authorization: Bearer <token>`

| Method | Endpoint               | Description                    |
|--------|------------------------|--------------------------------|
| GET    | /tasks                 | Get all tasks (filter/sort)    |
| POST   | /tasks                 | Create a task                  |
| GET    | /tasks/stats           | Get task statistics            |
| GET    | /tasks/:id             | Get single task                |
| PUT    | /tasks/:id             | Update task                    |
| DELETE | /tasks/:id             | Delete task                    |
| PATCH  | /tasks/:id/toggle      | Toggle completion              |
| DELETE | /tasks/completed       | Delete all completed tasks     |

**GET /tasks — Query Params:**

| Param    | Values                        | Description         |
|----------|-------------------------------|---------------------|
| status   | `pending` / `completed`       | Filter by status    |
| priority | `High` / `Medium` / `Low`     | Filter by priority  |
| search   | any string                    | Search title/desc   |
| sort     | `newest`/`oldest`/`priority`/`dueDate` | Sort order |

**Create Task — Request Body:**
```json
{
  "title": "Build MERN project",
  "description": "Complete by deadline",
  "priority": "High",
  "dueDate": "2026-04-30"
}
```

**Stats Response:**
```json
{
  "success": true,
  "stats": {
    "total": 12,
    "completed": 7,
    "pending": 5,
    "overdue": 2,
    "completionRate": 58,
    "priorityBreakdown": { "High": 3, "Medium": 6, "Low": 3 }
  }
}
```

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd frontend
npm run build
# Push to GitHub and import repo in vercel.com
# Set env: VITE_API_URL=https://your-api.render.com/api
```

### Backend → Render
1. Create a new Web Service on render.com
2. Connect your GitHub repo
3. Set root directory to `backend`
4. Build command: `npm install`
5. Start command: `npm start`
6. Add environment variables from `.env`

### Database → MongoDB Atlas
1. Create free cluster at mongodb.com/atlas
2. Add IP `0.0.0.0/0` to network access
3. Copy connection string to `MONGO_URI`

---

## 🧠 Concepts Demonstrated

- **JWT Auth Flow**: Token issued on login/register → stored in localStorage → sent via Authorization header → verified by middleware on every protected route
- **Authorization**: Every task operation validates `task.user === req.user._id` before proceeding
- **Database Schema**: User and Task models with Mongoose, indexes for performance, virtual fields (isOverdue)
- **REST API Design**: RESTful routes, proper HTTP status codes, consistent response format
- **Frontend State Management**: React Context API for auth and tasks, avoiding prop drilling
- **Error Handling**: Global error middleware, Mongoose error normalization, client-side error display

---

## 📌 Environment Variables Summary

| Variable      | Required | Description                    |
|---------------|----------|--------------------------------|
| MONGO_URI     | ✅        | MongoDB Atlas connection string |
| JWT_SECRET    | ✅        | Secret key for JWT signing     |
| JWT_EXPIRE    | ✅        | Token expiry (e.g. `7d`)       |
| PORT          | ❌        | Server port (default 5000)     |
| CLIENT_URL    | ❌        | Frontend URL for CORS          |
| NODE_ENV      | ❌        | `development` / `production`   |

---

## 👨‍💻 Author

Built as part of the **IntersElite MERN Stack Internship Program**  
Mentor: Alok Maddheshiya
