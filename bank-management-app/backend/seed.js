import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import mongoose from 'mongoose'
import User from './models/User.js'
import Account from './models/Account.js'
import Transaction from './models/Transaction.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '.env') })

await mongoose.connect(process.env.MONGODB_URI)
console.log('Connected to MongoDB')

// Clear existing demo data
await User.deleteMany({ email: { $in: ['admin@demo.com', 'user@demo.com'] } })

// Create admin user
const admin = await User.create({
  name: 'Admin User',
  email: 'admin@demo.com',
  password: 'admin123',
  role: 'admin'
})

// Create regular user
const customer = await User.create({
  name: 'Demo Customer',
  email: 'user@demo.com',
  password: 'password123',
  role: 'customer'
})

// Create accounts for customer
const acc1 = await Account.create({ userId: customer._id, accountType: 'savings', balance: 50000 })
const acc2 = await Account.create({ userId: customer._id, accountType: 'current', balance: 25000 })

// Create a sample transaction
await Transaction.create({ accountId: acc1._id, transactionType: 'deposit', amount: 50000, status: 'completed', description: 'Initial deposit' })
await Transaction.create({ accountId: acc2._id, transactionType: 'deposit', amount: 25000, status: 'completed', description: 'Initial deposit' })

console.log('✅ Seed complete!')
console.log('   Admin:    admin@demo.com  / admin123')
console.log('   Customer: user@demo.com   / password123')
await mongoose.disconnect()
