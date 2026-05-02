import mongoose from 'mongoose'

const auditLogSchema = new mongoose.Schema({
  action: {
    type: String,
    required: true,
    enum: [
      'USER_REGISTER',
      'USER_LOGIN',
      'USER_LOGOUT',
      'ACCOUNT_CREATED',
      'ACCOUNT_UPDATED',
      'ACCOUNT_DELETED',
      'DEPOSIT',
      'WITHDRAWAL',
      'TRANSFER',
      'ADMIN_ROLE_CHANGE',
      'FILE_UPLOAD'
    ]
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false
  },
  userEmail: {
    type: String,
    default: 'Unknown'
  },
  details: {
    type: String,
    default: ''
  },
  amount: {
    type: Number,
    default: null
  },
  status: {
    type: String,
    enum: ['SUCCESS', 'FAILED'],
    default: 'SUCCESS'
  },
  ipAddress: {
    type: String,
    default: 'Unknown'
  }
}, {
  timestamps: true
})

const AuditLog = mongoose.model('AuditLog', auditLogSchema)

export default AuditLog
