# StoreRate — Full Stack Store Rating Application

StoreRate is a role-based store rating platform built with React, Express.js, and PostgreSQL (Supabase). The application allows users to browse stores and submit ratings, store owners to monitor customer feedback, and administrators to manage users and stores through a centralized dashboard.

## Live Demo

Frontend: store-rate-llj75xw5a-suraj-shirke.vercel.app

Backend API: https://store-rate-ps6d.onrender.com/api/health

## Tech Stack

### Frontend

* React 18
* Vite
* React Router DOM
* Axios

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt
* express-validator

### Database

* PostgreSQL (Supabase)

---

## Features

### Authentication

* User Registration
* User Login
* JWT-based Authentication
* Change Password

### Admin Features

* Dashboard statistics
* Create, update and delete users
* Create, update and delete stores
* Search and filter users
* Search and filter stores

### User Features

* Browse stores
* Search stores
* Submit ratings (1–5 stars)
* Update previously submitted ratings
* Change password

### Store Owner Features

* Dedicated dashboard
* View average ratings
* Rating distribution breakdown
* View customer reviews

---

## User Roles

| Role        | Description                        |
| ----------- | ---------------------------------- |
| ADMIN       | Manage users and stores            |
| USER        | Browse and rate stores             |
| STORE_OWNER | Monitor ratings for assigned store |

---

## Project Structure

```text
my-react-app/
├── backend/     Express API (port 5000)
├── frontend/    React + Vite (port 5173)
└── package.json Run both with one command
```

---

## Setup

### 1. Install Dependencies

```bash
npm install
npm run install:all
```

### 2. Configure Backend

Copy:

```text
backend/.env.example
```

to:

```text
backend/.env
```

Fill in:

* `SUPABASE_URL`
* `SUPABASE_SERVICE_ROLE_KEY`
* `JWT_SECRET`
* `FRONTEND_URL` (default: `http://localhost:5173`)

### 3. Setup Database

Run:

```text
backend/supabase-schema.sql
```

inside your Supabase SQL Editor.

### 4. Configure Frontend (Optional)

Copy:

```text
frontend/.env.example
```

to:

```text
frontend/.env
```

if custom API URLs are required.

---

## Development

Start frontend and backend together:

```bash
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend API:

```text
http://localhost:5000/api
```

Health Check:

```text
http://localhost:5000/api/health
```

In development mode, the frontend proxies `/api/*` requests to the backend.

---

## Default Admin Credentials

```text
Email: admin@gmail.com
Password: Admin1234@
```

---

## API Integration

The frontend uses a service layer in `frontend/src/api/`.

| Service     | Purpose                          |
| ----------- | -------------------------------- |
| `auth.js`   | Login, register, change password |
| `admin.js`  | Admin dashboard, users, stores   |
| `stores.js` | Browse stores and submit ratings |
| `owner.js`  | Store owner dashboard            |

Role mapping between frontend and backend is handled in `roles.js`.

---

## Screenshots

Add screenshots inside:

```text
screenshots/
```

Recommended images:

* Login Page
* Admin Dashboard
* Store Management
* User Store Listing
* Store Owner Dashboard

---

## Author

**Suraj Rajendra Shirke**
