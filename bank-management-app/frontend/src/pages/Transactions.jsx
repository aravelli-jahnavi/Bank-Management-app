import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { transactionAPI, accountAPI } from '../services/api'
import { toast } from 'react-toastify'
import { FaHistory, FaArrowDown, FaArrowUp, FaExchangeAlt, FaFilter } from 'react-icons/fa'

const Transactions = () => {
  const [transactions, setTransactions] = useState([])
  const [accounts, setAccounts] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [selectedAccount, setSelectedAccount] = useState('all')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [transactionsRes, accountsRes] = await Promise.all([
        transactionAPI.getAllTransactions(),
        accountAPI.getAccounts()
      ])
      setTransactions(transactionsRes.data)
      setAccounts(accountsRes.data)
    } catch (error) {
      toast.error('Failed to fetch transactions')
    } finally {
      setLoading(false)
    }
  }

  const filteredTransactions = transactions.filter(transaction => {
    const typeMatch = filter === 'all' || transaction.transactionType === filter
    const accountMatch = selectedAccount === 'all' || transaction.accountId === selectedAccount
    return typeMatch && accountMatch
  })

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading transactions...</p>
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
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Transaction History</h1>
          <p className="text-gray-600">View all your banking transactions</p>
        </div>

        {/* Filters */}
        <div className="card mb-8">
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-2">
              <FaFilter className="text-gray-500" />
              <span className="font-semibold text-gray-700">Filters:</span>
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-blue-500 outline-none"
            >
              <option value="all">All Types</option>
              <option value="deposit">Deposits</option>
              <option value="withdraw">Withdrawals</option>
              <option value="transfer">Transfers</option>
            </select>

            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-blue-500 outline-none"
            >
              <option value="all">All Accounts</option>
              {accounts.map((account) => (
                <option key={account._id} value={account._id}>
                  {account.accountNumber} - {account.accountType}
                </option>
              ))}
            </select>

            <div className="ml-auto text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredTransactions.length}</span> transactions
            </div>
          </div>
        </div>

        {filteredTransactions.length === 0 ? (
          <div className="card text-center py-16">
            <FaHistory className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Transactions Found</h3>
            <p className="text-gray-500">Try adjusting your filters or make your first transaction</p>
          </div>
        ) : (
          <div className="card">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Date</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Type</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Account</th>
                    <th className="text-left py-4 px-4 font-semibold text-gray-700">Details</th>
                    <th className="text-right py-4 px-4 font-semibold text-gray-700">Amount</th>
                    <th className="text-center py-4 px-4 font-semibold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map((transaction) => {
                    const account = accounts.find(acc => acc._id === transaction.accountId)
                    return (
                      <tr key={transaction._id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <p className="font-semibold text-gray-900">
                              {new Date(transaction.date).toLocaleDateString('en-IN', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric'
                              })}
                            </p>
                            <p className="text-gray-500 text-xs">
                              {new Date(transaction.date).toLocaleTimeString('en-IN', {
                                hour: '2-digit',
                                minute: '2-digit'
                              })}
                            </p>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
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
                            <span className="font-semibold text-gray-900 capitalize">
                              {transaction.transactionType}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="text-sm">
                            <p className="font-semibold text-gray-900">
                              {account?.accountNumber || 'N/A'}
                            </p>
                            <p className="text-gray-500 capitalize text-xs">
                              {account?.accountType || 'N/A'}
                            </p>
                          </div>
                        </td>

                        <td className="py-4 px-4">
                          <div className="text-sm text-gray-600">
                            {transaction.transactionType === 'transfer' && transaction.recipientAccountId && (
                              <p>To: {transaction.recipientAccountId}</p>
                            )}
                            {!transaction.recipientAccountId && <p>-</p>}
                          </div>
                        </td>

                        <td className="py-4 px-4 text-right">
                          <p className={`text-lg font-bold ${
                            transaction.transactionType === 'deposit' 
                              ? 'text-green-600' 
                              : 'text-red-600'
                          }`}>
                            {transaction.transactionType === 'deposit' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                          </p>
                        </td>

                        <td className="py-4 px-4 text-center">
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            transaction.status === 'completed' 
                              ? 'bg-green-100 text-green-700' 
                              : transaction.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Summary Cards */}
        {filteredTransactions.length > 0 && (
          <div className="grid md:grid-cols-3 gap-6 mt-8">
            <div className="card bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
              <p className="text-sm text-green-700 font-medium mb-2">Total Deposits</p>
              <p className="text-3xl font-bold text-green-700">
                ₹{filteredTransactions
                  .filter(t => t.transactionType === 'deposit')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString()}
              </p>
            </div>

            <div className="card bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200">
              <p className="text-sm text-red-700 font-medium mb-2">Total Withdrawals</p>
              <p className="text-3xl font-bold text-red-700">
                ₹{filteredTransactions
                  .filter(t => t.transactionType === 'withdraw')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString()}
              </p>
            </div>

            <div className="card bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
              <p className="text-sm text-blue-700 font-medium mb-2">Total Transfers</p>
              <p className="text-3xl font-bold text-blue-700">
                ₹{filteredTransactions
                  .filter(t => t.transactionType === 'transfer')
                  .reduce((sum, t) => sum + t.amount, 0)
                  .toLocaleString()}
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Transactions
