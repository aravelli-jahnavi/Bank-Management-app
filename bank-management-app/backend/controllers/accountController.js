import Account from '../models/Account.js'
import { createAuditLog } from '../middleware/auditMiddleware.js'

// @desc    Create new account
// @route   POST /api/accounts
// @access  Private
export const createAccount = async (req, res) => {
  try {
    const { accountType, initialBalance } = req.body

    const account = await Account.create({
      userId: req.user._id,
      accountType,
      balance: initialBalance || 0
    })

    await createAuditLog({ action: 'ACCOUNT_CREATED', user: req.user, details: `${accountType} account created`, req })
    res.status(201).json(account)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get all accounts for logged-in user
// @route   GET /api/accounts
// @access  Private
export const getAccounts = async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.user._id })
    res.json(accounts)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get single account by ID
// @route   GET /api/accounts/:id
// @access  Private
export const getAccountById = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    // Check if account belongs to user
    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    res.json(account)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Update account
// @route   PUT /api/accounts/:id
// @access  Private
export const updateAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    // Check if account belongs to user
    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const { accountType, status } = req.body

    account.accountType = accountType || account.accountType
    account.status = status || account.status

    const updatedAccount = await account.save()
    res.json(updatedAccount)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Delete account
// @route   DELETE /api/accounts/:id
// @access  Private
export const deleteAccount = async (req, res) => {
  try {
    const account = await Account.findById(req.params.id)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    // Check if account belongs to user
    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    // Check if account has balance
    if (account.balance > 0) {
      return res.status(400).json({ message: 'Cannot delete account with balance. Withdraw all funds first.' })
    }

    await Account.deleteOne({ _id: req.params.id })
    await createAuditLog({ action: 'ACCOUNT_DELETED', user: req.user, details: `Account ${account.accountNumber} deleted`, req })
    res.json({ message: 'Account deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
