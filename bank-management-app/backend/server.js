import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import connectDB from './config/db.js'
import { errorHandler, notFound } from './middleware/errorMiddleware.js'

// Import routes
import authRoutes from './routes/authRoutes.js'
import accountRoutes from './routes/accountRoutes.js'
import transactionRoutes from './routes/transactionRoutes.js'
import adminRoutes from './routes/adminRoutes.js'

// Load environment variables from the backend folder regardless of cwd
const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, '.env') })

// Connect to database
connectDB()

// Initialize express app
const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/accounts', accountRoutes)
app.use('/api/transactions', transactionRoutes)
app.use('/api/admin', adminRoutes)

// Root route
app.get('/', (req, res) => {
  res.json({
    message: '🏦 Bank Management System API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      accounts: '/api/accounts',
      transactions: '/api/transactions',
      admin: '/api/admin'
    }
  })
})

// Health check route
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// Error handling middleware (must be last)
app.use(notFound)
app.use(errorHandler)

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   🏦 Bank Management System Server        ║
║   ✅ Server running on port ${PORT}          ║
║   📡 API: http://localhost:${PORT}           ║
║   🗄️  Database: MongoDB                    ║
╚════════════════════════════════════════════╝
  `)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log(`❌ Error: ${err.message}`)
  process.exit(1)
})
