
# TaskBloom — To-Do Planner

TaskBloom is a pastel-themed, responsive task management application built by extending the existing Week 7 To-Do REST API. It combines a React frontend with a Node.js and Express backend, JWT authentication, MongoDB persistence, and secure per-user task management.

## Features

- User registration and login with JWT authentication.
- Password hashing using bcrypt.
- Protected dashboard and task routes.
- Create, view, edit, complete, and delete tasks.
- Store task titles, descriptions, due dates, and completion status.
- Display tasks belonging only to the authenticated user.
- Search and filter tasks.
- Responsive interface for desktop and mobile devices.
- Loading and error feedback.

## Technologies Used

**Frontend**
- React 18
- Vite
- JavaScript
- CSS
- Lucide React icons

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- dotenv
- CORS

## Project Structure

```text
TaskBloom-Project/
├── config/
├── frontend/
│   ├── src/
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── index.html
│   └── package.json
├── middleware/
├── models/
├── routes/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Requirements

Before running the project, install:

- Node.js 18 or newer.
- npm.
- MongoDB Community Server 7 or a compatible MongoDB Atlas database.
- Visual Studio Code (recommended).

## Database and Environment Setup

### 1. Start MongoDB locally

If you are using local MongoDB on macOS, open a terminal and run:

```bash
mkdir -p ~/data/db
mongod --dbpath ~/data/db
```

Keep this terminal open while using the application.

### 2. Configure the backend environment

From the project root, create a `.env` file using `.env.example` as a reference.

Configure the following variables:

```env
PORT=4001
MONGO_URI=mongodb://127.0.0.1:27017/taskbloom
JWT_SECRET=YOUR_RANDOM_SECRET
CLIENT_URL=http://localhost:5173
```

Generate a secure JWT secret with:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

Replace `YOUR_RANDOM_SECRET` with the generated value.

Never upload `.env` or expose your JWT secret publicly.

### 3. Configure the frontend environment

Inside the `frontend` directory, create a `.env` file based on `frontend/.env.example`.

If needed, configure the API URL:

```env
VITE_API_URL=http://localhost:4001/api
```

## Installation and Running the Application

Run the backend and frontend in separate terminal windows.

### Terminal 1 — Backend

From the project root:

```bash
npm install
npm run dev
```

The backend normally runs at:

```text
http://localhost:4001
```

### Terminal 2 — Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the Vite development URL:

```text
http://localhost:5173
```

Register a new account or log in to start managing tasks.

## REST API Endpoints

All task endpoints require a valid JWT bearer token.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Log in and receive a JWT |
| GET | `/api/auth/me` | Retrieve the authenticated user |
| GET | `/api/tasks` | Retrieve the user's tasks |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks/:id` | Retrieve one task |
| PUT | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

Task filtering is supported through query parameters:

```text
GET /api/tasks?status=completed
GET /api/tasks?status=incomplete
```

### Example Task Request

```json
{
  "title": "Read chapter 4",
  "description": "Take notes",
  "dueDate": "2026-12-28",
  "isCompleted": false
}
```

For protected endpoints, include this request header:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## Security and Validation

- Passwords are hashed using bcrypt before being stored.
- JWT tokens are used to authenticate users.
- Tokens expire after seven days.
- Protected routes require valid authentication.
- Task operations are restricted to the authenticated user's ID.
- Environment variables are used to protect sensitive configuration.
- The frontend stores the authentication token in session storage.

For production deployment, additional security measures such as HTTPS, rate limiting, strict CORS configuration, secure HttpOnly cookies, and centralized error logging are recommended.

## Existing GitHub Repository

This project extends the existing repository:

https://github.com/IshanaKhan25/Week7-ToDo-REST-API

The application should be committed and pushed to this existing repository rather than creating a new repository.

## Conclusion

TaskBloom extends a basic To-Do REST API into a full-stack task management application. It demonstrates frontend development, REST API integration, database persistence, user authentication, protected routes, and CRUD functionality through a responsive user interface.
