# 🗄️ Backend Documentation (Node.js + Express + PostgreSQL)

## 1. Prerequisites
- Node.js (v18 or above)
- PostgreSQL installed and running
- pgAdmin or psql CLI for database management
- VS Code or editor

---

## 2. Folder Structure

backend/
│
├─ package.json
├─ .env                # environment variables (DB credentials, JWT secret, etc.)
├─ server.js           # main entry point
│
├─ config/             # configuration files
│   └─ db.js           # PostgreSQL connection setup
│
├─ models/             # database models (table queries / ORM)
│   ├─ userModel.js
│   ├─ doctorModel.js
│   ├─ staffModel.js
│   ├─ patientModel.js
│   ├─ appointmentModel.js
│   └─ medicalRecordModel.js
│
├─ controllers/        # business logic
│   ├─ userController.js
│   ├─ doctorController.js
│   ├─ staffController.js
│   ├─ patientController.js
│   ├─ appointmentController.js
│   └─ medicalRecordController.js
│
├─ routes/             # API routes
│   ├─ userRoutes.js
│   ├─ doctorRoutes.js
│   ├─ staffRoutes.js
│   ├─ patientRoutes.js
│   ├─ appointmentRoutes.js
│   └─ medicalRecordRoutes.js
│
├─ middlewares/        # middleware (auth, error handling)
│   ├─ authMiddleware.js
│   └─ errorMiddleware.js
│
├─ utils/              # utility functions
│   └─ helper.js
│
└─ tests/              # unit & integration tests
    ├─ user.test.js
    ├─ doctor.test.js
    └─ patient.test.js


Short Explanation

    server.js → Entry point, sets up Express app, middleware, and routes.

    config/db.js → Database connection with PostgreSQL.

    models/ → All queries related to the database (your ORM or raw queries live here).

    controllers/ → Contains the functions that implement business logic, use models.

    routes/ → Define API endpoints and attach controller functions.

    middlewares/ → Authentication, logging, error handling, etc.

    utils/ → Helper functions (e.g., password hashing, token generation).

    tests/ → Unit and integration tests for all modules.
---


3. Dependences:
  --npm install express pg cors  dotenv bcrypt jsonwebtoken 
  --npm install -D nodemon
