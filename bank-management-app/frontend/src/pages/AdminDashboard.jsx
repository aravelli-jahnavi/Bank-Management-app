import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { adminAPI } from '../services/api'
import { toast } from 'react-toastify'
import { FaUsers, FaWallet, FaExchangeAlt, FaChartBar, FaUserShield, FaFileUpload, FaHistory } from 'react-icons/fa'

const AdminDashboard = () => {
  const [users, setUsers] = useState([])
  const [accounts, setAccounts] = useState([])
  const [transactions, setTransactions] = useState([])
  const [auditLogs, setAuditLogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')
  const [uploadFile, setUploadFile] = useState(null)
  const [uploadLoading, setUploadLoading] = useState(false)
  const [uploadResults, setUploadResults] = useState(null)

  useEffect(() => {
    fetchAdminData()
  }, [])

  const fetchAdminData = async () => {
    try {
      const [usersRes, accountsRes, transactionsRes, auditRes] = await Promise.all([
        adminAPI.getAllUsers(),
        adminAPI.getAllAccounts(),
        adminAPI.getAllTransactions(),
        adminAPI.getAuditLogs()
      ])

      setUsers(usersRes.data)
      setAccounts(accountsRes.data)
      setTransactions(transactionsRes.data)
      setAuditLogs(auditRes.data)
    } catch (error) {
      toast.error('Failed to fetch admin data')
    } finally {
      setLoading(false)
    }
  }

  const updateUserRole = async (userId, newRole) => {
    try {
      await adminAPI.updateUserRole(userId, newRole)
      toast.success('User role updated successfully')
      fetchAdminData()
    } catch (error) {
      toast.error('Failed to update user role')
    }
  }

  const handleFileUpload = async (e) => {
    e.preventDefault()
    if (!uploadFile) return toast.error('Please select a CSV file')
    setUploadLoading(true)
    setUploadResults(null)
    try {
      const formData = new FormData()
      formData.append('file', uploadFile)
      const res = await adminAPI.uploadFile(formData)
      setUploadResults(res.data.results)
      toast.success(res.data.message)
      fetchAdminData()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Upload failed')
    } finally {
      setUploadLoading(false)
    }
  }

  const stats = {
    totalUsers: users.length,
    totalAccounts: accounts.length,
    totalTransactions: transactions.length,
    totalBalance: accounts.reduce((sum, acc) => sum + acc.balance, 0),
    activeAccounts: accounts.filter(acc => acc.status === 'active').length,
    completedTransactions: transactions.filter(t => t.status === 'completed').length
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading admin dashboard...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2 flex items-center gap-3">
            <FaUserShield className="text-blue-600" />
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Manage users, accounts, and monitor system activity</p>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Total Users</h3>
              <FaUsers className="text-3xl opacity-75" />
            </div>
            <p className="text-4xl font-bold">{stats.totalUsers}</p>
            <p className="text-sm opacity-75 mt-2">Registered users</p>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Total Accounts</h3>
              <FaWallet className="text-3xl opacity-75" />
            </div>
            <p className="text-4xl font-bold">{stats.totalAccounts}</p>
            <p className="text-sm opacity-75 mt-2">{stats.activeAccounts} active</p>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Transactions</h3>
              <FaExchangeAlt className="text-3xl opacity-75" />
            </div>
            <p className="text-4xl font-bold">{stats.totalTransactions}</p>
            <p className="text-sm opacity-75 mt-2">{stats.completedTransactions} completed</p>
          </div>

          <div className="card bg-gradient-to-br from-orange-500 to-orange-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Total Balance</h3>
              <FaChartBar className="text-3xl opacity-75" />
            </div>
            <p className="text-4xl font-bold">₹{stats.totalBalance.toLocaleString()}</p>
            <p className="text-sm opacity-75 mt-2">System-wide</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {['overview', 'users', 'accounts', 'transactions', 'audit-logs', 'file-upload'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-semibold capitalize transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab === 'audit-logs' ? '📋 Audit Logs' : tab === 'file-upload' ? '📁 File Upload' : tab}
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === 'overview' && (
          <div className="grid lg:grid-cols-2 gap-8">
            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Users</h2>
              <div className="space-y-3">
                {users.slice(0, 5).map((user) => (
                  <div key={user._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900">{user.name}</p>
                      <p className="text-sm text-gray-500">{user.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
              <div className="space-y-3">
                {transactions.slice(0, 5).map((transaction) => (
                  <div key={transaction._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg">
                    <div>
                      <p className="font-semibold text-gray-900 capitalize">{transaction.transactionType}</p>
                      <p className="text-sm text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">₹{transaction.amount.toLocaleString()}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        transaction.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Users</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Name</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Email</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Role</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Joined</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-semibold text-gray-900">{user.name}</td>
                      <td className="py-4 px-4 text-gray-600">{user.email}</td>
                      <td className="py-4 px-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                        }`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 text-sm">
                        {new Date(user.createdAt).toLocaleDateString()}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <select
                          value={user.role}
                          onChange={(e) => updateUserRole(user._id, e.target.value)}
                          className="px-3 py-1 rounded-lg border-2 border-gray-200 text-sm"
                        >
                          <option value="customer">Customer</option>
                          <option value="admin">Admin</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'accounts' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Accounts</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Account Number</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Type</th>
                    <th className="text-right py-4 px-4 font-semibold text-gray-700">Balance</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-700">Status</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Created</th>
                  </tr>
                </thead>
                <tbody>
                  {accounts.map((account) => (
                    <tr key={account._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 font-semibold text-gray-900">{account.accountNumber}</td>
                      <td className="py-4 px-4 text-gray-600 capitalize">{account.accountType}</td>
                      <td className="py-4 px-4 text-right font-bold text-gray-900">
                        ₹{account.balance.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          account.status === 'active' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {account.status}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-gray-600 text-sm">
                        {new Date(account.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">All Transactions</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Type</th>
                    <th className="text-right py-4 px-4 font-semibold text-gray-700">Amount</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-sm text-gray-600">
                        {new Date(transaction.date).toLocaleString()}
                      </td>
                      <td className="py-4 px-4 capitalize font-semibold text-gray-900">
                        {transaction.transactionType}
                      </td>
                      <td className="py-4 px-4 text-right font-bold text-gray-900">
                        ₹{transaction.amount.toLocaleString()}
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          transaction.status === 'completed' 
                            ? 'bg-green-100 text-green-700' 
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {transaction.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Audit Logs Tab */}
        {activeTab === 'audit-logs' && (
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <FaHistory className="text-blue-600" /> Audit Logs & History
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Time</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">User</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Details</th>
                    <th className="text-center py-3 px-4 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.length === 0 ? (
                    <tr><td colSpan="5" className="py-8 text-center text-gray-400">No audit logs yet. Perform some actions to see them here.</td></tr>
                  ) : auditLogs.map((log) => (
                    <tr key={log._id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4 text-sm text-gray-500">{new Date(log.createdAt).toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className="px-2 py-1 rounded bg-blue-50 text-blue-700 text-xs font-mono font-bold">{log.action}</span>
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-700">{log.userEmail}</td>
                      <td className="py-3 px-4 text-sm text-gray-600">{log.details}</td>
                      <td className="py-3 px-4 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          log.status === 'SUCCESS' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>{log.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* File Upload Tab */}
        {activeTab === 'file-upload' && (
          <div className="card max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
              <FaFileUpload className="text-blue-600" /> File Upload & Parsing Service
            </h2>
            <p className="text-gray-500 mb-6 text-sm">
              Upload a CSV file to bulk-create bank accounts. Required columns: <code className="bg-gray-100 px-1 rounded">email, accountType, initialBalance</code>
            </p>
            <form onSubmit={handleFileUpload} className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
                <FaFileUpload className="text-4xl text-gray-300 mx-auto mb-3" />
                <input
                  type="file"
                  accept=".csv"
                  onChange={(e) => setUploadFile(e.target.files[0])}
                  className="block mx-auto text-sm text-gray-600"
                />
                {uploadFile && <p className="mt-2 text-sm text-green-600 font-semibold">Selected: {uploadFile.name}</p>}
              </div>
              <button
                type="submit"
                disabled={uploadLoading}
                className="w-full btn-primary py-3 rounded-lg font-semibold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {uploadLoading ? 'Processing...' : 'Upload & Process CSV'}
              </button>
            </form>

            {uploadResults && (
              <div className="mt-6">
                <h3 className="font-bold text-gray-800 mb-3">Processing Results:</h3>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {uploadResults.map((r, i) => (
                    <div key={i} className={`flex justify-between px-4 py-2 rounded-lg text-sm ${
                      r.status === 'CREATED' ? 'bg-green-50 text-green-800' : 'bg-yellow-50 text-yellow-800'
                    }`}>
                      <span>{r.email}</span>
                      <span className="font-semibold">{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6 bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
              <p className="font-semibold mb-1">Example CSV format:</p>
              <pre className="font-mono text-xs bg-white border rounded p-3">email,accountType,initialBalance{'\n'}user@example.com,savings,5000{'\n'}another@test.com,current,10000</pre>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default AdminDashboard
