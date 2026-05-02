import mongoose from 'mongoose'

const accountSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  accountNumber: {
  type: String,
  default: () => Math.floor(100000 + Math.random() * 900000).toString()
},
  accountType: {
    type: String,
    enum: ['savings', 'current', 'fixed'],
    default: 'savings'
  },
  balance: {
    type: Number,
    default: 0,
    min: [0, 'Balance cannot be negative']
  },
  status: {
    type: String,
    enum: ['active', 'inactive', 'closed'],
    default: 'active'
  }
}, {
  timestamps: true
})

// Generate unique account number
accountSchema.pre('save', async function(next) {
  if (!this.accountNumber) {
    // Generate 10-digit account number
    this.accountNumber = 'ACC' + Date.now().toString() + Math.floor(Math.random() * 1000)
  }
  next()
})

const Account = mongoose.model('Account', accountSchema)

export default Account
