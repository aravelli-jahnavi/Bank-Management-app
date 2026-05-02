import express from 'express'
import multer from 'multer'
import {
  getAllUsers,
  getAllAccounts,
  getAllTransactions,
  updateUserRole,
  getStats,
  getAuditLogs,
  uploadFile
} from '../controllers/adminController.js'
import { protect, admin } from '../middleware/authMiddleware.js'

const router = express.Router()

// Multer: store file in memory (no disk write)
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } })

// All routes are protected and require admin role
router.get('/users', protect, admin, getAllUsers)
router.get('/accounts', protect, admin, getAllAccounts)
router.get('/transactions', protect, admin, getAllTransactions)
router.get('/stats', protect, admin, getStats)
router.put('/users/:id/role', protect, admin, updateUserRole)
router.get('/audit-logs', protect, admin, getAuditLogs)
router.post('/upload', protect, admin, upload.single('file'), uploadFile)

export default router
