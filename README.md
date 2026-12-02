# 🔗 Community Skill Connect

A full-stack service marketplace where people find trusted local professionals (plumbers, tutors, bakers, electricians and more), book them, and review their work. It has three role-based experiences: **User**, **Provider** and **Admin**.

**Stack:** React 18 · Vite · Node.js · Express · MongoDB (Mongoose) · JWT auth

---

## 📸 Screenshots

| Login | User dashboard |
|---|---|
| ![Login](docs/screenshots/login.png) | ![User dashboard](docs/screenshots/user-dashboard.png) |

| Provider dashboard | Admin dashboard |
|---|---|
| ![Provider dashboard](docs/screenshots/provider-dashboard.png) | ![Admin dashboard](docs/screenshots/admin-dashboard.png) |

---

## ✨ Features

### 👤 User
- Browse, search and filter services by category
- Multi-step booking (date, time, address, payment method)
- Track bookings and cancel pending ones
- Rate and review services
- Emergency service finder
- Report an issue to the admin team
- Notifications for booking updates
- SkillBot, a rule-based FAQ assistant

### 🔧 Provider
- Create, edit and delete skill listings
- Accept or reject incoming booking requests
- Mark skills as available for emergency calls
- Notifications for new booking requests
- Report an issue to the admin team

### 🛡️ Admin
- Platform stats (users, providers, skills, bookings, revenue)
- Suspend or activate users and providers
- Review and resolve reported issues
- Notifications for newly opened issues

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite 5, custom CSS |
| State | React Context API |
| Backend | Node.js, Express 4 |
| Database | MongoDB, Mongoose 8 |
| Auth | JSON Web Tokens, bcryptjs |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally (or a MongoDB Atlas connection string)

### 1. Clone the repository
```bash
git clone https://github.com/Keerthiga-2004/community-skill-connect.git
cd community-skill-connect
```

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env     # on Windows: copy .env.example .env
```
Open `.env` and set your own `JWT_SECRET`. Then seed demo data and start the server:
```bash
npm run seed
npm run dev
```
The API runs at `http://localhost:5000`. If that port is busy, change `PORT` in `.env` and the proxy `target` in `frontend/vite.config.js` to match.

### 3. Frontend
```bash
cd frontend
npm install
npm run dev
```
The app runs at `http://localhost:5173`. Vite proxies `/api` requests to the backend.

---

## 🔐 Demo Accounts

All seeded accounts use the password `password123`.

| Role | Email |
|---|---|
| Admin | admin@skillconnect.com |
| Provider | rajesh@email.com |
| User | amit@email.com |

> `npm run seed` clears existing data in the `skillconnect` database before inserting demo data.

---

## 🌐 API Overview

| Area | Endpoints |
|---|---|
| Auth | `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile` |
| Skills | `GET /api/skills`, `GET /api/skills/my`, `POST /api/skills`, `PUT /api/skills/:id`, `DELETE /api/skills/:id`, `POST /api/skills/:id/reviews` |
| Bookings | `POST /api/bookings`, `GET /api/bookings/my`, `GET /api/bookings/requests`, `PATCH /api/bookings/:id/status` |
| Issues | `POST /api/issues`, `GET /api/issues/my` |
| Admin | `GET /api/admin/stats`, `GET /api/admin/users`, `PATCH /api/admin/users/:id/suspend`, `PATCH /api/admin/users/:id/activate`, `GET /api/admin/issues`, `PATCH /api/admin/issues/:id` |

---

## 🗂️ Project Structure

```
community-skill-connect/
├── backend/
│   ├── src/
│   │   ├── models/        # User, Skill, Booking, Issue
│   │   ├── routes/        # auth, skills, bookings, issues, admin
│   │   ├── middleware/    # JWT auth + role guards
│   │   ├── seed.js        # demo data
│   │   └── index.js       # Express entry point
│   └── .env.example
└── frontend/
    └── src/
        ├── components/    # dashboards, booking, navbar, sidebar...
        ├── contexts/      # AuthContext
        └── services/      # api.js (all API calls)
```

---

## 🧭 Roadmap

- [ ] Forgot password and email verification
- [ ] Image upload for skill listings
- [ ] Online payment gateway
- [ ] Direct messaging between users and providers
- [ ] Pagination for large lists

---

## 📝 Notes

- JWT tokens expire after 7 days
- Passwords are hashed with bcrypt
- Admin accounts are created only through the seed script or directly in MongoDB
