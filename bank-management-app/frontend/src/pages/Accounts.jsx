import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { accountAPI } from '../services/api'
import { toast } from 'react-toastify'
import { FaWallet, FaPlus, FaTimes, FaEdit, FaTrash } from 'react-icons/fa'

const Accounts = () => {
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({
    accountType: 'savings',
    initialBalance: 0
  })

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts()
      setAccounts(response.data)
    } catch (error) {
      toast.error('Failed to fetch accounts')
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      await accountAPI.createAccount(formData)
      toast.success('Account created successfully!')
      setShowModal(false)
      setFormData({ accountType: 'savings', initialBalance: 0 })
      fetchAccounts()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create account')
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this account?')) return

    try {
      await accountAPI.deleteAccount(id)
      toast.success('Account deleted successfully')
      fetchAccounts()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete account')
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading accounts...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">My Accounts</h1>
            <p className="text-gray-600">Manage your bank accounts</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center gap-2"
          >
            <FaPlus /> Create New Account
          </button>
        </div>

        {accounts.length === 0 ? (
          <div className="card text-center py-16">
            <FaWallet className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Accounts Yet</h3>
            <p className="text-gray-500 mb-6">Create your first bank account to get started</p>
            <button onClick={() => setShowModal(true)} className="btn-primary">
              <FaPlus className="inline mr-2" /> Create Account
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accounts.map((account) => (
              <div key={account._id} className="card hover:scale-105 transition-transform">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                    <FaWallet className="text-2xl text-white" />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleDelete(account._id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-500 font-medium uppercase tracking-wide mb-1">
                    {account.accountType} Account
                  </p>
                  <p className="text-xl font-bold text-gray-900 mb-1">
                    {account.accountNumber}
                  </p>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    account.status === 'active' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-red-100 text-red-700'
                  }`}>
                    {account.status}
                  </span>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-500 mb-1">Current Balance</p>
                  <p className="text-3xl font-bold text-gray-900">₹{account.balance.toLocaleString()}</p>
                </div>

                <div className="mt-4 text-xs text-gray-500">
                  Created: {new Date(account.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Account Modal */}
        {showModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
              >
                <FaTimes className="text-2xl" />
              </button>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Create New Account</h2>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Account Type
                  </label>
                  <select
                    value={formData.accountType}
                    onChange={(e) => setFormData({ ...formData, accountType: e.target.value })}
                    className="input-field"
                  >
                    <option value="savings">Savings Account</option>
                    <option value="current">Current Account</option>
                    <option value="fixed">Fixed Deposit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Initial Balance (₹)
                  </label>
                  <input
                    type="number"
                    value={formData.initialBalance}
                    onChange={(e) => setFormData({ ...formData, initialBalance: Number(e.target.value) })}
                    className="input-field"
                    placeholder="0"
                    min="0"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 btn-primary">
                    Create Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Accounts
