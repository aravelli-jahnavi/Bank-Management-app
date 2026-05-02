import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { accountAPI, transactionAPI } from '../services/api'
import { FaWallet, FaExchangeAlt, FaArrowUp, FaArrowDown, FaPlus, FaChartLine } from 'react-icons/fa'
import { toast } from 'react-toastify'

const Dashboard = () => {
  const [accounts, setAccounts] = useState([])
  const [recentTransactions, setRecentTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState({
    totalBalance: 0,
    totalAccounts: 0,
    totalTransactions: 0
  })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [accountsRes, transactionsRes] = await Promise.all([
        accountAPI.getAccounts(),
        transactionAPI.getAllTransactions()
      ])

      const accountsData = accountsRes.data
      const transactionsData = transactionsRes.data

      setAccounts(accountsData)
      setRecentTransactions(transactionsData.slice(0, 5))

      const totalBalance = accountsData.reduce((sum, acc) => sum + acc.balance, 0)
      setStats({
        totalBalance,
        totalAccounts: accountsData.length,
        totalTransactions: transactionsData.length
      })
    } catch (error) {
      toast.error('Failed to fetch data')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Total Balance</h3>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <FaWallet className="text-2xl" />
              </div>
            </div>
            <p className="text-4xl font-bold">₹{stats.totalBalance.toLocaleString()}</p>
            <p className="text-sm opacity-75 mt-2">Across all accounts</p>
          </div>

          <div className="card bg-gradient-to-br from-green-500 to-green-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Active Accounts</h3>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <FaChartLine className="text-2xl" />
              </div>
            </div>
            <p className="text-4xl font-bold">{stats.totalAccounts}</p>
            <Link to="/accounts" className="text-sm opacity-75 mt-2 hover:opacity-100 inline-flex items-center gap-1">
              View all <FaArrowUp className="rotate-45" />
            </Link>
          </div>

          <div className="card bg-gradient-to-br from-purple-500 to-purple-700 text-white">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold opacity-90">Transactions</h3>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                <FaExchangeAlt className="text-2xl" />
              </div>
            </div>
            <p className="text-4xl font-bold">{stats.totalTransactions}</p>
            <Link to="/transactions" className="text-sm opacity-75 mt-2 hover:opacity-100 inline-flex items-center gap-1">
              View history <FaArrowUp className="rotate-45" />
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Accounts */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">My Accounts</h2>
              <Link to="/accounts" className="btn-primary py-2 px-4 text-sm flex items-center gap-2">
                <FaPlus /> New Account
              </Link>
            </div>

            <div className="space-y-4">
              {accounts.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FaWallet className="text-5xl mx-auto mb-4 opacity-20" />
                  <p>No accounts yet</p>
                  <Link to="/accounts" className="text-blue-600 hover:underline mt-2 inline-block">
                    Create your first account
                  </Link>
                </div>
              ) : (
                accounts.map((account) => (
                  <div key={account._id} className="border-2 border-gray-100 rounded-xl p-4 hover:border-blue-200 hover:shadow-md transition-all">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-500 font-medium">{account.accountType}</p>
                        <p className="text-lg font-bold text-gray-900">{account.accountNumber}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Balance</p>
                        <p className="text-2xl font-bold text-gray-900">₹{account.balance.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100">
                      <span className={`text-xs px-3 py-1 rounded-full ${
                        account.status === 'active' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {account.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Recent Transactions</h2>
              <Link to="/transactions" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                View All
              </Link>
            </div>

            <div className="space-y-3">
              {recentTransactions.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <FaExchangeAlt className="text-5xl mx-auto mb-4 opacity-20" />
                  <p>No transactions yet</p>
                </div>
              ) : (
                recentTransactions.map((transaction) => (
                  <div key={transaction._id} className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        transaction.transactionType === 'deposit' 
                          ? 'bg-green-100' 
                          : transaction.transactionType === 'withdraw'
                          ? 'bg-red-100'
                          : 'bg-blue-100'
                      }`}>
                        {transaction.transactionType === 'deposit' ? (
                          <FaArrowDown className="text-green-600" />
                        ) : transaction.transactionType === 'withdraw' ? (
                          <FaArrowUp className="text-red-600" />
                        ) : (
                          <FaExchangeAlt className="text-blue-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 capitalize">{transaction.transactionType}</p>
                        <p className="text-xs text-gray-500">{new Date(transaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold ${
                        transaction.transactionType === 'deposit' 
                          ? 'text-green-600' 
                          : 'text-red-600'
                      }`}>
                        {transaction.transactionType === 'deposit' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                      </p>
                      <span className={`text-xs px-2 py-0.5 rounded-full ${
                        transaction.status === 'completed' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {transaction.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          <Link to="/transfer" className="card text-center hover:scale-105 transition-transform bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
            <FaExchangeAlt className="text-5xl text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Transfer Money</h3>
            <p className="text-gray-600">Send money to any account instantly</p>
          </Link>

          <Link to="/accounts" className="card text-center hover:scale-105 transition-transform bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
            <FaWallet className="text-5xl text-green-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Manage Accounts</h3>
            <p className="text-gray-600">View and manage your bank accounts</p>
          </Link>

          <Link to="/transactions" className="card text-center hover:scale-105 transition-transform bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
            <FaChartLine className="text-5xl text-purple-600 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">View History</h3>
            <p className="text-gray-600">Check all your transaction history</p>
          </Link>
        </div>
      </div>
    </>
  )
}

export default Dashboard
