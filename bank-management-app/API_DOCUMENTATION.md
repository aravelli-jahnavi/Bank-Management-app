# API Documentation

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected routes require a JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

---

## Authentication Endpoints

### 1. Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (201):**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "customer",
  "token": "jwt_token_here"
}
```

---

### 2. Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "token": "jwt_token_here",
  "user": {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer"
  }
}
```

---

### 3. Get User Profile
**GET** `/auth/profile`  
**Auth Required:** Yes

**Success Response (200):**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "customer",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

---

## Account Endpoints

### 1. Create Account
**POST** `/accounts`  
**Auth Required:** Yes

**Request Body:**
```json
{
  "accountType": "savings",
  "initialBalance": 5000
}
```

**Success Response (201):**
```json
{
  "_id": "account_id",
  "userId": "user_id",
  "accountNumber": "ACC1234567890",
  "accountType": "savings",
  "balance": 5000,
  "status": "active",
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

---

### 2. Get All User Accounts
**GET** `/accounts`  
**Auth Required:** Yes

**Success Response (200):**
```json
[
  {
    "_id": "account_id",
    "accountNumber": "ACC1234567890",
    "accountType": "savings",
    "balance": 5000,
    "status": "active"
  }
]
```

---

### 3. Get Account by ID
**GET** `/accounts/:id`  
**Auth Required:** Yes

**Success Response (200):**
```json
{
  "_id": "account_id",
  "accountNumber": "ACC1234567890",
  "accountType": "savings",
  "balance": 5000,
  "status": "active"
}
```

---

### 4. Update Account
**PUT** `/accounts/:id`  
**Auth Required:** Yes

**Request Body:**
```json
{
  "accountType": "current",
  "status": "active"
}
```

**Success Response (200):**
```json
{
  "_id": "account_id",
  "accountNumber": "ACC1234567890",
  "accountType": "current",
  "balance": 5000,
  "status": "active"
}
```

---

### 5. Delete Account
**DELETE** `/accounts/:id`  
**Auth Required:** Yes

**Success Response (200):**
```json
{
  "message": "Account deleted successfully"
}
```

---

## Transaction Endpoints

### 1. Deposit Money
**POST** `/transactions/deposit`  
**Auth Required:** Yes

**Request Body:**
```json
{
  "accountId": "account_id",
  "amount": 1000
}
```

**Success Response (201):**
```json
{
  "_id": "transaction_id",
  "accountId": "account_id",
  "transactionType": "deposit",
  "amount": 1000,
  "status": "completed",
  "date": "2024-01-01T00:00:00.000Z"
}
```

---

### 2. Withdraw Money
**POST** `/transactions/withdraw`  
**Auth Required:** Yes

**Request Body:**
```json
{
  "accountId": "account_id",
  "amount": 500
}
```

**Success Response (201):**
```json
{
  "_id": "transaction_id",
  "accountId": "account_id",
  "transactionType": "withdraw",
  "amount": 500,
  "status": "completed",
  "date": "2024-01-01T00:00:00.000Z"
}
```

**Error Response (400):**
```json
{
  "message": "Insufficient balance"
}
```

---

### 3. Transfer Money
**POST** `/transactions/transfer`  
**Auth Required:** Yes

**Request Body:**
```json
{
  "accountId": "sender_account_id",
  "recipientAccountNumber": "ACC0987654321",
  "amount": 1500
}
```

**Success Response (201):**
```json
{
  "_id": "transaction_id",
  "accountId": "sender_account_id",
  "transactionType": "transfer",
  "amount": 1500,
  "recipientAccountId": "recipient_account_id",
  "status": "completed",
  "date": "2024-01-01T00:00:00.000Z"
}
```

---

### 4. Get All User Transactions
**GET** `/transactions`  
**Auth Required:** Yes

**Success Response (200):**
```json
[
  {
    "_id": "transaction_id",
    "accountId": "account_id",
    "transactionType": "deposit",
    "amount": 1000,
    "status": "completed",
    "date": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 5. Get Account Transactions
**GET** `/transactions/:accountId`  
**Auth Required:** Yes

**Success Response (200):**
```json
[
  {
    "_id": "transaction_id",
    "accountId": "account_id",
    "transactionType": "deposit",
    "amount": 1000,
    "status": "completed",
    "date": "2024-01-01T00:00:00.000Z"
  }
]
```

---

## Admin Endpoints
**Note:** All admin endpoints require admin role

### 1. Get All Users
**GET** `/admin/users`  
**Auth Required:** Yes (Admin)

**Success Response (200):**
```json
[
  {
    "_id": "user_id",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 2. Get All Accounts
**GET** `/admin/accounts`  
**Auth Required:** Yes (Admin)

**Success Response (200):**
```json
[
  {
    "_id": "account_id",
    "userId": {
      "_id": "user_id",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "accountNumber": "ACC1234567890",
    "accountType": "savings",
    "balance": 5000,
    "status": "active"
  }
]
```

---

### 3. Get All Transactions
**GET** `/admin/transactions`  
**Auth Required:** Yes (Admin)

**Success Response (200):**
```json
[
  {
    "_id": "transaction_id",
    "accountId": {
      "accountNumber": "ACC1234567890",
      "accountType": "savings"
    },
    "transactionType": "deposit",
    "amount": 1000,
    "status": "completed",
    "date": "2024-01-01T00:00:00.000Z"
  }
]
```

---

### 4. Update User Role
**PUT** `/admin/users/:id/role`  
**Auth Required:** Yes (Admin)

**Request Body:**
```json
{
  "role": "admin"
}
```

**Success Response (200):**
```json
{
  "_id": "user_id",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "admin"
}
```

---

### 5. Get System Statistics
**GET** `/admin/stats`  
**Auth Required:** Yes (Admin)

**Success Response (200):**
```json
{
  "totalUsers": 10,
  "totalAccounts": 25,
  "totalTransactions": 150,
  "totalBalance": 125000
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid user data"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 403 Forbidden
```json
{
  "message": "Not authorized as admin"
}
```

### 404 Not Found
```json
{
  "message": "Account not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error message"
}
```
