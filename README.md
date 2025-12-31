Task Manager (MERN Stack)

This is a simple full-stack Task Manager application built using the MERN stack (MongoDB, Express.js, React, Node.js).
Users can register, log in, and manage their daily tasks in a clean and simple interface.

Features

User registration and login

Create, update, delete tasks

Mark tasks as completed or pending

View total, completed, and pending task counts

Organized backend API with authentication

Minimal and readable frontend design

Tech Stack

Frontend: React, React Router, Axios, CSS
Backend: Node.js, Express.js, MongoDB, Mongoose, JWT

Running the Project Locally
Backend
cd backend
npm install
npm run dev


Environment variables inside .env:

MONGO_URI=your_mongodb_url
JWT_SECRET=your_secret_key
PORT=5000

Frontend

Open a second terminal:

cd frontend
npm install
npm run dev


Visit the application in your browser:
http://localhost:5173

API Endpoints (Summary)
Method	Route	Purpose
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
GET	/api/tasks	Get tasks
POST	/api/tasks	Create task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task