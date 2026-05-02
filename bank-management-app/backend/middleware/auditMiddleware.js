import AuditLog from '../models/AuditLog.js'

/**
 * Creates an audit log entry.
 * Call this from controllers after an action completes.
 *
 * @param {Object} options
 * @param {string} options.action  - One of the AuditLog action enums
 * @param {Object} options.user    - req.user (may be null for public routes)
 * @param {string} options.details - Human-readable description
 * @param {number} [options.amount]  - For financial transactions
 * @param {string} [options.status]  - 'SUCCESS' | 'FAILED'
 * @param {Object} [options.req]   - Express request (for IP address)
 */
export const createAuditLog = async ({ action, user, details, amount = null, status = 'SUCCESS', req = null }) => {
  try {
    await AuditLog.create({
      action,
      userId: user?._id || null,
      userEmail: user?.email || 'Unknown',
      details,
      amount,
      status,
      ipAddress: req ? (req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'Unknown') : 'Unknown'
    })
  } catch (err) {
    // Audit log failure should never crash the main operation
    console.error('Audit log error:', err.message)
  }
}
