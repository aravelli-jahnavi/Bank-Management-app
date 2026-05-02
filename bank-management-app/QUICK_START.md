# 🚀 Quick Start Guide - Bank Management System

## 📥 Step 1: Extract the Project

Extract the `bank-management-app.tar.gz` file:

```bash
tar -xzf bank-management-app.tar.gz
cd bank-management-app
```

## 📋 Step 2: Prerequisites Check

Make sure you have installed:
- ✅ Node.js (v16 or higher) - https://nodejs.org/
- ✅ MongoDB (v5 or higher) - https://www.mongodb.com/try/download/community

Check versions:
```bash
node -v
npm -v
mongod --version
```

## ⚡ Step 3: Quick Install (Recommended)

Run the setup script:
```bash
chmod +x setup.sh
./setup.sh
```

OR manually install:

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

## 🗄️ Step 4: Start MongoDB

Open a new terminal and start MongoDB:
```bash
mongod
```

Keep this terminal running!

## 🎯 Step 5: Start the Application

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

You should see:
```
╔════════════════════════════════════════════╗
║   🏦 Bank Management System Server        ║
║   ✅ Server running on port 5000          ║
║   📡 API: http://localhost:5000           ║
║   🗄️  Database: MongoDB                    ║
╚════════════════════════════════════════════╝
✅ MongoDB Connected: localhost
```

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## 🌐 Step 6: Open the Application

Open your browser and go to:
```
http://localhost:5173
```

You should see the beautiful landing page! 🎉

## 👤 Step 7: Create Your First Account

1. Click **"Get Started"** or **"Register"**
2. Fill in:
   - Name: Your Name
   - Email: your@email.com
   - Password: password123 (or any secure password)
3. Click **"Create Account"**
4. You'll be redirected to login
5. Login with your credentials
6. Welcome to your Dashboard! 🎊

## 💰 Step 8: Try the Features

### Create a Bank Account
1. Click **"Accounts"** in navbar
2. Click **"Create New Account"**
3. Select account type (Savings/Current/Fixed)
4. Enter initial balance (e.g., 10000)
5. Click **"Create Account"**

### Deposit Money
1. Click **"Transfer"** in navbar
2. Select **"Deposit"** tab
3. Choose your account
4. Enter amount (e.g., 5000)
5. Click **"Deposit Money"**

### Make a Transfer
1. Create a second account first
2. Go to **"Transfer"** → **"Transfer"** tab
3. Select sender account
4. Enter recipient account number
5. Enter amount
6. Click **"Transfer Money"**

### View Transaction History
1. Click **"Transactions"** in navbar
2. See all your transactions
3. Use filters to sort by type or account

## 🔐 Step 9: Create an Admin User (Optional)

1. Register a new user normally
2. Open MongoDB shell or Compass
3. Run this command:
```javascript
use bank_management
db.users.updateOne(
  { email: "admin@example.com" },
  { $set: { role: "admin" } }
)
```
4. Login with that account
5. Access **"Admin"** in navbar

## 🎨 Features to Explore

✅ **Dashboard** - View all accounts and recent transactions
✅ **Accounts** - Create, view, and manage bank accounts
✅ **Transfer** - Deposit, withdraw, and transfer money
✅ **Transactions** - Complete transaction history with filters
✅ **Admin Panel** - Manage all users and accounts (admin only)

## 🐛 Troubleshooting

### MongoDB Connection Error
**Problem:** `Error: connect ECONNREFUSED`
**Solution:** Make sure MongoDB is running:
```bash
mongod
```

### Port Already in Use
**Problem:** `EADDRINUSE: address already in use`
**Solution:** Kill the process or change port in `.env`:
```bash
# Find and kill process
lsof -ti:5000 | xargs kill -9

# Or change port in backend/.env
PORT=5001
```

### Cannot Find Module
**Problem:** `Cannot find module 'express'`
**Solution:** Reinstall dependencies:
```bash
cd backend
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
**Problem:** CORS policy blocking requests
**Solution:** Make sure backend is running on port 5000

### JWT Token Invalid
**Problem:** "Not authorized" errors
**Solution:** 
1. Open browser DevTools (F12)
2. Go to Application → Local Storage
3. Clear all data
4. Refresh and login again

## 📚 Next Steps

1. ✅ Read `README.md` for detailed documentation
2. ✅ Check `API_DOCUMENTATION.md` for API reference
3. ✅ Review `PROJECT_SUMMARY.md` for project details
4. ✅ Customize the `.env` file for your needs
5. ✅ Explore the code and make it your own!

## 🎓 Learning Resources

- **React Docs:** https://react.dev/
- **Express Docs:** https://expressjs.com/
- **MongoDB Docs:** https://www.mongodb.com/docs/
- **TailwindCSS:** https://tailwindcss.com/docs

## 💡 Tips

- Keep MongoDB terminal running in background
- Use separate terminals for backend and frontend
- Check browser console for errors (F12)
- Use Postman to test API endpoints
- Start with small transactions to test

## 🎯 Default URLs

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000
- **API Health:** http://localhost:5000/health
- **MongoDB:** mongodb://localhost:27017/bank_management

---

**Enjoy building your banking system! 🏦✨**

If you face any issues, check the troubleshooting section above or review the documentation files.

Happy Coding! 🚀
