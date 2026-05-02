import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { accountAPI, transactionAPI } from '../services/api'
import { toast } from 'react-toastify'
import { FaMoneyBillWave, FaArrowDown, FaArrowUp, FaExchangeAlt } from 'react-icons/fa'

const Transfer = () => {
  const [accounts, setAccounts] = useState([])
  const [activeTab, setActiveTab] = useState('deposit')
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    accountId: '',
    amount: '',
    recipientAccountNumber: '',
    description: ''
  })

  useEffect(() => {
    fetchAccounts()
  }, [])

  const fetchAccounts = async () => {
    try {
      const response = await accountAPI.getAccounts()
      setAccounts(response.data)
      if (response.data.length > 0) {
        setFormData(prev => ({ ...prev, accountId: response.data[0]._id }))
      }
    } catch (error) {
      toast.error('Failed to fetch accounts')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const data = {
        accountId: formData.accountId,
        amount: Number(formData.amount)
      }

      if (activeTab === 'transfer') {
        data.recipientAccountNumber = formData.recipientAccountNumber
      }

      let response
      if (activeTab === 'deposit') {
        response = await transactionAPI.deposit(data)
      } else if (activeTab === 'withdraw') {
        response = await transactionAPI.withdraw(data)
      } else {
        response = await transactionAPI.transfer(data)
      }

      toast.success(`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} successful!`)
      setFormData({ accountId: formData.accountId, amount: '', recipientAccountNumber: '', description: '' })
      fetchAccounts() // Refresh balances
    } catch (error) {
      toast.error(error.response?.data?.message || `${activeTab} failed`)
    } finally {
      setLoading(false)
    }
  }

  const tabs = [
    { id: 'deposit', label: 'Deposit', icon: FaArrowDown, color: 'green' },
    { id: 'withdraw', label: 'Withdraw', icon: FaArrowUp, color: 'red' },
    { id: 'transfer', label: 'Transfer', icon: FaExchangeAlt, color: 'blue' }
  ]

  const selectedAccount = accounts.find(acc => acc._id === formData.accountId)

  return (
    <>
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Money Transfer</h1>
          <p className="text-gray-600">Deposit, withdraw, or transfer funds</p>
        </div>

        {accounts.length === 0 ? (
          <div className="card text-center py-16">
            <FaMoneyBillWave className="text-6xl text-gray-300 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Accounts Available</h3>
            <p className="text-gray-500 mb-6">Create an account first to start transactions</p>
          </div>
        ) : (
          <>
            {/* Tabs */}
            <div className="flex gap-2 mb-8">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-semibold transition-all ${
                      activeTab === tab.id
                        ? `bg-${tab.color}-600 text-white shadow-lg`
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Icon />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Form */}
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6 capitalize">{activeTab}</h2>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Account
                    </label>
                    <select
                      value={formData.accountId}
                      onChange={(e) => setFormData({ ...formData, accountId: e.target.value })}
                      className="input-field"
                      required
                    >
                      {accounts.map((account) => (
                        <option key={account._id} value={account._id}>
                          {account.accountNumber} - {account.accountType} (₹{account.balance.toLocaleString()})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Amount (₹)
                    </label>
                    <input
                      type="number"
                      value={formData.amount}
                      onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                      className="input-field"
                      placeholder="Enter amount"
                      min="1"
                      required
                    />
                  </div>

                  {activeTab === 'transfer' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Recipient Account Number
                      </label>
                      <input
                        type="text"
                        value={formData.recipientAccountNumber}
                        onChange={(e) => setFormData({ ...formData, recipientAccountNumber: e.target.value })}
                        className="input-field"
                        placeholder="Enter recipient account number"
                        required
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className={`w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed ${
                      activeTab === 'deposit' ? 'bg-green-600 hover:bg-green-700' :
                      activeTab === 'withdraw' ? 'bg-red-600 hover:bg-red-700' :
                      'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {loading ? 'Processing...' : `${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Money`}
                  </button>
                </form>
              </div>

              {/* Account Details */}
              <div className="space-y-6">
                <div className="card bg-gradient-to-br from-blue-500 to-blue-700 text-white">
                  <h3 className="text-lg font-semibold mb-4 opacity-90">Selected Account</h3>
                  {selectedAccount ? (
                    <>
                      <p className="text-sm opacity-75 mb-1">Account Number</p>
                      <p className="text-2xl font-bold mb-4">{selectedAccount.accountNumber}</p>
                      <div className="flex items-center justify-between pt-4 border-t border-white/20">
                        <div>
                          <p className="text-sm opacity-75">Available Balance</p>
                          <p className="text-3xl font-bold">₹{selectedAccount.balance.toLocaleString()}</p>
                        </div>
                        <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                          <FaMoneyBillWave className="text-3xl" />
                        </div>
                      </div>
                    </>
                  ) : (
                    <p>No account selected</p>
                  )}
                </div>

                {/* Transaction Info */}
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Transaction Info</h3>
                  <div className="space-y-3 text-sm">
                    {activeTab === 'deposit' && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Action:</span>
                          <span className="font-semibold text-green-600">Add money to account</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Processing Time:</span>
                          <span className="font-semibold">Instant</span>
                        </div>
                      </>
                    )}
                    {activeTab === 'withdraw' && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Action:</span>
                          <span className="font-semibold text-red-600">Remove money from account</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Processing Time:</span>
                          <span className="font-semibold">Instant</span>
                        </div>
                      </>
                    )}
                    {activeTab === 'transfer' && (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Action:</span>
                          <span className="font-semibold text-blue-600">Send to another account</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Transfer Fee:</span>
                          <span className="font-semibold">₹0 (Free)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Processing Time:</span>
                          <span className="font-semibold">Instant</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  )
}

export default Transfer
