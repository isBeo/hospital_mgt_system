# 🖥️ Frontend Documentation (React)

## 1. Project Overview
This frontend is built with **React** (Vite or Create React App), providing a user interface for the Hospital Management System (HMS).  
It communicates with the backend APIs for authentication, appointment management, and dashboard data.

---

## 2. Folder Structure

frontend/
├─ src/
│ ├─ components/ # Reusable UI components (forms, buttons, lists)
│ ├─ pages/ # Pages (Login, Register, PatientDashboard, AdminDashboard)
│ ├─ services/ # API calls using Axios
│ ├─ App.js # Main React component
│ └─ main.js # Entry point
├─ package.json
└─ README.md



---

## 3. Pages

### 3.1 Login Page
- Users can log in using email and password.
- Sends POST request to `/auth/login`.
- Redirects based on role:
  - Admin → Admin Dashboard
  - Patient → Patient Dashboard

### 3.2 Register Page
- Patient registration with:
  - Name, Email, Password
- Sends POST request to `/auth/register`
- Validates fields (required, email format, password length)

### 3.3 Patient Dashboard
- View profile and appointment history.
- Book new appointment:
  - Select doctor
  - Choose date and time
  - Send POST request to `/appointments`
- Cancel appointment: PATCH request to update status

### 3.4 Admin Dashboard
- View all appointments (table)
- Filter by status (pending/confirmed/cancelled)
- Option to approve, reject, or update appointment
- View list of registered patients

---

## 4. Components
- **FormInput** → reusable input component with validation
- **Button** → consistent button styling
- **AppointmentList** → displays appointments in table format
- **NavBar** → navigation for pages
- **Modal** → reusable modal for confirmations or alerts

---

## 5. Services (API Calls)
- `services/authService.js`
  - `register(data)` → POST `/auth/register`
  - `login(data)` → POST `/auth/login`
- `services/appointmentService.js`
  - `getAppointments()` → GET `/appointments`
  - `bookAppointment(data)` → POST `/appointments`
  - `updateAppointment(id, data)` → PATCH `/appointments/:id`

---

## 6. Styling
- CSS framework: **TailwindCSS** (or Bootstrap)
- Focus on **minimalist UI**, **user-centered design**, **responsive layout**
- Dashboard highlights only essential metrics

---

## 7. Notes
- Use **React Router** for page navigation.
- Store JWT token in **localStorage** and attach it to Axios headers.
- Follow **Nielsen’s heuristics** for usability (visibility, error prevention, minimalism).
