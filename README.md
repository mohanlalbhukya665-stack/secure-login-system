# Secure Authentication System

A secure backend authentication system built using Node.js, Express.js, SQLite, bcrypt, and JWT authentication.

---

## Features

- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Token Authentication
- Protected Dashboard Route
- SQLite Database
- Express Middleware Security
- API Testing with Postman

---

## Technologies Used

- Node.js
- Express.js
- SQLite
- bcrypt
- JSON Web Token (JWT)
- Postman

---

## Project Structure

```bash
secure_auth
│
├── config
│   └── db.js
│
├── controllers
│   └── authController.js
│
├── middleware
│   └── authMiddleware.js
│
├── routes
│   └── authRoutes.js
│
├── public
│
├── database.db
├── server.js
├── package.json
├── README.md
└── .gitignore
```

---

## Installation

### Clone Repository

```bash
git clone YOUR_GITHUB_REPO_LINK
```

### Open Project

```bash
cd secure_auth
```

### Install Dependencies

```bash
npm install
```

### Run Server

```bash
npm run dev
```

---

## Server

```bash
http://localhost:5000
```

---

## API Endpoints

### Register User

```http
POST /api/auth/register
```

#### Request Body

```json
{
  "username": "sam",
  "email": "sam@gmail.com",
  "password": "sam12345"
}
```

---

### Login User

```http
POST /api/auth/login
```

#### Request Body

```json
{
  "email": "sam@gmail.com",
  "password": "sam12345"
}
```

---

### Protected Dashboard Route

```http
GET /api/auth/dashboard
```

#### Headers

```http
Authorization: Bearer YOUR_TOKEN
```

---

## Security Features

- Password hashing using bcrypt
- JWT authentication
- Protected routes
- Middleware authorization
- Secure backend structure

---

## Future Improvements

- Frontend UI
- Logout Feature
- Forgot Password
- Email Verification
- Two-Factor Authentication (2FA)
- Admin Dashboard

---

## Author

Sam