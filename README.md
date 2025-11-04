# Hospital Management System - MVP

This workspace contains a minimal Hospital Management System MVP.

Folders:
- `backend/` - Express + Mongoose API
- `frontend/` - React + Vite UI (Tailwind-ready)

Quick start

1. Start MongoDB locally (or provide a Mongo URI).
2. Backend:
   - Copy `backend/.env.example` to `backend/.env` and update `MONGO_URI` and `JWT_SECRET`.
   - Install and start:
     ```powershell
     cd backend; npm install; npm run dev
     ```
3. Frontend:
   - Install and start:
     ```powershell
     cd frontend; npm install; npm run dev
     ```

By default backend listens on `http://localhost:5000` and frontend `http://localhost:5173` (Vite). Update `src/api.js` in frontend to change API base.

What's included

- JWT auth (register/login)
- CRUD endpoints for patients, doctors, appointments, billing
- Role-based middleware (admin/doctor/receptionist)
- Simple React pages for each resource with forms and tables

Next steps / improvements
- Add input validation and better UI/UX
- Add unit/integration tests
- Add doctor schedule validation by working hours
- Improve appointment conflict logic with configurable slot lengths

