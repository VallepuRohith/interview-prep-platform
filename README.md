Interview Prep Platform (Scalable Full-Stack Application)

---Overview---

    A full-stack interview preparation platform designed to track problem-solving progress, optimize revision using spaced repetition, and provide performance analytics.
    Built with scalability and real-world backend practices in mind.

    This project focuses on engineering fundamentals such as authentication, data modeling, caching, and API design rather than UI gimmicks.


--Features:

    JWT-based Authentication

    Secure login

    Protected API routes

    Problem Management

    Create and fetch interview problems

    Filter by difficulty and topic

    User Progress Tracking

    Track solved/unsolved problems per user

    Maintain revision metadata

    Spaced Repetition System

    SM-2 inspired algorithm

    Dynamic revision intervals and next-revision scheduling

    Redis-Cached Analytics

    Read-heavy analytics cached using Redis

    Reduced database load with TTL-based caching



--Frontend Integration:

React + TypeScript frontend

Authenticated API communication

Real-time analytics display



--Tech Stack:
    Backend

        Node.js

        Express.js

        MongoDB (Mongoose)

        Redis

        JWT (jsonwebtoken)

        bcrypt

    Frontend

        React

        TypeScript

        Vite

        Tailwind CSS

        Axios



--System Design Highlights:

    Separation of concerns (routes, models, middleware)

    Auth middleware for route protection

    Indexing on user-specific queries

    Redis caching for read-heavy analytics

    Stateless backend using JWT tokens



📂 Project Structure
    interview-prep-platform/
    │
    ├── backend/
    │   ├── src/
    │   │   ├── models/
    │   │   ├── routes/
    │   │   ├── middleware/
    │   │   ├── config/
    │   │   ├── app.js
    │   │   └── server.js
    │   └── .env
    │
    ├── frontend/
    │   ├── src/
    │   │   ├── pages/
    │   │   ├── api/
    │   │   ├── App.tsx
    │   │   └── main.tsx
    │   └── index.html



⚙️ Setup Instructions:
    Prerequisites

        Node.js (v18+)

        MongoDB Atlas

        Redis (local or cloud)

    Backend
        cd backend
        npm install
        npm run dev

    Frontend
        cd frontend
        npm install
        npm run dev



🔒 Environment Variables

Create a .env file inside backend/:

    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    JWT_SECRET=your_jwt_secret

📊 API Highlights

    POST /api/auth/register

    POST /api/auth/login

    GET /api/problems

    POST /api/progress

    GET /api/analytics/overview


🧪 Current Status

    ✅ Backend complete
    ✅ Frontend connected
    ✅ Authentication, progress tracking, caching implemented


Planned Enhancements:
Personalized daily revision view, intelligent recommendations, UI polish.



🎯 Why This Project

    This project was built to demonstrate:

    Real backend engineering decisions

    Scalable architecture

    Clean integration between frontend and backend

    Practical use of Redis and spaced repetition algorithms



📌 Author

    VALLEPU ROHITH
    Computer Science Undergraduate
    Aspiring Software Engineer