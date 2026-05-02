import Transaction from '../models/Transaction.js'
import Account from '../models/Account.js'
import { createAuditLog } from '../middleware/auditMiddleware.js'

// @desc    Deposit money
// @route   POST /api/transactions/deposit
// @access  Private
export const deposit = async (req, res) => {
  try {
    const { accountId, amount } = req.body

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' })
    }

    const account = await Account.findById(accountId)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    account.balance += amount
    await account.save()

    const transaction = await Transaction.create({
      accountId,
      transactionType: 'deposit',
      amount,
      status: 'completed'
    })

    await createAuditLog({ action: 'DEPOSIT', user: req.user, details: `Deposited ₹${amount} to account ${account.accountNumber}`, amount, req })
    res.status(201).json(transaction)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Withdraw money
// @route   POST /api/transactions/withdraw
// @access  Private
export const withdraw = async (req, res) => {
  try {
    const { accountId, amount } = req.body

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' })
    }

    const account = await Account.findById(accountId)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    if (account.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' })
    }

    account.balance -= amount
    await account.save()

    const transaction = await Transaction.create({
      accountId,
      transactionType: 'withdraw',
      amount,
      status: 'completed'
    })

    await createAuditLog({ action: 'WITHDRAWAL', user: req.user, details: `Withdrew ₹${amount} from account ${account.accountNumber}`, amount, req })
    res.status(201).json(transaction)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Transfer money
// @route   POST /api/transactions/transfer
// @access  Private
export const transfer = async (req, res) => {
  try {
    const { accountId, recipientAccountNumber, amount } = req.body

    if (amount <= 0) {
      return res.status(400).json({ message: 'Amount must be greater than 0' })
    }

    const senderAccount = await Account.findById(accountId)

    if (!senderAccount) {
      return res.status(404).json({ message: 'Sender account not found' })
    }

    if (senderAccount.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const recipientAccount = await Account.findOne({ accountNumber: recipientAccountNumber })

    if (!recipientAccount) {
      return res.status(404).json({ message: 'Recipient account not found' })
    }

    if (senderAccount._id.toString() === recipientAccount._id.toString()) {
      return res.status(400).json({ message: 'Cannot transfer to the same account' })
    }

    if (senderAccount.balance < amount) {
      return res.status(400).json({ message: 'Insufficient balance' })
    }

    senderAccount.balance -= amount
    recipientAccount.balance += amount

    await senderAccount.save()
    await recipientAccount.save()

    const senderTransaction = await Transaction.create({
      accountId,
      transactionType: 'transfer',
      amount,
      recipientAccountId: recipientAccount._id,
      status: 'completed'
    })

    await Transaction.create({
      accountId: recipientAccount._id,
      transactionType: 'deposit',
      amount,
      status: 'completed',
      description: `Transfer from ${senderAccount.accountNumber}`
    })

    await createAuditLog({ action: 'TRANSFER', user: req.user, details: `Transferred ₹${amount} from ${senderAccount.accountNumber} to ${recipientAccount.accountNumber}`, amount, req })
    res.status(201).json(senderTransaction)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get transactions for an account
// @route   GET /api/transactions/:accountId
// @access  Private
export const getTransactions = async (req, res) => {
  try {
    const account = await Account.findById(req.params.accountId)

    if (!account) {
      return res.status(404).json({ message: 'Account not found' })
    }

    if (account.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    const transactions = await Transaction.find({ accountId: req.params.accountId })
      .sort({ createdAt: -1 })

    res.json(transactions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// @desc    Get all transactions for user
// @route   GET /api/transactions
// @access  Private
export const getAllTransactions = async (req, res) => {
  try {
    const accounts = await Account.find({ userId: req.user._id })
    const accountIds = accounts.map(acc => acc._id)

    const transactions = await Transaction.find({ accountId: { $in: accountIds } })
      .sort({ createdAt: -1 })

    res.json(transactions)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}