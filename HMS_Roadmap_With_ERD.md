# 🏥 Hospital Management System (HMS) Development Roadmap

## 🔹 Phase 1: Backend Foundations
1. **Set up project**
   - Initialize `backend/` with `npm init -y`  
   - Install Express, PostgreSQL (or MySQL), Sequelize/Prisma/pg, dotenv, etc.  
   - Create `.env` for DB credentials and secrets.  
   - Add `.gitignore`.

2. **Database & Models**
   - Design ERD (patients, doctors, appointments, users/admins, billing, etc.).  
   - Create models:
     - `User` (role-based: admin, doctor, staff)  
     - `Patient`  
     - `Doctor`  
     - `Appointment`  
     - `Billing/Invoice`  

3. **Auth & Security**
   - JWT-based authentication (`login`, `register`).  
   - Middleware for roles (admin vs doctor vs staff).  
   - Basic validation with Joi/Zod/express-validator.

4. **Core APIs**
   - `POST /patients` → create patient  
   - `GET /patients/:id` → fetch patient info  
   - `POST /appointments` → schedule appointment  
   - `GET /doctors` → list doctors  
   - etc.  

👉 At this stage, you can test everything with **Postman**.

---

## 🔹 Phase 2: Frontend Setup
1. **Project setup**
   - Initialize `frontend/` with Vite or CRA (React).  
   - Install Tailwind CSS, React Router, Axios.  
   - Set up `.gitignore` for `node_modules`.

2. **UI Skeleton**
   - Build static pages with dummy data:
     - Login page  
     - Dashboard (admin/doctor views)  
     - Patient management page  
     - Appointment booking page  

3. **API Integration**
   - Replace dummy data with **Axios calls** to backend endpoints.  
   - Handle authentication (store JWT in `localStorage` or `httpOnly cookie`).  
   - Use React Query (optional) for fetching.

---

## 🔹 Phase 3: Connecting Frontend & Backend
1. **Login flow**
   - Frontend login form → backend `/auth/login` → store token → redirect to dashboard.  

2. **Patient management**
   - Frontend patient form → backend `/patients` → display in patient list.  

3. **Appointments**
   - Doctor list from `/doctors`  
   - Book appointment via `/appointments`  
   - View appointments by doctor/patient.  

---

## 🔹 Phase 4: Extras (Polish)
- Billing module (payments, invoices).  
- Notifications (email/SMS for appointments).  
- Role-based dashboards (admin vs doctor vs staff).  
- Deployment (Render/Heroku for backend + Netlify/Vercel for frontend).  

---

# 🏥 HMS Sample ERD

```mermaid
erDiagram
    USER {
        int id PK
        string name
        string email
        string password
        string role  // admin, doctor, staff
    }

    PATIENT {
        int id PK
        string name
        string dob
        string gender
        string phone
        string address
    }

    DOCTOR {
        int id PK
        string name
        string specialization
        string phone
    }

    APPOINTMENT {
        int id PK
        date appointment_date
        string status
        int patient_id FK
        int doctor_id FK
    }

    BILLING {
        int id PK
        float amount
        date issued_date
        int patient_id FK
    }

    USER ||--o{ PATIENT : "registers"
    USER ||--o{ DOCTOR : "manages"
    PATIENT ||--o{ APPOINTMENT : "books"
    DOCTOR ||--o{ APPOINTMENT : "attends"
    PATIENT ||--o{ BILLING : "receives"
```

---

# 🔹 Explanation of the ER Diagram

### Entities (Tables)

**USER**
- `id` → Primary Key (unique identifier).  
- `name`, `email`, `password`.  
- `role` → admin, doctor, or staff.  

**PATIENT**
- `id` → Primary Key.  
- Stores patient details: `name`, `dob`, `gender`, `phone`, `address`.  

**DOCTOR**
- `id` → Primary Key.  
- `name`, `specialization` (e.g., Cardiology), `phone`.  

**APPOINTMENT**
- `id` → Primary Key.  
- `appointment_date`, `status`.  
- `patient_id` → Foreign Key linking to a patient.  
- `doctor_id` → Foreign Key linking to a doctor.  

**BILLING**
- `id` → Primary Key.  
- `amount`, `issued_date`.  
- `patient_id` → Foreign Key linking to a patient.  

---

### Relationships

- `USER ||--o{ PATIENT : "registers"`  
  One user (e.g., admin) can register many patients.  

- `USER ||--o{ DOCTOR : "manages"`  
  One user (admin/staff) can manage many doctors.  

- `PATIENT ||--o{ APPOINTMENT : "books"`  
  A patient can book many appointments.  

- `DOCTOR ||--o{ APPOINTMENT : "attends"`  
  A doctor can attend many appointments.  

- `PATIENT ||--o{ BILLING : "receives"`  
  A patient can have many bills.  

---

✅ This ERD shows how **users, patients, doctors, appointments, and billing** connect together in the HMS database design.
