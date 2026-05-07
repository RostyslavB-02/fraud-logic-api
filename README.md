# Fraud Logic API

Backend API for fraud transaction detection built with Node.js, Express, PostgreSQL, and Prisma.

## Features

- User registration
- User login with JWT authentication
- Protected routes
- Role-based authorization (USER / ADMIN)
- Transaction creation
- Fraud detection logic
- Fraud statistics
- User transaction history

---

## Tech Stack

- Node.js
- Express.js
- PostgreSQL
- Prisma ORM
- JWT Authentication
- bcrypt
- validator

---

## Installation

Clone the repository:

```bash
git clone https://github.com/RostyslavB-02/fraud-logic-api.git
```

Install dependencies:

```bash
npm install
```

Create `.env` file:

```env
PORT=3000
DATABASE_URL="postgresql://postgres:password@localhost:5432/fraud_db"
JWT_SECRET="your_jwt_secret"
JWT_EXPIRES_IN="1d"
```

Run database migrations:

```bash
npx prisma migrate dev
```

Start server:

```bash
npm run dev
```

---

## API Endpoints

### Auth

#### Register

POST `/api/auth/register`

Request body:

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### Login

POST `/api/auth/login`

Request body:

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

#### Get Current User

GET `/api/auth/me`

Headers:

```text
Authorization: Bearer <token>
```

---

### Transactions

#### Create Transaction

POST `/api/transactions`

Headers:

```text
Authorization: Bearer <token>
```

Request body:

```json
{
  "amount": 15000,
  "country": "RU",
  "deviceIp": "192.168.1.10"
}
```

#### Get My Transactions

GET `/api/transactions/my`

#### Get Fraud Transactions

GET `/api/transactions/fraud`

#### Get Statistics

GET `/api/transactions/stats`

---

## Fraud Rules

Transaction is marked as fraud if:

- Amount > 10000
- Transaction comes from a high-risk country

High-risk countries currently include:

- RU
- KP
- IR

---

## Author

Rostyslav Boichuk
