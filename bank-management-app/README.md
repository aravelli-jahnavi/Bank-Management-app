# 🏦 Bank Management System

A full-stack MERN (MongoDB, Express, React, Node.js) application for managing banking operations with JWT authentication.

## ✨ Features

### User Features
- ✅ User Registration & Login with JWT Authentication
- ✅ Create Multiple Bank Accounts (Savings, Current, Fixed)
- ✅ View Account Details & Balance
- ✅ Deposit Money
- ✅ Withdraw Money
- ✅ Transfer Money Between Accounts
- ✅ View Transaction History with Filters

### Admin Features
- ✅ View All Users & Manage Roles
- ✅ View All Accounts & Transactions
- ✅ System Statistics Dashboard

### Security
- ✅ Password Hashing with bcrypt
- ✅ JWT Token Authentication
- ✅ Protected Routes & Role-based Access
- ✅ MongoDB Transactions for Data Integrity

## 🛠️ Tech Stack

**Frontend:** React.js, Vite, TailwindCSS, React Router, Axios, Context API  
**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcryptjs  

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (v5+)

### Installation

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

3. **Start MongoDB**
```bash
mongod
```

4. **Start Backend** (Terminal 1)
```bash
cd backend
npm run dev
```

5. **Start Frontend** (Terminal 2)
```bash
cd frontend
npm run dev
```

6. **Open Browser**
Navigate to: http://localhost:5173

## 📝 Default Configuration

- Frontend: http://localhost:5173
- Backend: http://localhost:5000
- MongoDB: mongodb://localhost:27017/bank_management

## 🎯 Usage Guide

1. **Register** a new account
2. **Login** with your credentials
3. **Create** a bank account
4. **Deposit** money to start
5. **Transfer** between accounts or **Withdraw** funds
6. **View** transaction history

### Creating Admin User
After registration, update role in MongoDB:
```javascript
db.users.updateOne(
  { email: "your@email.com" },
  { $set: { role: "admin" } }
)
```

## 📁 Project Structure

```
bank-management-app/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   └── services/
│   └── package.json
├── backend/           # Express backend
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
└── README.md
```

## 🔒 Security Features

- Passwords hashed with bcrypt (10 rounds)
- JWT tokens with 30-day expiration
- Protected API routes
- Role-based authorization
- Transaction atomicity with MongoDB sessions

## 📞 Support

For issues or questions, please check the troubleshooting section in the full documentation.

---
Created with ❤️ by Karthi
