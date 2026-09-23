# 🔗 Community Skill Connect — Full Stack

A complete community service marketplace with **React + Vite** frontend and **Node.js + Express + MongoDB** backend, featuring role-based dashboards for Users, Providers, and Admins.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or MongoDB Atlas)

---

### 1️⃣ Backend Setup

```bash
cd backend
npm install
```

Create `.env` (already included — edit if needed):
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/skillconnect
JWT_SECRET=skillconnect_super_secret_jwt_key_2024
NODE_ENV=development
```

Seed the database with demo data:
```bash
npm run seed
```

Start the backend server:
```bash
npm run dev      # development (auto-restart)
# or
npm start        # production
```

Server runs at: `http://localhost:5000`

---

### 2️⃣ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: `http://localhost:5173`

> The Vite dev server proxies `/api` requests to `http://localhost:5000` automatically.

---

## 🔐 Demo Credentials

All demo passwords: **`password123`**

| Role     | Email                       |
|----------|-----------------------------|
| Admin    | admin@skillconnect.com      |
| Provider | rajesh@email.com            |
| User     | amit@email.com              |

More providers: `priya@email.com`, `meena@email.com`, `venkat@email.com`
More users: `neha@email.com`, `kiran@email.com`

---

## 🗂️ Project Structure

```
skillconnect/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js         # User schema (bcrypt passwords)
│   │   │   ├── Skill.js        # Skills with embedded reviews
│   │   │   ├── Booking.js      # Booking lifecycle
│   │   │   └── Issue.js        # Issue reports
│   │   ├── routes/
│   │   │   ├── auth.js         # Register, login, profile
│   │   │   ├── skills.js       # CRUD + reviews
│   │   │   ├── bookings.js     # Create, accept/reject
│   │   │   └── admin.js        # Stats, user management
│   │   ├── middleware/
│   │   │   └── auth.js         # JWT middleware + role guards
│   │   ├── seed.js             # Database seeder
│   │   └── index.js            # Express server entry
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Login.jsx        # Auth (sign in / register)
    │   │   ├── Navbar.jsx       # Top nav with search & emergency
    │   │   ├── Sidebar.jsx      # Role-based navigation
    │   │   ├── SkillCard.jsx    # Service card with reviews
    │   │   ├── BookingPage.jsx  # Multi-step booking modal
    │   │   ├── BookingRequests.jsx  # Provider booking management
    │   │   ├── AddSkill.jsx     # Create/edit skill form
    │   │   ├── UserDashboard.jsx    # Browse & book services
    │   │   ├── ProviderDashboard.jsx # Manage skills & bookings
    │   │   ├── AdminDashboard.jsx   # Full platform management
    │   │   ├── Emergency.jsx    # Emergency service modal
    │   │   └── AISupport.jsx    # AI chat assistant
    │   ├── contexts/
    │   │   └── AuthContext.jsx  # Global auth state
    │   ├── services/
    │   │   └── api.js           # All API calls (centralised)
    │   └── styles/
    │       ├── global.css       # Full design system
    │       └── Login.css        # Login page styles
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🌐 API Endpoints

### Auth
| Method | Endpoint           | Description          | Auth |
|--------|--------------------|----------------------|------|
| POST   | /api/auth/register | Register new user    | ❌   |
| POST   | /api/auth/login    | Login                | ❌   |
| GET    | /api/auth/me       | Get current user     | ✅   |
| PUT    | /api/auth/profile  | Update profile       | ✅   |

### Skills
| Method | Endpoint               | Description           | Auth       |
|--------|------------------------|-----------------------|------------|
| GET    | /api/skills            | Browse all skills     | ❌         |
| GET    | /api/skills/my         | My skills (provider)  | Provider   |
| POST   | /api/skills            | Create skill          | Provider   |
| PUT    | /api/skills/:id        | Update skill          | Provider   |
| DELETE | /api/skills/:id        | Delete skill          | Provider   |
| POST   | /api/skills/:id/reviews | Add review           | User       |

### Bookings
| Method | Endpoint                    | Description           | Auth     |
|--------|-----------------------------|-----------------------|----------|
| POST   | /api/bookings               | Create booking        | User     |
| GET    | /api/bookings/my            | My bookings           | User     |
| GET    | /api/bookings/requests      | Provider requests     | Provider |
| PATCH  | /api/bookings/:id/status    | Accept / reject       | Provider |

### Admin
| Method | Endpoint                     | Description         | Auth  |
|--------|------------------------------|---------------------|-------|
| GET    | /api/admin/stats             | Platform statistics | Admin |
| GET    | /api/admin/users             | All users           | Admin |
| PATCH  | /api/admin/users/:id/suspend | Suspend user        | Admin |
| PATCH  | /api/admin/users/:id/activate | Activate user      | Admin |
| GET    | /api/admin/issues            | All issues          | Admin |
| PATCH  | /api/admin/issues/:id        | Update issue status | Admin |

---

## ✨ Features

### 👤 User Dashboard
- Browse & search services with live filtering
- Category filter chips
- Book services (multi-step: date → time → payment)
- View and manage own bookings (cancel pending)
- Write and post reviews with star ratings
- Emergency service finder
- AI chat support (SkillBot)

### 🔧 Provider Dashboard
- Manage own skill listings (create, edit, delete)
- View incoming booking requests
- Accept or reject bookings
- Emergency availability flag
- Profile page

### 🛡️ Admin Dashboard
- Real-time platform stats from database
- Skills management table
- Users & Providers management (suspend/activate)
- Reported issues (resolve / investigate)
- Revenue tracking

---

## 🛠️ Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Frontend  | React 18, Vite 5              |
| Styling   | Custom CSS (Syne + Nunito)    |
| State     | React Context API             |
| Backend   | Node.js, Express 4            |
| Database  | MongoDB, Mongoose 8           |
| Auth      | JWT (jsonwebtoken), bcryptjs  |

---

## 🔧 MongoDB Atlas (Cloud)

Replace `MONGO_URI` in `.env`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/skillconnect
```

---

## 📝 Notes

- JWT tokens expire after **7 days**
- All passwords are bcrypt-hashed (10 salt rounds)
- Admin account can only be created via seed or directly in MongoDB
- Skills support real-time rating recalculation after reviews
- Vite proxy handles CORS in development automatically
