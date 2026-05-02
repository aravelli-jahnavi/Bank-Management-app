import User from '../models/User.js'
import Account from '../models/Account.js'
import Transaction from '../models/Transaction.js'
import AuditLog from '../models/AuditLog.js'
import { createAuditLog } from '../middleware/auditMiddleware.js'
import { parse } from 'csv-parse/sync'

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({}).select('-password').sort({ createdAt: -1 })
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get all accounts
// @route   GET /api/admin/accounts
// @access  Private/Admin
export const getAllAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({})
      .populate('userId', 'name email')
      .sort({ createdAt: -1 })
    res.json(accounts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get all transactions
// @route   GET /api/admin/transactions
// @access  Private/Admin
export const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({})
      .populate('accountId', 'accountNumber accountType userId')
      .populate('recipientAccountId', 'accountNumber')
      .sort({ createdAt: -1 })
    res.json(transactions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body

    if (!['customer', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Invalid role' })
    }

    const user = await User.findById(req.params.id)

    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    user.role = role
    await user.save()

    await createAuditLog({ action: 'ADMIN_ROLE_CHANGE', user: req.user, details: `Changed role of ${user.email} to ${role}`, req })

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get dashboard statistics
// @route   GET /api/admin/stats
// @access  Private/Admin
export const getStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments()
    const totalAccounts = await Account.countDocuments()
    const totalTransactions = await Transaction.countDocuments()
    
    const accounts = await Account.find({})
    const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0)

    res.json({
      totalUsers,
      totalAccounts,
      totalTransactions,
      totalBalance
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get audit logs
// @route   GET /api/admin/audit-logs
// @access  Private/Admin
export const getAuditLogs = async (req, res) => {
  try {
    const logs = await AuditLog.find({})
      .sort({ createdAt: -1 })
      .limit(200)
    res.json(logs)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Upload CSV file to bulk-create accounts
// @route   POST /api/admin/upload
// @access  Private/Admin
export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' })
    }

    const content = req.file.buffer.toString('utf8')
    const records = parse(content, { columns: true, skip_empty_lines: true, trim: true })

    const results = []
    for (const row of records) {
      const user = await User.findOne({ email: row.email?.toLowerCase() })
      if (!user) {
        results.push({ email: row.email, status: 'SKIPPED - user not found' })
        continue
      }
      const account = await Account.create({
        userId: user._id,
        accountType: row.accountType || 'savings',
        balance: parseFloat(row.initialBalance) || 0
      })
      results.push({ email: row.email, accountNumber: account.accountNumber, status: 'CREATED' })
    }

    await createAuditLog({
      action: 'FILE_UPLOAD',
      user: req.user,
      details: `CSV uploaded: ${records.length} rows processed, ${results.filter(r => r.status === 'CREATED').length} accounts created`,
      req
    })

    res.json({ message: 'File processed successfully', results })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
