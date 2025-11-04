# Hospital Management System - Backend (MVP)

This is a minimal backend for the Hospital Management System MVP.

## Features
- Express + Mongoose API
- JWT authentication
- Role-based access (admin, doctor, receptionist)
- Models: User, Patient, Doctor, Appointment, Bill

## Setup
1. Copy `.env.example` to `.env` and set values:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospital_mvp
JWT_SECRET=your_jwt_secret_here
```

2. Install dependencies

```
cd backend
npm install
```

3. Start server

```
npm run dev
```

API base: `http://localhost:5000/api`
